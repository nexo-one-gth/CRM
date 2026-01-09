'use client'

import { useState } from 'react'
import { useDroppable } from '@dnd-kit/core'
import { ChevronDown, ChevronUp, Plus } from 'lucide-react'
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
                    rounded-xl shadow-md overflow-hidden
                    bg-white/10 dark:bg-slate-900/10 backdrop-blur-md
                    border border-white/20 dark:border-slate-700/30
                    transition-all duration-300 hover:shadow-lg
                    ${isOver ? 'ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-slate-950 bg-blue-50/20 dark:bg-blue-900/20' : ''}
                `}
            >
                <div
                    className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-white/10 dark:hover:bg-slate-800/30 transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <div className="flex items-center gap-3">
                        <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">
                            {stage.name}
                        </h3>
                        <div className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-blue-400/30 text-slate-700 dark:text-slate-300 font-semibold text-xs">
                            {leads.length}
                        </div>
                    </div>

                    <div className="flex items-center">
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
                            px-4 pb-4 pt-3 min-h-[140px] border-t border-white/10 dark:border-slate-800/50
                            transition-all duration-300 relative
                            ${isOver ? 'bg-blue-500/10 dark:bg-blue-500/5 backdrop-blur-sm' : 'bg-slate-50/10 dark:bg-slate-950/20'}
                        `}
                    >
                        {/* Brillo sutil cuando se arrastra algo encima */}
                        {isOver && (
                            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none animate-pulse" />
                        )}

                        {/* Apilamiento vertical en cascada */}
                        <div className="flex flex-col relative z-10">
                            {children}
                        </div>

                        {leads.length === 0 && (
                            <div className={`
                                flex flex-col items-center justify-center h-28 text-slate-400 text-sm font-medium 
                                border-2 border-dashed rounded-xl transition-all duration-300
                                ${isOver ? 'border-blue-500/50 bg-blue-500/5 scale-[0.98]' : 'border-slate-300/50 dark:border-slate-700/50 bg-white/5 dark:bg-slate-900/5'}
                                backdrop-blur-sm
                            `}>
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-transform duration-300 ${isOver ? 'scale-110 bg-blue-500/20 text-blue-500' : 'bg-slate-100/50 dark:bg-slate-800/50 text-slate-400'}`}>
                                    <Plus className="w-5 h-5" />
                                </div>
                                <p className={isOver ? 'text-blue-500 font-bold' : ''}>
                                    {isOver ? 'Suelta aquí' : 'No hay leads en esta etapa'}
                                </p>
                                {!isOver && <p className="text-xs opacity-60">Arrastra uno aquí para moverlo</p>}
                            </div>
                        )}
                    </div>
                )}
            </Card>
        </div>
    )
}
