'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Phone, ChevronUp } from 'lucide-react'
import LeadDetailsCard from './LeadDetailsCard'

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

    return (
        <Card
            onClick={() => setIsExpanded(true)}
            className={`
                group relative p-3 cursor-pointer
                bg-white/10 dark:bg-slate-900/10 backdrop-blur-md 
                border border-white/20 dark:border-slate-700/30
                transition-all duration-300
                hover:bg-white/20 dark:hover:bg-slate-900/20
                hover:scale-105 hover:z-50
                hover:shadow-2xl
            `}
            style={{
                transform: `translateY(${cascadeOffset}px) rotate(${cascadeRotation}deg)`,
                marginTop: index > 0 ? '-8px' : '0',
                boxShadow: `
                    0 ${4 + index * 2}px ${12 + index * 4}px rgba(0, 0, 0, ${0.08 + index * 0.02}),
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

            <div className="pl-2 flex items-center justify-between gap-3">
                {/* Contenido principal */}
                <div className="flex-1 space-y-2">
                    {/* Nombre completo */}
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight truncate">
                        {lead.first_name} {lead.last_name}
                    </h4>

                    {/* Teléfono */}
                    <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                        <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-sm flex items-center justify-center border border-blue-400/30 group-hover:scale-110 transition-transform duration-300">
                            <Phone className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                        </div>
                        <span className="font-medium truncate">{lead.phone}</span>
                    </div>
                </div>

                {/* Columna derecha: Prioridad + Ícono expandir */}
                <div className="flex flex-col items-end gap-2">
                    {/* Badge de prioridad */}
                    <div className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${priorityConfig[lead.priority].badge}`}>
                        {priorityConfig[lead.priority].label}
                    </div>

                    {/* Ícono de expandir */}
                    <div className="w-5 h-5 rounded-md bg-slate-500/10 backdrop-blur-sm flex items-center justify-center border border-slate-400/20 group-hover:bg-blue-500/20 group-hover:border-blue-400/30 transition-all duration-300">
                        <ChevronUp className="w-3 h-3 text-slate-600 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                    </div>
                </div>
            </div>
        </Card>
    )
}
