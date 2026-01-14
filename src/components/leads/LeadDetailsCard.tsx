'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Phone, Mail, MessageCircle, MoreHorizontal, FileText, LayoutGrid } from 'lucide-react'
import { useState } from 'react'
import EditLeadDialog from './EditLeadDialog'

type Lead = {
    id: string
    first_name: string
    last_name: string
    phone: string
    phone_alt: string | null
    email: string | null
    dni: string | null
    campaign: string | null
    source: string | null
    estimated_value: number | null
    priority: 'low' | 'medium' | 'high'
    stage_id: string
    notes: string | null
    address_city: string | null
    address_state: string | null
    address_street: string | null
    address_zip: string | null
    created_at: string
    updated_at: string
    messages_sent?: number
}

type Props = {
    lead: Lead
    onClose: () => void
    stages: { id: string; name: string }[]
}

// Helper to get message badge visualization (Same as LeadCard)
const getMessageBadge = (count: number = 0) => {
    // 0-3: Normal (Blue/Green), 4+: SLA Limit (Red)
    if (count >= 4) {
        return {
            text: `${count} Msjs`,
            colorClass: 'bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/30 animate-pulse',
            iconColor: 'bg-red-500'
        }
    }
    return {
        text: `${count} Msjs`,
        colorClass: 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20',
        iconColor: 'bg-blue-500'
    }
}

const LeadDetailsCard = ({ lead, onClose, stages }: Props) => {
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

    const { text: messageText, colorClass: messageColors, iconColor: messageIconBg } = getMessageBadge(lead.messages_sent || 0)

    const handleWhatsApp = (e: React.MouseEvent) => {
        e.stopPropagation()
        const phoneNumber = lead.phone.replace(/\D/g, '')
        window.open(`https://wa.me/${phoneNumber}`, '_blank')
    }

    const handleCall = (e: React.MouseEvent) => {
        e.stopPropagation()
        const phoneNumber = lead.phone.replace(/\D/g, '')
        window.open(`tel:${phoneNumber}`, '_self')
    }

    const handleEmail = (e: React.MouseEvent) => {
        e.stopPropagation()
        if (lead.email) {
            window.open(`mailto:${lead.email}`, '_blank')
        }
    }

    const handleEdit = (e: React.MouseEvent) => {
        e.stopPropagation()
        setIsEditDialogOpen(true)
    }

    return (
        <>
            <Card
                className={`
                    group relative p-2.5 cursor-default
                    bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl
                    border border-blue-200/50 dark:border-blue-700/30
                    shadow-2xl
                    rounded-lg
                    transform transition-all duration-200
                    z-50
                    scale-[1.02]
                `}
            >
                {/* Header: Nombre + Botón Editar (...) */}
                <div
                    className="flex items-start justify-between gap-2 mb-3 pl-2 cursor-pointer"
                    onClick={onClose}
                    title="Clic para cerrar"
                >
                    <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white leading-tight">
                            {lead.first_name} {lead.last_name}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                            #{lead.id.slice(0, 8)}
                        </p>
                    </div>

                    {/* Botón Editar */}
                    <Button
                        size="icon"
                        variant="ghost"
                        onClick={handleEdit}
                        className="h-8 w-8 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
                        title="Editar Lead"
                    >
                        <MoreHorizontal className="w-5 h-5" />
                    </Button>
                </div>

                {/* Contenido Principal: Datos Específicos */}
                <div className="pl-2 pr-1 space-y-2.5 mb-3">
                    {/* Email */}
                    {lead.email && (
                        <div className="flex items-center gap-3 text-sm group/item">
                            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                <Mail className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Email</p>
                                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate select-all">
                                    {lead.email}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Celular */}
                    <div className="flex items-center gap-3 text-sm group/item">
                        <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center text-green-600 dark:text-green-400">
                            <Phone className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Celular</p>
                            <p className="text-sm font-medium text-slate-900 dark:text-slate-100 select-all">
                                {lead.phone}
                            </p>
                        </div>
                    </div>

                    {/* DNI */}
                    {lead.dni && (
                        <div className="flex items-center gap-3 text-sm group/item">
                            <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400">
                                <FileText className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">DNI</p>
                                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 select-all">
                                    {lead.dni}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Prepaga / Campaña */}
                    {lead.campaign && (
                        <div className="flex items-center gap-3 text-sm group/item">
                            <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-600 dark:text-orange-400">
                                <LayoutGrid className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Interés / Prepaga</p>
                                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                                    {lead.campaign}
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer: Idéntico a LeadCard (Mensajes + Acciones) */}
                <div className="flex items-center justify-between gap-1 pt-2 border-t border-slate-200/50 dark:border-slate-700/50 pl-2 mt-1">
                    {/* Indicador de Mensajes */}
                    <div className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${messageColors} flex items-center gap-1.5`}>
                        <div className={`w-1 h-1 rounded-full ${messageIconBg}`} />
                        {messageText}
                    </div>

                    {/* Botones de acción */}
                    <div className="flex gap-1">
                        <Button
                            size="sm"
                            variant="ghost"
                            onClick={handleCall}
                            className="h-6 px-1.5 rounded bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-700 dark:text-indigo-400 border border-indigo-500/30 hover:border-indigo-500/50 transition-all duration-300"
                            title="Llamar"
                        >
                            <Phone className="w-3 h-3" />
                        </Button>
                        <Button
                            size="sm"
                            variant="ghost"
                            onClick={handleWhatsApp}
                            className="h-6 px-1.5 rounded bg-green-500/10 hover:bg-green-500/20 text-green-700 dark:text-green-400 border border-green-500/30 hover:border-green-500/50 transition-all duration-300"
                            title="WhatsApp"
                        >
                            <MessageCircle className="w-3 h-3" />
                        </Button>
                        <Button
                            size="sm"
                            variant="ghost"
                            onClick={handleEmail}
                            disabled={!lead.email}
                            className="h-6 px-1.5 rounded bg-blue-500/10 hover:bg-blue-500/20 text-blue-700 dark:text-blue-400 border border-blue-500/30 hover:border-blue-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            title="Email"
                        >
                            <Mail className="w-3 h-3" />
                        </Button>
                    </div>
                </div>
            </Card>

            {/* Dialog de edición */}
            <EditLeadDialog
                lead={lead}
                stages={stages}
                open={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
            />
        </>
    )
}

export default LeadDetailsCard
