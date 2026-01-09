'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Phone } from 'lucide-react'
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

const priorityColors = {
    low: 'from-slate-500/20 to-slate-600/10 border-slate-400/30',
    medium: 'from-orange-500/20 to-orange-600/10 border-orange-400/30',
    high: 'from-red-500/20 to-red-600/10 border-red-400/30',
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
                    bg-gradient-to-b ${priorityColors[lead.priority]}
                `}
            />

            <div className="pl-2 space-y-2">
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
        </Card>
    )
}
