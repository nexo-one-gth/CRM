import { createClient } from '@/lib/supabase/server'
import { Card } from '@/components/ui/card'
import { Users, TrendingUp, DollarSign, Clock } from 'lucide-react'

export default async function DashboardPage() {
    const supabase = await createClient()

    // 1. Total Leads
    const { count: totalLeads } = await supabase
        .from('leads')
        .select('*', { count: 'exact', head: true })
        .is('deleted_at', null)

    // 2. Total Clients
    const { count: totalClients } = await supabase
        .from('clients')
        .select('*', { count: 'exact', head: true })

    // 3. Pipeline Value (Sum of estimated_value)
    const { data: pipelineData } = await supabase
        .from('leads')
        .select('estimated_value')
        .is('deleted_at', null)

    const totalPipelineValue = pipelineData?.reduce((acc, lead) => acc + (lead.estimated_value || 0), 0) || 0

    // 4. Activities Today
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const { count: activitiesTodayCount } = await supabase
        .from('activities')
        .select('*', { count: 'exact', head: true })
        .gte('scheduled_at', today.toISOString())
        .lt('scheduled_at', tomorrow.toISOString())

    // 5. Recent Activities
    const { data: recentActivities } = await supabase
        .from('activities')
        .select('*, profiles(full_name)')
        .order('created_at', { ascending: false })
        .limit(5)

    // 6. High Priority Leads
    const { data: attentionLeads } = await supabase
        .from('leads')
        .select('*')
        .eq('priority', 'high')
        .is('deleted_at', null)
        .limit(5)

    const stats = [
        {
            name: 'Total Leads',
            value: totalLeads || 0,
            icon: Users,
            color: 'from-blue-600 to-blue-400',
            bgColor: 'bg-blue-50 dark:bg-blue-950/20',
        },
        {
            name: 'Clientes',
            value: totalClients || 0,
            icon: TrendingUp,
            color: 'from-green-600 to-green-400',
            bgColor: 'bg-green-50 dark:bg-green-950/20',
        },
        {
            name: 'Valor Pipeline',
            value: new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(totalPipelineValue),
            icon: DollarSign,
            color: 'from-purple-600 to-purple-400',
            bgColor: 'bg-purple-50 dark:bg-purple-950/20',
        },
        {
            name: 'Actividades Hoy',
            value: activitiesTodayCount || 0,
            icon: Clock,
            color: 'from-orange-600 to-orange-400',
            bgColor: 'bg-orange-50 dark:bg-orange-950/20',
        },
    ]

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
                <p className="text-slate-600 dark:text-slate-400 mt-1">
                    Bienvenido a tu CRM - Resumen de hoy
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <Card key={stat.name} className={`p-6 ${stat.bgColor} border-none shadow-sm hover:shadow-md transition-shadow`}>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                                    {stat.name}
                                </p>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
                                    {stat.value}
                                </p>
                            </div>
                            <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg shadow-current/20`}>
                                <stat.icon className="w-6 h-6 text-white" />
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Actividades Recientes</h3>
                    <div className="space-y-4">
                        {recentActivities && recentActivities.length > 0 ? (
                            recentActivities.map((activity) => (
                                <div key={activity.id} className="flex items-start gap-3 pb-3 border-b border-slate-100 dark:border-slate-800 last:border-0 last:pb-0">
                                    <div className="w-2 h-2 mt-2 rounded-full bg-blue-500" />
                                    <div>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">{activity.title}</p>
                                        <p className="text-xs text-slate-500">{new Date(activity.created_at).toLocaleDateString()} - {activity.type}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-slate-500 text-sm italic">No hay actividades recientes</p>
                        )}
                    </div>
                </Card>

                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Leads de Alta Prioridad</h3>
                    <div className="space-y-4">
                        {attentionLeads && attentionLeads.length > 0 ? (
                            attentionLeads.map((lead) => (
                                <div key={lead.id} className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 last:border-0 last:pb-0">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold">
                                            {lead.first_name[0]}{lead.last_name[0]}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">{lead.first_name} {lead.last_name}</p>
                                            <p className="text-xs text-slate-500">{lead.phone}</p>
                                        </div>
                                    </div>
                                    <div className="px-2 py-1 rounded text-[10px] font-bold uppercase bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                                        Alta
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-slate-500 text-sm italic">No hay leads pendientes en alta prioridad</p>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    )
}
