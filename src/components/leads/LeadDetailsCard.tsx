'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Phone, Mail, FileText, MapPin, Calendar, Edit, MessageCircle, ChevronDown } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'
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
}

type Props = {
    lead: Lead
    onClose: () => void
    stages: { id: string; name: string }[]
}

const priorityConfig = {
    low: {
        border: 'border-l-4 border-slate-500',
        badge: 'bg-slate-500/20 text-slate-700 dark:text-slate-300 border-slate-500/30',
        label: 'Baja Prioridad'
    },
    medium: {
        border: 'border-l-4 border-orange-500',
        badge: 'bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-500/30',
        label: 'Media Prioridad'
    },
    high: {
        border: 'border-l-4 border-red-500',
        badge: 'bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/30',
        label: 'Alta Prioridad'
    },
}

const LeadDetailsCard = ({ lead, onClose, stages }: Props) => {
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

    const timeAgo = formatDistanceToNow(new Date(lead.created_at), {
        addSuffix: true,
        locale: es,
    })

    const handleWhatsApp = () => {
        const message = encodeURIComponent(`Hola ${lead.first_name}, te contacto desde DocSpot`)
        window.open(`https://wa.me/${lead.phone.replace(/\D/g, '')}?text=${message}`, '_blank')
    }

    return (
        <>
            <Card
                className={`
                    ${priorityConfig[lead.priority].border}
                    bg-white/10 dark:bg-slate-900/10 backdrop-blur-md 
                    border-r border-t border-b border-white/20 dark:border-slate-700/30
                    shadow-xl
                    overflow-hidden
                    transform scale-110
                    min-h-[280px]
                `}
            >
                {/* Header - Clickeable para cerrar */}
                <div
                    onClick={onClose}
                    className="p-4 bg-gradient-to-r from-slate-50/50 to-transparent dark:from-slate-800/50 border-b border-white/10 dark:border-slate-700/30 cursor-pointer hover:bg-slate-100/20 dark:hover:bg-slate-800/30 transition-colors"
                >
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                                {lead.first_name} {lead.last_name}
                            </h3>
                            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                                <Calendar className="w-3 h-3" />
                                <span>{timeAgo}</span>
                                {lead.campaign && (
                                    <>
                                        <span>•</span>
                                        <span className="font-medium">{lead.campaign}</span>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Columna derecha: Prioridad + Ícono colapsar */}
                        <div className="flex items-center gap-3">
                            {/* Badge de prioridad */}
                            <div className={`px-3 py-1 rounded-full text-xs font-bold border ${priorityConfig[lead.priority].badge}`}>
                                {priorityConfig[lead.priority].label}
                            </div>

                            {/* Ícono de colapsar */}
                            <div className="w-6 h-6 rounded-md bg-slate-500/10 backdrop-blur-sm flex items-center justify-center border border-slate-400/20 hover:bg-blue-500/20 hover:border-blue-400/30 transition-all duration-300">
                                <ChevronDown className="w-4 h-4 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contenido */}
                <div className="p-5 space-y-4">
                    {/* Información de contacto */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {lead.email && (
                            <div className="flex items-center gap-3 text-sm">
                                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-sm flex items-center justify-center border border-blue-400/30">
                                    <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                                    <p className="font-medium text-slate-900 dark:text-white truncate">{lead.email}</p>
                                </div>
                            </div>
                        )}

                        <div className="flex items-center gap-3 text-sm">
                            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-green-500/20 to-green-600/10 backdrop-blur-sm flex items-center justify-center border border-green-400/30">
                                <Phone className="w-4 h-4 text-green-600 dark:text-green-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs text-slate-500 dark:text-slate-400">Celular</p>
                                <p className="font-medium text-slate-900 dark:text-white">{lead.phone}</p>
                            </div>
                        </div>

                        {lead.phone_alt && (
                            <div className="flex items-center gap-3 text-sm">
                                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-green-500/20 to-green-600/10 backdrop-blur-sm flex items-center justify-center border border-green-400/30">
                                    <Phone className="w-4 h-4 text-green-600 dark:text-green-400" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Teléfono Alternativo</p>
                                    <p className="font-medium text-slate-900 dark:text-white">{lead.phone_alt}</p>
                                </div>
                            </div>
                        )}

                        {lead.dni && (
                            <div className="flex items-center gap-3 text-sm">
                                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-500/20 to-purple-600/10 backdrop-blur-sm flex items-center justify-center border border-purple-400/30">
                                    <FileText className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-slate-500 dark:text-slate-400">DNI</p>
                                    <p className="font-medium text-slate-900 dark:text-white">{lead.dni}</p>
                                </div>
                            </div>
                        )}

                        {(lead.address_city || lead.address_state) && (
                            <div className="flex items-center gap-3 text-sm md:col-span-2">
                                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-600/10 backdrop-blur-sm flex items-center justify-center border border-orange-400/30">
                                    <MapPin className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Ubicación</p>
                                    <p className="font-medium text-slate-900 dark:text-white">
                                        {[lead.address_city, lead.address_state].filter(Boolean).join(', ')}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {lead.notes && (
                        <div className="flex items-start gap-3 text-sm pt-2 border-t border-white/10 dark:border-slate-700/30">
                            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-slate-500/20 to-slate-600/10 backdrop-blur-sm flex items-center justify-center border border-slate-400/30">
                                <MessageCircle className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                            </div>
                            <div className="flex-1">
                                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Notas</p>
                                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{lead.notes}</p>
                            </div>
                        </div>
                    )}

                    {/* Botones de acción */}
                    <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10 dark:border-slate-700/30">
                        <Button
                            onClick={handleWhatsApp}
                            className="flex-1 bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all"
                            size="default"
                        >
                            <MessageCircle className="w-4 h-4 mr-2" />
                            WhatsApp
                        </Button>

                        <Button
                            onClick={() => setIsEditDialogOpen(true)}
                            variant="outline"
                            className="flex-1 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-md hover:shadow-lg transition-all"
                            size="default"
                        >
                            <Edit className="w-4 h-4 mr-2" />
                            Editar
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
