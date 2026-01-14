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
    const [isOpen, setIsOpen] = useState(false)
    const { setNodeRef, isOver } = useDroppable({
        id: stage.id,
    })

    return (
        <div className="group">
            <Card
                className={`
                    rounded-lg overflow-hidden
                    bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl
                    border border-white/40 dark:border-slate-700/40
                    transition-all duration-300
                    hover:bg-white/60 dark:hover:bg-slate-900/60
                    hover:border-blue-500/20 dark:hover:border-blue-400/20
                    hover:shadow-lg hover:shadow-blue-900/5
                    ${isOver ? 'ring-1 ring-blue-500/50 bg-blue-50/30 dark:bg-blue-900/10' : 'shadow-sm'}
                `}
            >
                <div
                    className="flex items-center justify-between px-3 py-2.5 cursor-pointer select-none"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded-md transition-colors ${isOpen ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                            {isOpen ? (
                                <ChevronUp className="w-4 h-4" />
                            ) : (
                                <ChevronDown className="w-4 h-4" />
                            )}
                        </div>

                        <h3 className="font-semibold text-base text-slate-700 dark:text-slate-200 tracking-tight">
                            {stage.name}
                        </h3>

                        <div className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                {leads.length} leads
                            </span>
                        </div>
                    </div>
                </div>

                <div
                    ref={setNodeRef}
                    className={`
                        transition-all duration-300 ease-in-out
                        ${isOpen ? 'opacity-100 max-h-[5000px] border-t border-slate-200/50 dark:border-slate-800/50' : 'opacity-0 max-h-0 overflow-hidden'}
                        ${isOver ? 'bg-blue-50/30 dark:bg-blue-900/5' : ''}
                    `}
                >
                    <div className="p-3">
                        <div className="flex flex-col space-y-3">
                            {children}
                        </div>

                        {leads.length === 0 && (
                            <div className={`
                                flex flex-col items-center justify-center py-8 
                                border border-dashed rounded-lg transition-all duration-300
                                ${isOver ? 'border-blue-400/50 bg-blue-500/5' : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20'}
                            `}>
                                <p className={`text-xs font-medium ${isOver ? 'text-blue-500' : 'text-slate-400'}`}>
                                    {isOver ? 'Suelta para mover aquí' : 'Sin leads en esta etapa'}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </Card>
        </div>
    )
}
