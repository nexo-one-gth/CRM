import { createClient } from '@/lib/supabase/server'
import LeadKanbanBoard from '@/components/leads/LeadKanbanBoard'
import NewLeadDialog from '@/components/leads/NewLeadDialog'
import InitializePipelineButton from '@/components/leads/InitializePipelineButton'

export const dynamic = 'force-dynamic'

export default async function LeadsPage() {
    const supabase = await createClient()

    // Fetch pipeline stages
    const { data: stages } = await supabase
        .from('pipeline_stages')
        .select('*')
        .order('order', { ascending: true })

    console.log('DEBUG: Stages fetched from DB:', stages)

    // Fetch leads with their stages (including updated_at for time indicator)
    const { data: leads } = await supabase
        .from('leads')
        .select('*')
        .is('deleted_at', null)
        .order('updated_at', { ascending: false })

    return (
        <div className="space-y-8 pb-10">
            {/* Header Section */}
            <div className="flex items-center justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        <span className="text-blue-600 dark:text-blue-400">Leads</span>
                    </h1>
                </div>
                {stages && stages.length > 0 && (
                    <NewLeadDialog stages={stages} />
                )}
            </div>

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
