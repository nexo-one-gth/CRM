import { createClient } from '@/lib/supabase/server'
import LeadKanbanBoard from '@/components/leads/LeadKanbanBoard'
import NewLeadDialog from '@/components/leads/NewLeadDialog'
import InitializePipelineButton from '@/components/leads/InitializePipelineButton'
import { Card } from '@/components/ui/card'
import { Filter, Search, Zap, Target, TrendingUp } from 'lucide-react'

export default async function LeadsPage() {
    const supabase = await createClient()

    // Fetch pipeline stages
    const { data: stages } = await supabase
        .from('pipeline_stages')
        .select('*')
        .order('order', { ascending: true })

    // Fetch leads with their stages
    const { data: leads } = await supabase
        .from('leads')
        .select('*')
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

    // Quick stats for the leads page
    const totalLeads = leads?.length || 0
    const highPriorityLeads = leads?.filter(l => l.priority === 'high').length || 0
    const estimatedValue = leads?.reduce((acc, l) => acc + (l.estimated_value || 0), 0) || 0

    return (
        <div className="space-y-8 pb-10">
            {/* Header Section */}
            <div className="flex items-center justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Funnel de <span className="text-blue-600 dark:text-blue-400">Ventas</span>
                    </h1>
                </div>
                {stages && stages.length > 0 && (
                    <NewLeadDialog stages={stages} />
                )}
            </div>

            {/* Quick Stats Banner */}
            {stages && stages.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <Card className="p-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border-slate-200 dark:border-slate-800 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                            <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Leads</p>
                            <p className="text-2xl font-black text-slate-900 dark:text-white">{totalLeads}</p>
                        </div>
                    </Card>
                    <Card className="p-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border-slate-200 dark:border-slate-800 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                            <Target className="w-6 h-6 text-red-600 dark:text-red-400" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Alta Prioridad</p>
                            <p className="text-2xl font-black text-slate-900 dark:text-white">{highPriorityLeads}</p>
                        </div>
                    </Card>
                    <Card className="p-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border-slate-200 dark:border-slate-800 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                            <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Valor Estimado</p>
                            <p className="text-2xl font-black text-slate-900 dark:text-white">
                                {new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(estimatedValue)}
                            </p>
                        </div>
                    </Card>
                </div>
            )}

            {/* Pipeline Section */}
            {!stages || stages.length === 0 ? (
                <div className="min-h-[400px] flex items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                    <InitializePipelineButton />
                </div>
            ) : (
                <div className="space-y-6">
                    <LeadKanbanBoard
                        initialStages={stages}
                        initialLeads={leads || []}
                    />
                </div>
            )}
        </div>
    )
}
