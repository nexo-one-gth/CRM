'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { MessageCircle, Mail, ChevronUp } from 'lucide-react'
import LeadDetailsCard from './LeadDetailsCard'
import { Button } from '@/components/ui/button'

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
    index?: number
    stages?: { id: string; name: string }[]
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

// Función para calcular el tiempo desde la última actualización
// Función para calcular el tiempo desde la última actualización
const getTimeSinceUpdate = (updatedAt: string) => {
    const now = new Date()
    const updated = new Date(updatedAt)
    const diffMs = now.getTime() - updated.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    let timeText = ''
    let colorClass = ''

    if (diffMins < 1) {
        timeText = 'Ahora'
        colorClass = 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
    } else if (diffMins < 60) {
        timeText = `${diffMins}m`
        colorClass = 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
    } else if (diffHours < 24) {
        timeText = `${diffHours}h`
        colorClass = 'bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30'
    } else if (diffDays <= 3) {
        timeText = `${diffDays}d`
        colorClass = 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-300 border-yellow-500/30'
    } else {
        timeText = `${diffDays}d`
        colorClass = 'bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/30'
    }

    return { timeText, colorClass }
}

export default function LeadCard({ lead, index = 0, stages = [] }: Props) {
    const [isExpanded, setIsExpanded] = useState(false)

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

    const { timeText, colorClass } = getTimeSinceUpdate(lead.updated_at)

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
                group relative p-3 cursor-pointer
                bg-white/60 dark:bg-slate-900/40 backdrop-blur-md 
                border border-slate-200/50 dark:border-slate-700/50
                transition-all duration-300
                hover:bg-white/80 dark:hover:bg-slate-900/60
                hover:scale-[1.02] hover:z-50
                hover:shadow-xl hover:border-blue-300/50 dark:hover:border-blue-500/50
                rounded-xl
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
                    absolute left-0 top-0 bottom-0 w-1 rounded-l-xl
                    bg-gradient-to-b ${priorityConfig[lead.priority].gradient}
                `}
            />

            {/* Header: Nombre + Menú de expandir */}
            <div className="flex items-start justify-between gap-2 mb-1 pl-2">
                <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight truncate">
                        {lead.first_name} {lead.last_name}
                    </h4>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                        #{lead.id.slice(0, 8)}
                    </p>
                </div>

                {/* Ícono de expandir */}
                <button
                    onClick={() => setIsExpanded(true)}
                    className="w-5 h-5 rounded-md bg-slate-100/80 dark:bg-slate-800/80 backdrop-blur-sm flex items-center justify-center border border-slate-300/50 dark:border-slate-600/50 group-hover:bg-blue-500/20 group-hover:border-blue-400/50 transition-all duration-300 hover:scale-110"
                >
                    <ChevronUp className="w-3 h-3 text-slate-600 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                </button>
            </div>

            {/* Teléfono */}
            <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 mb-2 pl-2">
                <div className="w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-300/50 dark:border-slate-600/50">
                    <MessageCircle className="w-3 h-3 text-slate-600 dark:text-slate-400" />
                </div>
                <span className="font-medium">{lead.phone}</span>
            </div>

            {/* Footer: Indicador de tiempo + Botones de acción */}
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/50 dark:border-slate-700/50 pl-2">
                {/* Indicador de tiempo sin cambios */}
                <div className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${colorClass} flex items-center gap-1`}>
                    <div className="w-1 h-1 rounded-full bg-current animate-pulse" />
                    {timeText}
                </div>

                {/* Botones de acción */}
                <div className="flex gap-1">
                    <Button
                        size="sm"
                        variant="ghost"
                        onClick={handleWhatsApp}
                        className="h-6 px-2 rounded-md bg-green-500/10 hover:bg-green-500/20 text-green-700 dark:text-green-400 border border-green-500/30 hover:border-green-500/50 transition-all duration-300"
                    >
                        <MessageCircle className="w-3 h-3 mr-1" />
                        <span className="text-[10px] font-semibold">WA</span>
                    </Button>
                    <Button
                        size="sm"
                        variant="ghost"
                        onClick={handleEmail}
                        disabled={!lead.email}
                        className="h-6 px-2 rounded-md bg-blue-500/10 hover:bg-blue-500/20 text-blue-700 dark:text-blue-400 border border-blue-500/30 hover:border-blue-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Mail className="w-3 h-3 mr-1" />
                        <span className="text-[10px] font-semibold">Email</span>
                    </Button>
                </div>
            </div>
        </Card>
    )
}
