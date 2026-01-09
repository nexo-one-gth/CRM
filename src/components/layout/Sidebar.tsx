import { createClient } from '@/lib/supabase/server'
import LeadsStats from './LeadsStats'
import SidebarNav from './SidebarNav'

export default async function Sidebar() {
    const supabase = await createClient()

    // Fetch leads stats
    const { data: leads } = await supabase
        .from('leads')
        .select('priority, estimated_value')
        .is('deleted_at', null)

    const totalLeads = leads?.length || 0
    const highPriorityLeads = leads?.filter(l => l.priority === 'high').length || 0
    const estimatedValue = leads?.reduce((acc, l) => acc + (l.estimated_value || 0), 0) || 0

    return (
        <div className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
            <div className="flex flex-col h-full">
                <div className="p-6">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        DocSpot
                    </h1>
                </div>

                <SidebarNav />

                {/* Leads Stats */}
                <LeadsStats
                    totalLeads={totalLeads}
                    highPriorityLeads={highPriorityLeads}
                    estimatedValue={estimatedValue}
                />
            </div>
        </div>
    )
}
