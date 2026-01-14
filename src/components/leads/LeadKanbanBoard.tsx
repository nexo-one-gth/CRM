'use client'

import { useState, useMemo, useEffect } from 'react'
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
    updated_at: string
    messages_sent?: number
    automation_status?: {
        status: 'pending' | 'active' | 'completed' | 'expired' | 'failed'
        message_count: number
        last_message_at: string | null
        workflow_id: string | null
        sla_expires_at: string | null
    }
}

type Props = {
    initialStages: Stage[]
    initialLeads: Lead[]
}

const DraggableLead = ({ lead, index, stages, stageName }: { lead: Lead, index: number, stages: Stage[], stageName: string }) => {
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
            <LeadCard lead={lead} index={index} stages={stages} stageName={stageName} />
        </div>
    )
}

export default function LeadKanbanBoard({ initialStages, initialLeads }: Props) {
    const [stages] = useState(initialStages)
    const [leads, setLeads] = useState(initialLeads)
    const [activeLead, setActiveLead] = useState<Lead | null>(null)
    const [mounted, setMounted] = useState(false)

    // Filter states
    const [selectedStage, setSelectedStage] = useState<string>('Todos')

    // Fix hydration mismatch
    useEffect(() => {
        setMounted(true)
    }, [])

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        })
    )

    // In the new implementation we don't filter leads individually, but stages.
    // However, we keep this for compatibility if we add other filters later.
    const filteredLeads = useMemo(() => {
        return leads
    }, [leads])

    const getLeadsByStage = (stageId: string) => {
        return filteredLeads.filter(lead => lead.stage_id === stageId)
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
        const overId = over.id as string

        const currentLead = leads.find(l => l.id === activeId)

        if (currentLead && currentLead.stage_id !== overId) {
            setLeads(prev => prev.map(lead =>
                lead.id === activeId
                    ? { ...lead, stage_id: overId }
                    : lead
            ))

            try {
                await updateLeadStage(activeId, overId)
            } catch (error) {
                console.error('Failed to update lead stage:', error)
                setLeads(prev => prev.map(lead =>
                    lead.id === activeId
                        ? { ...lead, stage_id: currentLead.stage_id }
                        : lead
                ))
            }
        }
    }

    // Dynamic filters based on actual DB content + Whitelist
    const STAGE_FILTERS = useMemo(() => {
        // Broad whitelist to include potential legacy names or variations
        const WHITELIST = ['Contactado', 'Primer Contacto', 'Segundo Contacto', 'Cotización', 'Cotizacion', 'Seguimiento', 'Cierre']

        // Get names that actually exist in the DB stages
        const existingNames = stages
            .map(s => s.name)
            .filter(name => WHITELIST.includes(name))

        // Return 'Todos' + unique existing names
        return ['Todos', ...Array.from(new Set(existingNames))]
    }, [stages])

    // Filter stages requested by user
    const visibleStages = useMemo(() => {
        const allowedStages = ['Contactado', 'Primer Contacto', 'Segundo Contacto', 'Cotización', 'Cotizacion', 'Seguimiento', 'Cierre']
        let stagesToShow = stages.filter(stage => allowedStages.includes(stage.name))

        if (selectedStage !== 'Todos') {
            stagesToShow = stagesToShow.filter(stage => stage.name === selectedStage)
        }
        return stagesToShow
    }, [stages, selectedStage])

    // Calculate visible leads count based on visible stages
    const visibleLeadsCount = useMemo(() => {
        if (!mounted) return 0
        const visibleStageIds = visibleStages.map(s => s.id)
        return filteredLeads.filter(l => visibleStageIds.includes(l.stage_id)).length
    }, [visibleStages, filteredLeads, mounted])

    if (!mounted) return null

    return (
        <div className="space-y-6">
            {/* Filters Bar - Pills Design */}
            <div className="flex flex-col gap-4 pb-2 border-b border-slate-200/50 dark:border-slate-800/50">
                <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        Filtrar por etapa:
                    </div>
                    <div className="text-xs text-slate-400">
                        {visibleLeadsCount} leads visibles
                    </div>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {STAGE_FILTERS.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setSelectedStage(filter)}
                            className={`
                                px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200
                                ${selectedStage === filter
                                    ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20 dark:bg-slate-100 dark:text-slate-900 dark:shadow-slate-100/20'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700'}
                            `}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            {/* Kanban Board */}
            <DndContext
                sensors={sensors}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
            >
                <div className="flex flex-col gap-4">
                    {visibleStages.map((stage) => {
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
                                        stages={stages}
                                        stageName={stage.name}
                                    />
                                ))}
                            </StageAccordion>
                        )
                    })}
                </div>

                <DragOverlay>
                    {activeLead ? (
                        <div className="scale-105 cursor-grabbing shadow-2xl opacity-90 transition-transform duration-200">
                            <LeadCard
                                lead={activeLead}
                                index={0}
                                stages={stages}
                                stageName={stages.find(s => s.id === activeLead.stage_id)?.name}
                            />
                        </div>
                    ) : null}
                </DragOverlay>
            </DndContext>
        </div>
    )
}
