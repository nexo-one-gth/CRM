'use client'

import { useState } from 'react'
import LeadCard from './LeadCard'
import StageAccordion from './StageAccordion'
import {
    DndContext,
    DragOverlay,
    useDraggable,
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

const DraggableLead = ({ lead, index }: { lead: Lead, index: number }) => {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
        id: lead.id,
        data: { lead, index }
    })

    const style = transform ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        zIndex: 100,
    } : undefined

    return (
        <div
            ref={setNodeRef}
            {...listeners}
            {...attributes}
            style={style}
            className={`touch-none ${isDragging ? 'opacity-0' : 'opacity-100'}`}
        >
            {/* Pass index 0 to avoid stacked shadow effect */}
            <LeadCard lead={lead} index={0} />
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
            <div className="flex flex-col gap-4 pb-10">
                {stages.map((stage) => {
                    const stageLeads = getLeadsByStage(stage.id)
                    return (
                        <StageAccordion
                            key={stage.id}
                            stage={stage}
                            leads={stageLeads}
                        >
                            {stageLeads.map((lead, index) => (
                                <DraggableLead
                                    key={lead.id}
                                    lead={lead}
                                    index={index}
                                />
                            ))}
                        </StageAccordion>
                    )
                })}
            </div>

            <DragOverlay>
                {activeLead ? (
                    <div className="scale-105 cursor-grabbing shadow-2xl opacity-90">
                        <LeadCard lead={activeLead} index={0} />
                    </div>
                ) : null}
            </DragOverlay>
        </DndContext>
    )
}
