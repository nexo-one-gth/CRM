import { createClient } from '@/lib/supabase/server'
import LeadKanbanBoard from '@/components/leads/LeadKanbanBoard'
import NewLeadDialog from '@/components/leads/NewLeadDialog'
import InitializePipelineButton from '@/components/leads/InitializePipelineButton'

export default async function LeadsPage() {
    const supabase = await createClient()

    // Fetch pipeline stages
    const { data: stages } = await supabase
        .from('pipeline_stages')
        .select('*')
        .order('order', { ascending: true })

    // Fetch leads
    const { data: leads } = await supabase
        .from('leads')
        .select('*, pipeline_stages(*)')
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

    return (
        <div className="space-y-6 h-full flex flex-col">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Leads</h1>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">
                        Gestiona tu pipeline de ventas
                    </p>
                </div>
                {stages && stages.length > 0 && (
                    <NewLeadDialog stages={stages} />
                )}
            </div>

            {!stages || stages.length === 0 ? (
                <div className="flex-1 flex items-center justify-center">
                    <InitializePipelineButton />
                </div>
            ) : (
                <LeadKanbanBoard
                    initialStages={stages}
                    initialLeads={leads || []}
                />
            )}
        </div>
    )
}
