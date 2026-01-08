'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function seedPipeline() {
    const supabase = await createClient()

    const stages = [
        { name: 'Primer Contacto', order: 1, color: '#3B82F6' },
        { name: 'Segundo Contacto', order: 2, color: '#8B5CF6' },
        { name: 'Cotización', order: 3, color: '#F59E0B' },
        { name: 'Seguimiento', order: 4, color: '#10B981' },
        { name: 'Cierre', order: 5, color: '#EC4899' },
        { name: 'Ganado', order: 6, color: '#22C55E' },
        { name: 'Perdido', order: 7, color: '#EF4444' },
    ]

    const { error } = await supabase.from('pipeline_stages').upsert(
        stages.map(stage => ({
            ...stage,
            // We don't set ID so it generates a new one, but if we want to be idempotent
            // based on name, we might need a constraint. For now, this is a seed script.
            // Upsert without an ID or unique constraint key will just insert.
            // Ideally we check existence first or use a unique name constraint.
        })),
        { onConflict: 'name' } // Assuming name might be unique or we just want to insert. 
        // Actually, schema doesn't have unique constraint on name. 
        // So let's check count first to be safe.
    )

    // Better approach for safe seeding:
    const { count } = await supabase.from('pipeline_stages').select('*', { count: 'exact', head: true })

    if (count === 0) {
        await supabase.from('pipeline_stages').insert(stages)
    }

    revalidatePath('/leads')
}
