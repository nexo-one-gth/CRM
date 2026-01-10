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
    const [searchTerm, setSearchTerm] = useState('')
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
            const matchesSearch =
                `${lead.first_name} ${lead.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
                lead.phone.includes(searchTerm) ||
                lead.email?.toLowerCase().includes(searchTerm.toLowerCase())

            const matchesPriority = priorityFilter === 'all' || lead.priority === priorityFilter

            return matchesSearch && matchesPriority
        })
    }, [leads, searchTerm, priorityFilter])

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
        setSearchTerm('')
        setPriorityFilter('all')
    }

    if (!mounted) return null

    return (
        <div className="space-y-6">
            {/* Filters Bar */}
            <div className="flex flex-col sm:flex-row gap-4 bg-white/10 dark:bg-slate-900/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 dark:border-slate-700/30 shadow-xl transition-all duration-300">
                <div className="relative flex-1 group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                    <Input
                        placeholder="Buscar por nombre, teléfono o email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 bg-white/5 dark:bg-slate-950/20 border-white/10 dark:border-slate-800/50 rounded-xl focus-visible:ring-blue-500/20 focus-visible:border-blue-500/30 transition-all duration-300"
                    />
                </div>

                <div className="flex gap-2">
                    <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                        <SelectTrigger className="w-[140px] bg-white/5 dark:bg-slate-950/20 border-white/10 dark:border-slate-800/50 rounded-xl hover:bg-white/10 transition-all duration-300">
                            <SelectValue placeholder="Prioridad" />
                        </SelectTrigger>
                        <SelectContent className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-white/20 dark:border-slate-800">
                            <SelectItem value="all">Todas</SelectItem>
                            <SelectItem value="high">Alta</SelectItem>
                            <SelectItem value="medium">Media</SelectItem>
                            <SelectItem value="low">Baja</SelectItem>
                        </SelectContent>
                    </Select>

                    {(searchTerm || priorityFilter !== 'all') && (
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={clearFilters}
                            className="rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-all duration-300"
                        >
                            <X className="w-5 h-5" />
                        </Button>
                    )}
                </div>
            </div>

            {/* Kanban Board */}
            <DndContext
                sensors={sensors}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
            >
                <div className="flex flex-col gap-6">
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
