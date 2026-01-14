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
import { Input } from '@/components/ui/input'
import { Search, Filter, X } from 'lucide-react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'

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
}

type Props = {
    initialStages: Stage[]
    initialLeads: Lead[]
}

const DraggableLead = ({ lead, index, stages }: { lead: Lead, index: number, stages: Stage[] }) => {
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
            <LeadCard lead={lead} index={index} stages={stages} />
        </div>
    )
}

export default function LeadKanbanBoard({ initialStages, initialLeads }: Props) {
    const [stages] = useState(initialStages)
    const [leads, setLeads] = useState(initialLeads)
    const [activeLead, setActiveLead] = useState<Lead | null>(null)
    const [mounted, setMounted] = useState(false)

    // Filter states
    const [priorityFilter, setPriorityFilter] = useState<string>('all')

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

    const filteredLeads = useMemo(() => {
        return leads.filter(lead => {
            const matchesPriority = priorityFilter === 'all' || lead.priority === priorityFilter

            return matchesPriority
        })
    }, [leads, priorityFilter])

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

    const clearFilters = () => {
        setPriorityFilter('all')
    }

    // Filter stages requested by user: Contactado, Cotización, Seguimiento, Cierre
    const visibleStages = useMemo(() => {
        const allowedStages = ['Contactado', 'Cotización', 'Seguimiento', 'Cierre']
        return stages.filter(stage => allowedStages.includes(stage.name))
    }, [stages])

    if (!mounted) return null

    return (
        <div className="space-y-6">
            {/* Filters Bar - Clean & Minimalist */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-200/50 dark:border-slate-800/50">
                <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Filtrar por:</span>
                    <div className="flex gap-2">
                        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                            <SelectTrigger className="w-[140px] h-9 text-sm bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-lg hover:border-slate-300 dark:hover:border-slate-700 transition-colors focus:ring-1 focus:ring-slate-300 dark:focus:ring-slate-700">
                                <SelectValue placeholder="Prioridad" />
                            </SelectTrigger>
                            <SelectContent className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-slate-200 dark:border-slate-800">
                                <SelectItem value="all">Todas las prioridades</SelectItem>
                                <SelectItem value="high">Alta Prioridad</SelectItem>
                                <SelectItem value="medium">Media Prioridad</SelectItem>
                                <SelectItem value="low">Baja Prioridad</SelectItem>
                            </SelectContent>
                        </Select>

                        {priorityFilter !== 'all' && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={clearFilters}
                                className="h-9 px-2 text-xs text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors"
                            >
                                <X className="w-4 h-4 mr-1" />
                                Limpiar
                            </Button>
                        )}
                    </div>
                </div>

                <div className="text-xs text-slate-400">
                    {filteredLeads.length} leads visibles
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
                                    />
                                ))}
                            </StageAccordion>
                        )
                    })}
                </div>

                <DragOverlay>
                    {activeLead ? (
                        <div className="scale-105 cursor-grabbing shadow-2xl opacity-90 transition-transform duration-200">
                            <LeadCard lead={activeLead} index={0} />
                        </div>
                    ) : null}
                </DragOverlay>
            </DndContext>
        </div>
    )
}
