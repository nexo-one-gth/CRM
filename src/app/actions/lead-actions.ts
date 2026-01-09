'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

type UpdateLeadData = {
    first_name: string
    last_name: string
    phone: string
    phone_alt: string | null
    email: string | null
    dni: string | null
    campaign: string | null
    source: string | null
    address_city: string | null
    address_state: string | null
    address_street: string | null
    address_zip: string | null
    notes: string | null
    estimated_value: number | null
    stage_id: string
    priority: string
}

export async function updateLead(leadId: string, data: UpdateLeadData) {
    try {
        const supabase = await createClient()

        const { error } = await supabase
            .from('leads')
            .update({
                ...data,
                updated_at: new Date().toISOString(),
            })
            .eq('id', leadId)

        if (error) {
            console.error('Error updating lead:', error)
            return { success: false, error: error.message }
        }

        revalidatePath('/leads')
        return { success: true }
    } catch (error) {
        console.error('Error updating lead:', error)
        return { success: false, error: 'Error al actualizar el lead' }
    }
}
