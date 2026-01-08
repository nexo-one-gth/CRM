import { createClient } from '@/lib/supabase/server'
import { Card } from '@/components/ui/card'
import { Users, TrendingUp, DollarSign, Clock } from 'lucide-react'

export default async function DashboardPage() {
    const supabase = await createClient()

    // Fetch basic stats
    const { count: totalLeads } = await supabase
        .from('leads')
        .select('*', { count: 'exact', head: true })
        .is('deleted_at', null)

    const { count: totalClients } = await supabase
        .from('clients')
        .select('*', { count: 'exact', head: true })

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
            value: '$0',
            icon: DollarSign,
            color: 'from-purple-600 to-purple-400',
            bgColor: 'bg-purple-50 dark:bg-purple-950/20',
        },
        {
            name: 'Actividades Hoy',
            value: 0,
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
                    Bienvenido a tu CRM
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <Card key={stat.name} className={`p-6 ${stat.bgColor} border-none`}>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                                    {stat.name}
                                </p>
                                <p className="text-3xl font-bold text-slate-900 dark:text-white mt-2">
                                    {stat.value}
                                </p>
                            </div>
                            <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                                <stat.icon className="w-6 h-6 text-white" />
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Actividades Recientes</h3>
                    <p className="text-slate-500 text-sm">No hay actividades recientes</p>
                </Card>

                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Leads que Requieren Atención</h3>
                    <p className="text-slate-500 text-sm">No hay leads pendientes</p>
                </Card>
            </div>
        </div>
    )
}
