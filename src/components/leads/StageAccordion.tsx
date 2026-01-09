'use client'

import { useState } from 'react'
import { useDroppable } from '@dnd-kit/core'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Card } from '@/components/ui/card'

type StageAccordionProps = {
    stage: {
        id: string
        name: string
    }
    leads: any[]
    children: React.ReactNode
}

export default function StageAccordion({ stage, leads, children }: StageAccordionProps) {
    const [isOpen, setIsOpen] = useState(true)
    const { setNodeRef, isOver } = useDroppable({
        id: stage.id,
    })

    return (
        <div className="space-y-2">
            <Card
                className={`
                    rounded-2xl shadow-lg overflow-hidden
                    bg-white/10 dark:bg-slate-900/10 backdrop-blur-md
                    border border-white/20 dark:border-slate-700/30
                    transition-all duration-300 hover:shadow-xl
                    ${isOver ? 'ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-slate-950 bg-blue-50/20 dark:bg-blue-900/20' : ''}
                `}
            >
                <div
                    className="flex items-center justify-between p-5 cursor-pointer hover:bg-white/10 dark:hover:bg-slate-800/30 transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <div className="flex items-center gap-4">
                        <h3 className="font-extrabold text-2xl text-slate-800 dark:text-slate-100 tracking-tight">
                            {stage.name}
                        </h3>
                        <div className="px-3 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-blue-400/30 text-slate-700 dark:text-slate-300 font-bold text-sm">
                            {leads.length}
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {isOpen ? (
                            <ChevronUp className="w-6 h-6 text-slate-400" />
                        ) : (
                            <ChevronDown className="w-6 h-6 text-slate-400" />
                        )}
                    </div>
                </div>

                {isOpen && (
                    <div
                        ref={setNodeRef}
                        className={`
                            p-6 bg-slate-50/30 dark:bg-slate-950/20 min-h-[120px] border-t border-white/10 dark:border-slate-800/50
                            transition-all duration-300
                            ${isOver ? 'bg-blue-50/30 dark:bg-blue-900/10' : ''}
                        `}
                    >
                        {/* Apilamiento vertical en cascada */}
                        <div className="flex flex-col">
                            {children}
                        </div>
                        {leads.length === 0 && (
                            <div className="flex flex-col items-center justify-center h-24 text-slate-400 text-sm font-medium border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl bg-white/5 dark:bg-slate-900/5 backdrop-blur-sm">
                                <p>No hay leads en esta etapa</p>
                                <p className="text-xs opacity-60">Arrastra uno aquí para moverlo</p>
                            </div>
                        )}
                    </div>
                )}
            </Card>
        </div>
    )
}
