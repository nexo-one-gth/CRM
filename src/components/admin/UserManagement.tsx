'use client'

import React, { useEffect, useState } from 'react'
import { getUsers, updateUserRole } from '@/app/actions/user-actions'
import {
    Shield,
    User,
    ShieldCheck,
    ShieldAlert,
    Loader2,
    Plus,
    X,
    UserPlus,
    Mail,
    Send
} from 'lucide-react'
import { toast } from 'sonner'

type UserProfile = {
    id: string
    email: string
    full_name: string | null
    role: string
    created_at: string
}

const UserManagement = () => {
    const [users, setUsers] = useState<UserProfile[]>([])
    const [loading, setLoading] = useState(true)
    const [updatingId, setUpdatingId] = useState<string | null>(null)
    const [showInviteModal, setShowInviteModal] = useState(false)
    const [inviteEmail, setInviteEmail] = useState('')
    const [inviteRole, setInviteRole] = useState('sales_executive')
    const [inviting, setInviting] = useState(false)

    useEffect(() => {
        loadUsers()
    }, [])

    const loadUsers = async () => {
        setLoading(true)
        const response = await getUsers()
        if (response.success && response.data) {
            setUsers(response.data as UserProfile[])
        } else {
            toast.error(response.error || 'Error al cargar usuarios')
        }
        setLoading(false)
    }

    const handleRoleChange = async (userId: string, newRole: string) => {
        setUpdatingId(userId)
        const response = await updateUserRole(userId, newRole as any)

        if (response.success) {
            toast.success('Rol actualizado correctamente')
            setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u))
        } else {
            toast.error(response.error || 'Error al actualizar el rol')
        }
        setUpdatingId(null)
    }

    const handleInvite = async (e: React.FormEvent) => {
        e.preventDefault()
        setInviting(true)

        // Simulación: En un entorno real sin SERVICE_ROLE_KEY, 
        // informaríamos al admin que debe invitar vía Dashboard o implementar Edge Function.
        toast.info(
            "Para crear usuarios directamente, se requiere configurar el SERVICE_ROLE_KEY. Por ahora, utiliza el Dashboard de Supabase para invitar nuevos correos.",
            { duration: 5000 }
        )

        setInviting(false)
        setShowInviteModal(false)
        setInviteEmail('')
    }

    const getRoleIcon = (role: string) => {
        switch (role) {
            case 'admin':
                return <ShieldAlert className="w-5 h-5 text-red-500" />
            case 'supervisor':
                return <ShieldCheck className="w-5 h-5 text-purple-500" />
            default:
                return <User className="w-5 h-5 text-blue-500" />
        }
    }

    const getRoleLabel = (role: string) => {
        switch (role) {
            case 'admin': return 'Administrador'
            case 'supervisor': return 'Supervisor'
            case 'sales_executive': return 'Ejecutivo de Ventas'
            default: return role
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center p-12">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
        )
    }

    return (
        <div className="space-y-4 relative">
            <div className="flex justify-between items-center mb-2">
                <div className="flex flex-col">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Equipo</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        {users.length} miembros activos
                    </p>
                </div>
                <button
                    onClick={() => setShowInviteModal(true)}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-all shadow-lg active:scale-95"
                >
                    <UserPlus className="w-4 h-4" />
                    <span>Añadir Miembro</span>
                </button>
            </div>

            <div className="backdrop-blur-md bg-white/10 dark:bg-black/20 rounded-2xl border border-white/20 overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-white/5 border-b border-white/10">
                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Usuario</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Email</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Rol</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {users.map((user) => (
                                <tr key={user.id} className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
                                                {user.full_name?.charAt(0) || user.email.charAt(0).toUpperCase()}
                                            </div>
                                            <span className="font-medium text-slate-900 dark:text-white">
                                                {user.full_name || 'Sin nombre'}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-slate-600 dark:text-slate-400">
                                        {user.email}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center gap-2">
                                            {getRoleIcon(user.role)}
                                            <span className="text-sm font-medium dark:text-slate-200">
                                                {getRoleLabel(user.role)}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right">
                                        <select
                                            disabled={updatingId === user.id}
                                            value={user.role}
                                            onChange={(e) => handleRoleChange(user.id, e.target.value)}
                                            className="bg-white/5 border border-white/20 rounded-lg px-3 py-1 text-sm outline-none focus:ring-2 focus:ring-blue-500/50 dark:text-slate-200 cursor-pointer disabled:opacity-50"
                                        >
                                            <option value="sales_executive">Ejecutivo de Ventas</option>
                                            <option value="supervisor">Supervisor</option>
                                            <option value="admin">Administrador</option>
                                        </select>
                                        {updatingId === user.id && (
                                            <Loader2 className="inline-ml-2 w-4 h-4 animate-spin text-blue-500" />
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {users.length === 0 && (
                    <div className="p-12 text-center text-slate-500">
                        No se encontraron usuarios
                    </div>
                )}
            </div>

            {/* Modal de Invitación (Añadir Usuario) */}
            {showInviteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="w-full max-w-md backdrop-blur-xl bg-white/90 dark:bg-slate-900/90 rounded-2xl shadow-2xl border border-white/20 p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <Plus className="w-5 h-5 text-blue-600" />
                                Añadir Nuevo Miembro
                            </h3>
                            <button onClick={() => setShowInviteModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <form onSubmit={handleInvite} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Correo Electrónico</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        type="email"
                                        required
                                        value={inviteEmail}
                                        onChange={(e) => setInviteEmail(e.target.value)}
                                        placeholder="ejemplo@correo.com"
                                        className="w-full pl-10 pr-4 py-2 bg-white/50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/50 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Rol Inicial</label>
                                <select
                                    value={inviteRole}
                                    onChange={(e) => setInviteRole(e.target.value)}
                                    className="w-full p-2 bg-white/50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/50 dark:text-white"
                                >
                                    <option value="sales_executive">Ejecutivo de Ventas</option>
                                    <option value="supervisor">Supervisor</option>
                                    <option value="admin">Administrador</option>
                                </select>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowInviteModal(false)}
                                    className="flex-1 px-4 py-2 border border-slate-200 dark:border-white/10 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors dark:text-white"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    disabled={inviting}
                                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    {inviting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                                    <span>Invitar</span>
                                </button>
                            </div>
                        </form>

                        <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/50 rounded-xl">
                            <p className="text-xs text-amber-800 dark:text-amber-400">
                                <strong>Nota:</strong> Debido a restricciones de seguridad, el sistema enviará una invitación o requerirá que el usuario se registre manualmente.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default UserManagement
