'use client'

import { Zap, Target, TrendingUp } from 'lucide-react'

type LeadsStatsProps = {
    totalLeads: number
    highPriorityLeads: number
    estimatedValue: number
}

const LeadsStats = ({ totalLeads, highPriorityLeads, estimatedValue }: LeadsStatsProps) => {
    return (
        <div className="px-4 pb-6 space-y-3">
            <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-2 mb-3">
                Estadísticas
            </div>

            {/* Total Leads */}
            <div className="group flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/10 dark:bg-slate-900/10 backdrop-blur-md border border-white/20 dark:border-slate-700/30 hover:bg-white/20 dark:hover:bg-slate-900/20 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-sm flex items-center justify-center border border-blue-400/30 group-hover:scale-110 transition-transform duration-300">
                    <Zap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Total Leads</p>
                    <p className="text-lg font-black text-slate-900 dark:text-white">{totalLeads}</p>
                </div>
            </div>

            {/* Alta Prioridad */}
            <div className="group flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/10 dark:bg-slate-900/10 backdrop-blur-md border border-white/20 dark:border-slate-700/30 hover:bg-white/20 dark:hover:bg-slate-900/20 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500/20 to-red-600/10 backdrop-blur-sm flex items-center justify-center border border-red-400/30 group-hover:scale-110 transition-transform duration-300">
                    <Target className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Alta Prioridad</p>
                    <p className="text-lg font-black text-slate-900 dark:text-white">{highPriorityLeads}</p>
                </div>
            </div>

            {/* Valor Estimado */}
            <div className="group flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/10 dark:bg-slate-900/10 backdrop-blur-md border border-white/20 dark:border-slate-700/30 hover:bg-white/20 dark:hover:bg-slate-900/20 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/10 backdrop-blur-sm flex items-center justify-center border border-green-400/30 group-hover:scale-110 transition-transform duration-300">
                    <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Valor Est.</p>
                    <p className="text-sm font-black text-slate-900 dark:text-white truncate">
                        {new Intl.NumberFormat('es-AR', {
                            style: 'currency',
                            currency: 'ARS',
                            maximumFractionDigits: 0,
                            notation: 'compact'
                        }).format(estimatedValue)}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default LeadsStats
