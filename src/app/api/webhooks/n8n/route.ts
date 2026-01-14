import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { N8NWebhookPayloadSchema } from '@/lib/schemas/automation-schemas'

/**
 * Webhook endpoint para recibir callbacks de N8N
 * 
 * Este endpoint es llamado por N8N cuando se envía cada mensaje en la secuencia
 * de automatización de la etapa "Contactado"
 * 
 * Seguridad:
 * - Requiere Bearer token en header Authorization
 * - Token debe coincidir con N8N_WEBHOOK_SECRET en variables de entorno
 * - Validación de payload con Zod antes de procesar
 */
export async function POST(request: NextRequest) {
    try {
        // Verificar autenticación con Bearer token
        const authHeader = request.headers.get('authorization')
        const expectedToken = process.env.N8N_WEBHOOK_SECRET

        if (!expectedToken) {
            console.error('N8N_WEBHOOK_SECRET not configured')
            return NextResponse.json(
                { error: 'Webhook not configured' },
                { status: 500 }
            )
        }

        if (authHeader !== `Bearer ${expectedToken}`) {
            console.warn('Unauthorized webhook attempt')
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            )
        }

        // Parsear y validar payload
        const body = await request.json()
        const validated = N8NWebhookPayloadSchema.parse(body)

        const supabase = await createClient()

        // Registrar en automation_log
        const { error: logError } = await supabase
            .from('automation_log')
            .insert({
                lead_id: validated.leadId,
                workflow_id: validated.workflowId,
                execution_id: validated.executionId,
                message_number: validated.messageNumber,
                status: validated.status,
                sent_at: validated.status === 'sent' ? new Date().toISOString() : null,
                error_message: validated.error || null,
            })

        if (logError) {
            console.error('Error logging automation:', logError)
            // No retornamos error para no bloquear N8N, pero lo registramos
        }

        // Si el mensaje fue enviado exitosamente, actualizar el contador
        if (validated.status === 'sent') {
            const { error: updateError } = await supabase.rpc(
                'increment_automation_message_count',
                { lead_id: validated.leadId }
            )

            if (updateError) {
                console.error('Error updating message count:', updateError)
                return NextResponse.json(
                    { error: 'Failed to update automation status' },
                    { status: 500 }
                )
            }
        } else if (validated.status === 'failed') {
            // Si falló, marcar como failed
            const { error: failError } = await supabase
                .from('leads')
                .update({
                    automation_status: {
                        status: 'failed',
                        message_count: validated.messageNumber - 1,
                        last_message_at: new Date().toISOString(),
                        workflow_id: validated.workflowId,
                        sla_expires_at: null,
                    },
                })
                .eq('id', validated.leadId)

            if (failError) {
                console.error('Error marking automation as failed:', failError)
            }
        }

        return NextResponse.json({
            success: true,
            message: `Automation status updated for lead ${validated.leadId}`,
        })
    } catch (error) {
        console.error('Webhook processing error:', error)

        if (error instanceof Error) {
            return NextResponse.json(
                { error: 'Invalid payload', details: error.message },
                { status: 400 }
            )
        }

        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}

/**
 * Método GET para verificar health del webhook
 */
export async function GET() {
    return NextResponse.json({
        status: 'ok',
        endpoint: 'n8n-webhook',
        message: 'Webhook is ready to receive N8N callbacks',
    })
}
