'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Phone, Mail, DollarSign, Calendar } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'

type Lead = {
    id: string
    first_name: string
    last_name: string
    phone: string
    email: string | null
    estimated_value: number | null
    priority: 'low' | 'medium' | 'high'
    created_at: string
}

type Props = {
    lead: Lead
    index?: number
}

const priorityColors = {
    low: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    medium: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    high: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
}

const priorityLabels = {
    low: 'Baja',
    medium: 'Media',
    high: 'Alta',
}

export default function LeadCard({ lead, index = 0 }: Props) {
    const timeAgo = formatDistanceToNow(new Date(lead.created_at), {
        addSuffix: true,
        locale: es,
    })

    return (
        <Card
            className="p-3 bg-white dark:bg-slate-900 cursor-pointer group border-slate-200 dark:border-slate-700 transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style={{
                boxShadow: `0 ${4 + index * 2}px ${12 + index * 4}px rgba(0, 0, 0, ${0.1 + index * 0.02})`,
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'rotate(0deg) scale(1.05)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = '';
            }}
        >
            <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight">
                        {lead.first_name} {lead.last_name}
                    </h4>
                    <Badge className={`${priorityColors[lead.priority]} text-xs px-2 py-0 h-5`} variant="secondary">
                        {priorityLabels[lead.priority]}
                    </Badge>
                </div>

                <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                        <Phone className="w-3 h-3" />
                        <span className="truncate">{lead.phone}</span>
                    </div>

                    {lead.email && (
                        <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                            <Mail className="w-3 h-3" />
                            <span className="truncate">{lead.email}</span>
                        </div>
                    )}

                    {lead.estimated_value && (
                        <div className="flex items-center gap-1.5 text-green-600 dark:text-green-400 font-medium">
                            <DollarSign className="w-3 h-3" />
                            <span>${lead.estimated_value.toLocaleString()}</span>
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-500 pt-1.5 border-t border-slate-100 dark:border-slate-800">
                    <Calendar className="w-3 h-3" />
                    <span>{timeAgo}</span>
                </div>
            </div>
        </Card>
    )
}
