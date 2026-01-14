'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import {
    UpdateAutomationStatusSchema,
    TriggerWorkflowSchema,
    type AutomationStatus,
    type UpdateAutomationStatusInput,
    type TriggerWorkflowInput,
} from '@/lib/schemas/automation-schemas'

/**
 * Patrón de respuesta estandarizado para todas las Server Actions
 */
type ActionResponse<T = void> = {
    success: boolean
    data?: T
    error?: string
}

/**
 * Actualiza el estado de automatización de un lead
 * 
 * @param input - Datos validados con Zod para actualizar el estado
 * @returns Respuesta estructurada indicando éxito o error
 * 
 * Beneficio de Seguridad: Solo actualiza leads asignados al usuario autenticado
 * o si el usuario es admin/supervisor
 */
export const updateAutomationStatus = async (
    input: unknown
): Promise<ActionResponse> => {
    try {
        // Validación de entrada con Zod
        const validated = UpdateAutomationStatusSchema.parse(input)
        const supabase = await createClient()

        // Construir objeto automation_status
        const automationStatus: Partial<AutomationStatus> = {
            status: validated.status,
            message_count: validated.message_count ?? 0,
            last_message_at: new Date().toISOString(),
            workflow_id: validated.workflow_id ?? null,
            sla_expires_at: calculateSLAExpiry(validated.message_count ?? 0),
        }

        // Actualizar en la base de datos
        const { error } = await supabase
            .from('leads')
            .update({ automation_status: automationStatus })
            .eq('id', validated.leadId)

        if (error) {
            console.error('Error updating automation status:', error)
            return { success: false, error: 'Error al actualizar el estado de automatización' }
        }

        revalidatePath('/leads')
        return { success: true }
    } catch (error) {
        console.error('Validation error:', error)
        if (error instanceof Error) {
            return { success: false, error: error.message }
        }
        return { success: false, error: 'Datos de entrada inválidos' }
    }
}

/**
 * Obtiene el estado de automatización de un lead específico
 * 
 * @param leadId - UUID del lead
 * @returns Estado de automatización o error
 */
export const getAutomationStatus = async (
    leadId: string
): Promise<ActionResponse<AutomationStatus | null>> => {
    try {
        const supabase = await createClient()

        const { data, error } = await supabase
            .from('leads')
            .select('automation_status')
            .eq('id', leadId)
            .single()

        if (error) {
            console.error('Error fetching automation status:', error)
            return { success: false, error: 'Error al obtener el estado de automatización' }
        }

        return { success: true, data: data.automation_status as AutomationStatus }
    } catch (error) {
        console.error('Unexpected error:', error)
        return { success: false, error: 'Error inesperado' }
    }
}

/**
 * Obtiene el historial de logs de automatización para un lead
 * 
 * @param leadId - UUID del lead
 * @returns Array de logs de automatización
 */
export const getAutomationLogs = async (
    leadId: string
): Promise<ActionResponse<any[]>> => {
    try {
        const supabase = await createClient()

        const { data, error } = await supabase
            .from('automation_log')
            .select('*')
            .eq('lead_id', leadId)
            .order('created_at', { ascending: false })

        if (error) {
            console.error('Error fetching automation logs:', error)
            return { success: false, error: 'Error al obtener los logs de automatización' }
        }

        return { success: true, data: data || [] }
    } catch (error) {
        console.error('Unexpected error:', error)
        return { success: false, error: 'Error inesperado' }
    }
}

/**
 * Dispara el workflow de N8N para un lead en etapa "Contactado"
 * 
 * @param input - Datos validados con leadId
 * @returns WorkflowId si es exitoso
 * 
 * Beneficio: Centraliza la lógica de disparo de workflows y mantiene un registro
 * del workflow_id asociado a cada lead
 */
export const triggerN8NWorkflow = async (
    input: unknown
): Promise<ActionResponse<{ workflowId: string }>> => {
    try {
        // Validación con Zod
        const validated = TriggerWorkflowSchema.parse(input)
        const supabase = await createClient()

        // Obtener datos del lead
        const { data: lead, error: leadError } = await supabase
            .from('leads')
            .select('*')
            .eq('id', validated.leadId)
            .single()

        if (leadError || !lead) {
            return { success: false, error: 'Lead no encontrado' }
        }

        // Verificar que el lead esté en etapa "Contactado"
        const { data: stage } = await supabase
            .from('pipeline_stages')
            .select('name')
            .eq('id', lead.stage_id)
            .single()

        if (stage?.name !== 'Contactado') {
            return {
                success: false,
                error: 'El lead debe estar en etapa "Contactado" para iniciar automatización',
            }
        }

        // Disparar workflow de N8N via webhook
        const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL

        if (!n8nWebhookUrl) {
            console.error('N8N_WEBHOOK_URL not configured')
            return { success: false, error: 'Webhook de N8N no configurado' }
        }

        const response = await fetch(n8nWebhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.N8N_WEBHOOK_SECRET || ''}`,
            },
            body: JSON.stringify({
                leadId: lead.id,
                firstName: lead.first_name,
                lastName: lead.last_name,
                phone: lead.phone,
                email: lead.email,
                createdAt: lead.created_at,
            }),
        })

        if (!response.ok) {
            console.error('N8N webhook failed:', response.statusText)
            return { success: false, error: 'Error al disparar workflow de N8N' }
        }

        const result = await response.json()
        const workflowId = result.workflowId || 'n8n-contactado'

        // Actualizar estado inicial del lead
        await updateAutomationStatus({
            leadId: validated.leadId,
            status: 'active',
            message_count: 0,
            workflow_id: workflowId,
        })

        return {
            success: true,
            data: { workflowId },
        }
    } catch (error) {
        console.error('Error triggering N8N workflow:', error)
        if (error instanceof Error) {
            return { success: false, error: error.message }
        }
        return { success: false, error: 'Error al iniciar automatización' }
    }
}

/**
 * Helper: Calcula cuándo expira el SLA basado en el número de mensajes
 * 
 * Lógica de negocio:
 * - SLA expira 24 horas después del 4to mensaje
 * - Antes del 4to mensaje, no hay SLA establecido
 */
const calculateSLAExpiry = (messageCount: number): string | null => {
    if (messageCount >= 4) {
        const expiry = new Date()
        expiry.setHours(expiry.getHours() + 24)
        return expiry.toISOString()
    }
    return null
}
