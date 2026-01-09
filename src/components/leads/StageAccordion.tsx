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
                    rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900 
                    transition-all duration-300 hover:shadow-md
                    ${isOver ? 'ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-slate-950' : ''}
                `}
            >
                <div
                    className="flex items-center justify-between p-5 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <div className="flex items-center gap-4">
                        <h3 className="font-extrabold text-2xl text-slate-800 dark:text-slate-100 tracking-tight">
                            {stage.name}
                        </h3>
                        <div className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold text-sm">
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
                            p-6 bg-slate-50/50 dark:bg-slate-950/20 min-h-[120px] border-t border-slate-100 dark:border-slate-800
                            transition-all duration-300
                            ${isOver ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}
                        `}
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                            {children}
                        </div>
                        {leads.length === 0 && (
                            <div className="flex flex-col items-center justify-center h-24 text-slate-400 text-sm font-medium border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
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
