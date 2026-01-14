'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { MessageCircle, Mail, ChevronUp, Phone } from 'lucide-react'
import LeadDetailsCard from './LeadDetailsCard'
import { Button } from '@/components/ui/button'
import { AutomationStatus } from './AutomationStatus'

type AutomationStatusType = {
    status: 'pending' | 'active' | 'completed' | 'expired' | 'failed'
    message_count: number
    last_message_at: string | null
    workflow_id: string | null
    sla_expires_at: string | null
}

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
    messages_sent?: number // Deprecated: usar automation_status
    automation_status?: AutomationStatusType
}

type Props = {
    lead: Lead
    index?: number
    stages?: { id: string; name: string }[]
    stageName?: string // Nombre de la etapa del lead
}

const priorityConfig = {
    low: {
        gradient: 'from-slate-500/20 to-slate-600/10 border-slate-400/30',
        badge: 'bg-slate-500/20 text-slate-700 dark:text-slate-300 border-slate-500/30',
        label: 'Baja'
    },
    medium: {
        gradient: 'from-orange-500/20 to-orange-600/10 border-orange-400/30',
        badge: 'bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-500/30',
        label: 'Media'
    },
    high: {
        gradient: 'from-red-500/20 to-red-600/10 border-red-400/30',
        badge: 'bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/30',
        label: 'Alta'
    },
}

// Helper to get message badge visualization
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

export default function LeadCard({ lead, index = 0, stages = [], stageName }: Props) {
    const [isExpanded, setIsExpanded] = useState(false)

    // Determinar si el lead está en etapa "Contactado"
    const isContactadoStage = stageName === 'Contactado' ||
        stages.find(s => s.id === lead.stage_id)?.name === 'Contactado'

    // Si está expandida, mostrar LeadDetailsCard
    if (isExpanded) {
        return (
            <LeadDetailsCard
                lead={lead}
                onClose={() => setIsExpanded(false)}
                stages={stages}
            />
        )
    }

    // Efecto cascada: cada card se desplaza ligeramente
    const cascadeOffset = index * 4 // 4px por cada índice
    const cascadeRotation = index * 0.5 // 0.5 grados por cada índice

    const { text: messageText, colorClass: messageColors, iconColor: messageIconBg } = getMessageBadge(lead.messages_sent || 0)

    // Función para realizar llamada
    const handleCall = (e: React.MouseEvent) => {
        e.stopPropagation()
        const phoneNumber = lead.phone.replace(/\D/g, '')
        window.open(`tel:${phoneNumber}`, '_self')
    }

    // Función para abrir WhatsApp
    const handleWhatsApp = (e: React.MouseEvent) => {
        e.stopPropagation()
        const phoneNumber = lead.phone.replace(/\D/g, '')
        window.open(`https://wa.me/${phoneNumber}`, '_blank')
    }

    // Función para abrir Email
    const handleEmail = (e: React.MouseEvent) => {
        e.stopPropagation()
        if (lead.email) {
            window.open(`mailto:${lead.email}`, '_blank')
        }
    }

    return (
        <Card
            className={`
                group relative p-2.5 cursor-pointer
                bg-white/60 dark:bg-slate-900/40 backdrop-blur-md 
                border border-slate-200/50 dark:border-slate-700/50
                transition-all duration-300
                hover:bg-white/80 dark:hover:bg-slate-900/60
                hover:scale-[1.02] hover:z-50
                hover:shadow-xl hover:border-blue-300/50 dark:hover:border-blue-500/50
                rounded-lg
            `}
            style={{
                transform: `translateY(${cascadeOffset}px) rotate(${cascadeRotation}deg)`,
                marginTop: index > 0 ? '-6px' : '0',
                boxShadow: `
                    0 ${2 + index * 1}px ${8 + index * 2}px rgba(0, 0, 0, ${0.05 + index * 0.01}),
                    0 0 0 1px rgba(255, 255, 255, 0.1)
                `,
            }}
        >
            {/* Indicador de prioridad - borde lateral */}
            <div
                className={`
                    absolute left-0 top-0 bottom-0 w-1 rounded-l-lg
                    bg-gradient-to-b ${priorityConfig[lead.priority].gradient}
                `}
            />

            {/* Header: Nombre + Menú de expandir - Clickable Area */}
            <div
                className="flex items-start justify-between gap-2 mb-0.5 pl-2 cursor-pointer"
                onClick={() => setIsExpanded(true)}
            >
                <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight truncate">
                        {lead.first_name} {lead.last_name}
                    </h4>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono mt-0.5">
                        #{lead.id.slice(0, 8)}
                    </p>
                </div>

                {/* Ícono de expandir */}
                <button
                    className="w-5 h-5 rounded bg-slate-100/80 dark:bg-slate-800/80 backdrop-blur-sm flex items-center justify-center border border-slate-300/50 dark:border-slate-600/50 group-hover:bg-blue-500/20 group-hover:border-blue-400/50 transition-all duration-300 hover:scale-110"
                >
                    <ChevronUp className="w-3 h-3 text-slate-600 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                </button>
            </div>

            {/* Footer: AutomationStatus (si Contactado) o Indicador de Mensajes + Botones de acción */}
            <div className="flex flex-col gap-1.5 pt-1 border-t border-slate-200/50 dark:border-slate-700/50 pl-2 mt-1">
                {/* AutomationStatus para Contactado */}
                {isContactadoStage && lead.automation_status ? (
                    <AutomationStatus
                        status={lead.automation_status.status}
                        messageCount={lead.automation_status.message_count}
                        lastMessageAt={lead.automation_status.last_message_at}
                        slaExpiresAt={lead.automation_status.sla_expires_at}
                    />
                ) : (
                    /* Indicador de Mensajes legacy */
                    <div className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${messageColors} flex items-center gap-1.5 w-fit`}>
                        <div className={`w-1 h-1 rounded-full ${messageIconBg}`} />
                        {messageText}
                    </div>
                )}

                {/* Botones de acción */}
                <div className="flex items-center justify-between gap-1">

                    <div className="flex gap-1">
                        <Button
                            size="sm"
                            variant="ghost"
                            onClick={handleCall}
                            className="h-5 px-1.5 rounded bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-700 dark:text-indigo-400 border border-indigo-500/30 hover:border-indigo-500/50 transition-all duration-300"
                            title="Llamar"
                        >
                            <Phone className="w-2.5 h-2.5" />
                        </Button>
                        <Button
                            size="sm"
                            variant="ghost"
                            onClick={handleWhatsApp}
                            className="h-5 px-1.5 rounded bg-green-500/10 hover:bg-green-500/20 text-green-700 dark:text-green-400 border border-green-500/30 hover:border-green-500/50 transition-all duration-300"
                            title="WhatsApp"
                        >
                            <MessageCircle className="w-2.5 h-2.5" />
                        </Button>
                        <Button
                            size="sm"
                            variant="ghost"
                            onClick={handleEmail}
                            disabled={!lead.email}
                            className="h-5 px-1.5 rounded bg-blue-500/10 hover:bg-blue-500/20 text-blue-700 dark:text-blue-400 border border-blue-500/30 hover:border-blue-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            title="Email"
                        >
                            <Mail className="w-2.5 h-2.5" />
                        </Button>
                    </div>
                </div>
            </div>
        </Card>
    )
}
