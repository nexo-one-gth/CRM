import { createClient } from '@/lib/supabase/server'
import UserManagement from '@/components/admin/UserManagement'

export default async function SettingsPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    let isAdmin = false
    if (user) {
        const { data: profile, error } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', user.id)
            .single()

        isAdmin = profile?.role === 'admin'
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Configuración</h1>
                <p className="text-slate-600 dark:text-slate-400">
                    Administra las preferencias y el equipo de tu CRM
                </p>
            </div>

            {isAdmin ? (
                <UserManagement />
            ) : (
                <div className="backdrop-blur-md bg-white/10 dark:bg-black/20 rounded-2xl border border-white/20 p-12 text-center shadow-xl">
                    <p className="text-slate-500 dark:text-slate-400">
                        Solo los administradores pueden gestionar usuarios.
                    </p>
                </div>
            )}

            <div className="backdrop-blur-md bg-white/10 dark:bg-black/20 rounded-2xl border border-white/20 p-8 text-center shadow-xl opacity-60">
                <p className="text-slate-500 dark:text-slate-400">Otras configuraciones próximamente</p>
            </div>
        </div>
    )
}
