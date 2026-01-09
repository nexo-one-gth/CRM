'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function seedPipeline() {
    const supabase = await createClient()

    const stages = [
        { name: 'Primer Contacto', order: 1, color: '#3B82F6' },
        { name: 'Segundo Contacto', order: 2, color: '#8B5CF6' },
        { name: 'Cotizacion', order: 3, color: '#F59E0B' },
        { name: 'Seguimiento', order: 4, color: '#10B981' },
        { name: 'Cierre', order: 5, color: '#1E293B' },
    ]

    // Limpiar etapas existentes para aplicar el nuevo flujo solicitado
    await supabase.from('pipeline_stages').delete().neq('id', '00000000-0000-0000-0000-000000000000')

    const { error } = await supabase.from('pipeline_stages').insert(stages)

    if (error) {
        console.error('Error seeding stages:', error)
        throw new Error('No se pudieron crear las etapas')
    }

    revalidatePath('/leads')
}

export async function updateLeadStage(leadId: string, stageId: string) {
    const supabase = await createClient()

    const { error } = await supabase
        .from('leads')
        .update({ stage_id: stageId })
        .eq('id', leadId)

    if (error) {
        throw new Error('Error updating lead stage')
    }

    revalidatePath('/leads')
}

export async function createLead(formData: any) {
    const supabase = await createClient()

    // Get current user for assignment
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        throw new Error('Usuario no autenticado')
    }

    const { error } = await supabase.from('leads').insert({
        ...formData,
        assigned_to: user.id,
    })

    if (error) {
        console.error('Error creating lead:', error)
        throw new Error('Error al crear el lead')
    }

    revalidatePath('/leads')
}

export async function deleteLead(leadId: string) {
    const supabase = await createClient()

    const { error } = await supabase
        .from('leads')
        .update({ deleted_at: new Date().toISOString() })
        .eq('id', leadId)

    if (error) {
        throw new Error('Error al eliminar el lead')
    }

    revalidatePath('/leads')
}
