'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import LeadCard from './LeadCard'

type Stage = {
    id: string
    name: string
    order: number
    color: string
}

type Lead = {
    id: string
    first_name: string
    last_name: string
    phone: string
    email: string | null
    estimated_value: number | null
    priority: 'low' | 'medium' | 'high'
    stage_id: string
    created_at: string
    pipeline_stages: Stage
}

type Props = {
    initialStages: Stage[]
    initialLeads: Lead[]
}

export default function LeadKanbanBoard({ initialStages, initialLeads }: Props) {
    const [stages] = useState(initialStages)
    const [leads] = useState(initialLeads)

    const getLeadsByStage = (stageId: string) => {
        return leads.filter(lead => lead.stage_id === stageId)
    }

    const getStageColor = (color: string) => {
        const colorMap: Record<string, string> = {
            '#3B82F6': 'bg-blue-100 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800',
            '#8B5CF6': 'bg-purple-100 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800',
            '#F59E0B': 'bg-orange-100 dark:bg-orange-950/30 border-orange-200 dark:border-orange-800',
            '#10B981': 'bg-green-100 dark:bg-green-950/30 border-green-200 dark:border-green-800',
            '#EC4899': 'bg-pink-100 dark:bg-pink-950/30 border-pink-200 dark:border-pink-800',
            '#22C55E': 'bg-emerald-100 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800',
            '#EF4444': 'bg-red-100 dark:bg-red-950/30 border-red-200 dark:border-red-800',
        }
        return colorMap[color] || 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
    }

    return (
        <div className="flex-1 overflow-x-auto">
            <div className="flex gap-4 h-full pb-4" style={{ minWidth: 'max-content' }}>
                {stages.map((stage) => {
                    const stageLeads = getLeadsByStage(stage.id)
                    return (
                        <div key={stage.id} className="flex-shrink-0 w-80">
                            <Card className={`h-full flex flex-col ${getStageColor(stage.color)}`}>
                                <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                                    <div className="flex items-center justify-between">
                                        <h3 className="font-semibold text-slate-900 dark:text-white">
                                            {stage.name}
                                        </h3>
                                        <Badge variant="secondary" className="bg-white/50 dark:bg-slate-800/50">
                                            {stageLeads.length}
                                        </Badge>
                                    </div>
                                </div>

                                <div className="flex-1 p-4 overflow-y-auto">
                                    {stageLeads.length === 0 ? (
                                        <p className="text-sm text-slate-500 text-center py-8">
                                            No hay leads en esta etapa
                                        </p>
                                    ) : (
                                        <div className="relative" style={{ minHeight: `${stageLeads.length * 60 + 200}px` }}>
                                            {stageLeads.map((lead, index) => (
                                                <div
                                                    key={lead.id}
                                                    className="absolute w-full transition-all duration-300 hover:z-50"
                                                    style={{
                                                        top: `${index * 60}px`,
                                                        transform: `rotate(${(index % 3 - 1) * 2}deg)`,
                                                        zIndex: stageLeads.length - index,
                                                    }}
                                                >
                                                    <LeadCard lead={lead} index={index} />
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </Card>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
