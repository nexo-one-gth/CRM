'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import LeadCard from './LeadCard'
import {
    DndContext,
    DragOverlay,
    useDraggable,
    useDroppable,
    DragEndEvent,
    DragStartEvent,
    useSensor,
    useSensors,
    PointerSensor
} from '@dnd-kit/core'
import { updateLeadStage } from '@/app/actions/pipeline'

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
}

type Props = {
    initialStages: Stage[]
    initialLeads: Lead[]
}

const DroppableStage = ({ stage, children, className }: { stage: Stage, children: React.ReactNode, className?: string }) => {
    const { isOver, setNodeRef } = useDroppable({
        id: stage.id,
    })

    return (
        <div ref={setNodeRef} className={`${className} ${isOver ? 'ring-2 ring-primary/50 bg-slate-50 dark:bg-slate-800/50' : ''}`}>
            {children}
        </div>
    )
}

const DraggableLead = ({ lead, index, totalLeads }: { lead: Lead, index: number, totalLeads: number }) => {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
        id: lead.id,
        data: { lead, index }
    })

    const style = transform ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0) rotate(${(index % 3 - 1) * 2}deg)`,
        zIndex: 100,
        opacity: isDragging ? 0 : 1
    } : {
        top: `${index * 60}px`,
        transform: `rotate(${(index % 3 - 1) * 2}deg)`,
        zIndex: totalLeads - index,
    }

    // Only apply absolute positioning if not being dragged (or rather, always absolute per original design, but transform handles movement)
    // The original design relies on absolute positioning for the stack effect.
    // When dragging, we use the DragOverlay, so the original element can be hidden or stay in place.
    // We set opacity: 0 when dragging so it looks like it moved.

    return (
        <div
            ref={setNodeRef}
            {...listeners}
            {...attributes}
            className="absolute w-full transition-all duration-300 hover:z-50 cursor-grab active:cursor-grabbing"
            style={style}
        >
            <LeadCard lead={lead} index={index} />
        </div>
    )
}

export default function LeadKanbanBoard({ initialStages, initialLeads }: Props) {
    const [stages] = useState(initialStages)
    const [leads, setLeads] = useState(initialLeads)
    const [activeLead, setActiveLead] = useState<Lead | null>(null)

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        })
    )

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

    const handleDragStart = (event: DragStartEvent) => {
        const { active } = event
        const lead = leads.find(l => l.id === active.id)
        if (lead) setActiveLead(lead)
    }

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event

        setActiveLead(null)

        if (!over) return

        const activeId = active.id as string
        const overId = over.id as string // This is the stage ID

        const currentLead = leads.find(l => l.id === activeId)

        // If lead exists and dropped on a different stage
        if (currentLead && currentLead.stage_id !== overId) {
            // Optimistic update
            setLeads(prev => prev.map(lead =>
                lead.id === activeId
                    ? { ...lead, stage_id: overId }
                    : lead
            ))

            try {
                await updateLeadStage(activeId, overId)
            } catch (error) {
                console.error('Failed to update lead stage:', error)
                // Revert on error
                setLeads(prev => prev.map(lead =>
                    lead.id === activeId
                        ? { ...lead, stage_id: currentLead.stage_id }
                        : lead
                ))
            }
        }
    }

    return (
        <DndContext
            sensors={sensors}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
        >
            <div className="flex-1 overflow-x-auto">
                <div className="flex gap-4 h-full pb-4" style={{ minWidth: 'max-content' }}>
                    {stages.map((stage) => {
                        const stageLeads = getLeadsByStage(stage.id)
                        return (
                            <DroppableStage
                                key={stage.id}
                                stage={stage}
                                className="flex-shrink-0 w-80 h-full"
                            >
                                <Card className={`h-full flex flex-col transition-colors duration-200 ${getStageColor(stage.color)}`}>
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

                                    <div className="flex-1 p-4 overflow-y-auto relative min-h-[200px]">
                                        {stageLeads.length === 0 ? (
                                            <p className="text-sm text-slate-500 text-center py-8">
                                                No hay leads en esta etapa
                                            </p>
                                        ) : (
                                            <div className="relative" style={{ minHeight: `${stageLeads.length * 60 + 200}px` }}>
                                                {stageLeads.map((lead, index) => (
                                                    <DraggableLead
                                                        key={lead.id}
                                                        lead={lead}
                                                        index={index}
                                                        totalLeads={stageLeads.length}
                                                    />
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </Card>
                            </DroppableStage>
                        )
                    })}
                </div>
            </div>

            <DragOverlay>
                {activeLead ? (
                    <div className="w-80 rotate-2 cursor-grabbing opacity-90 shadow-2xl scale-105">
                        <LeadCard lead={activeLead} />
                    </div>
                ) : null}
            </DragOverlay>
        </DndContext>
    )
}
