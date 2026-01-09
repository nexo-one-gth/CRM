'use client'

import React, { useEffect, useState } from 'react'
import { getUsers, updateUserRole } from '@/app/actions/user-actions'
import {
    Shield,
    User,
    ShieldCheck,
    ShieldAlert,
    Loader2,
    CheckCircle2,
    AlertCircle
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
        <div className="space-y-4">
            <div className="backdrop-blur-md bg-white/10 dark:bg-black/20 rounded-2xl border border-white/20 overflow-hidden shadow-xl">
                <div className="p-6 border-b border-white/10 bg-white/5">
                    <div className="flex items-center gap-3">
                        <Shield className="w-6 h-6 text-blue-600" />
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Gestión de Usuarios</h2>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Controla los niveles de acceso y roles del equipo
                    </p>
                </div>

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
        </div>
    )
}

export default UserManagement
