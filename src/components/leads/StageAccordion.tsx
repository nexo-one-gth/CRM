'use client'

import { useState, useMemo } from 'react'
import { useDroppable } from '@dnd-kit/core'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { differenceInHours } from 'date-fns'

type StageAccordionProps = {
    stage: {
        id: string
        name: string
    }
    leads: any[]
    children: React.ReactNode
}

function StatusIndicator({ color, count }: { color: string, count: number }) {
    if (count === 0) return null
    return (
        <div className="flex items-center gap-1.5">
            <div className={`w-3 h-3 rounded-full ${color}`} />
            <span className="text-sm text-slate-600 font-medium">{count}</span>
        </div>
    )
}

export default function StageAccordion({ stage, leads, children }: StageAccordionProps) {
    const [isOpen, setIsOpen] = useState(true)
    const { setNodeRef, isOver } = useDroppable({
        id: stage.id,
    })

    const statusCounts = useMemo(() => {
        let green = 0, yellow = 0, red = 0
        const now = new Date()

        leads.forEach(lead => {
            const createdAt = new Date(lead.created_at)
            const hours = differenceInHours(now, createdAt)

            // Logic adapted from original:
            // < 24h: Green
            // 24h - 48h: Yellow
            // > 48h: Red
            // This is a simplification as we don't have stage entry time, only creation time
            if (hours < 24) green++
            else if (hours < 48) yellow++
            else red++
        })
        return { green, yellow, red }
    }, [leads])

    return (
        <Card className="rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
            <div
                className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex items-center gap-3">
                    <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">{stage.name}</h3>
                    <Badge variant="secondary" className="bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200">
                        {leads.length}
                    </Badge>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3 mr-2">
                        <StatusIndicator color="bg-green-500" count={statusCounts.green} />
                        <StatusIndicator color="bg-yellow-400" count={statusCounts.yellow} />
                        <StatusIndicator color="bg-red-500" count={statusCounts.red} />
                    </div>

                    {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-slate-400" />
                    ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400" />
                    )}
                </div>
            </div>

            {isOpen && (
                <div
                    ref={setNodeRef}
                    className={`
                        p-4 bg-slate-50 dark:bg-slate-950/50 min-h-[100px] border-t border-slate-100 dark:border-slate-800
                        transition-colors duration-200
                        ${isOver ? 'bg-blue-50 dark:bg-blue-900/20 ring-inset ring-2 ring-blue-200 dark:ring-blue-800' : ''}
                    `}
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {children}
                    </div>
                    {leads.length === 0 && (
                        <div className="flex items-center justify-center h-20 text-slate-400 text-sm italic">
                            Arrastra leads aquí
                        </div>
                    )}
                </div>
            )}
        </Card>
    )
}
