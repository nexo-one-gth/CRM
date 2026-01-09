'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

// Schema para validación de actualización de rol
const updateRoleSchema = z.object({
    userId: z.string().uuid(),
    role: z.enum(['admin', 'supervisor', 'sales_executive']),
})

/**
 * Obtiene todos los perfiles de usuario.
 * Solo accesible para administradores.
 */
export async function getUsers() {
    try {
        const supabase = await createClient()

        // Verificar si el usuario actual es admin
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return { success: false, error: 'No autenticado' }

        const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', user.id)
            .single()

        if (profile?.role !== 'admin') {
            return { success: false, error: 'No autorizado. Se requiere rol de administrador.' }
        }

        const { data: users, error } = await supabase
            .from('profiles')
            .select('*')
            .order('created_at', { ascending: false })

        if (error) {
            console.error('Error fetching users:', error)
            return { success: false, error: error.message }
        }

        return { success: true, data: users }
    } catch (error) {
        console.error('Error in getUsers:', error)
        return { success: false, error: 'Error al obtener los usuarios' }
    }
}

/**
 * Actualiza el rol de un usuario.
 * Solo accesible para administradores.
 */
export async function updateUserRole(userId: string, role: 'admin' | 'supervisor' | 'sales_executive') {
    try {
        // Validar datos con Zod
        const validated = updateRoleSchema.parse({ userId, role })

        const supabase = await createClient()

        // Verificar si el usuario actual es admin
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return { success: false, error: 'No autenticado' }

        const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', user.id)
            .single()

        if (profile?.role !== 'admin') {
            return { success: false, error: 'No autorizado. Se requiere rol de administrador.' }
        }

        const { error } = await supabase
            .from('profiles')
            .update({
                role: validated.role,
                updated_at: new Date().toISOString()
            })
            .eq('id', validated.userId)

        if (error) {
            console.error('Error updating user role:', error)
            return { success: false, error: error.message }
        }

        revalidatePath('/settings')
        return { success: true }
    } catch (error) {
        if (error instanceof z.ZodError) {
            return { success: false, error: 'Datos de validación inválidos' }
        }
        console.error('Error in updateUserRole:', error)
        return { success: false, error: 'Error al actualizar el rol del usuario' }
    }
}
