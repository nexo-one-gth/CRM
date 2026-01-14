import { Clock, CheckCircle2, XCircle, Loader2, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

type AutomationStatusProps = {
    status: 'pending' | 'active' | 'completed' | 'expired' | 'failed'
    messageCount: number
    lastMessageAt: string | null
    slaExpiresAt: string | null
    className?: string
}

/**
 * Componente para mostrar el estado de automatización de N8N
 * 
 * Implementa la estética Glassmorphism del CRM:
 * - Fondos translúcidos con backdrop-blur
 * - Bordes sutiles
 * - Indicadores visuales con iconos de Lucide React
 */
export const AutomationStatus = ({
    status,
    messageCount,
    lastMessageAt,
    slaExpiresAt,
    className,
}: AutomationStatusProps) => {
    const getStatusConfig = () => {
        switch (status) {
            case 'active':
                return {
                    icon: <Loader2 className="h-4 w-4 animate-spin text-blue-400" />,
                    label: 'Enviando',
                    bgColor: 'bg-blue-500/10',
                    borderColor: 'border-blue-400/30',
                }
            case 'completed':
                return {
                    icon: <CheckCircle2 className="h-4 w-4 text-green-400" />,
                    label: 'Completado',
                    bgColor: 'bg-green-500/10',
                    borderColor: 'border-green-400/30',
                }
            case 'expired':
                return {
                    icon: <AlertCircle className="h-4 w-4 text-yellow-400" />,
                    label: 'Expirado',
                    bgColor: 'bg-yellow-500/10',
                    borderColor: 'border-yellow-400/30',
                }
            case 'failed':
                return {
                    icon: <XCircle className="h-4 w-4 text-red-400" />,
                    label: 'Fallido',
                    bgColor: 'bg-red-500/10',
                    borderColor: 'border-red-400/30',
                }
            default:
                return {
                    icon: <Clock className="h-4 w-4 text-gray-400" />,
                    label: 'Pendiente',
                    bgColor: 'bg-white/5',
                    borderColor: 'border-white/20',
                }
        }
    }

    const config = getStatusConfig()

    // Calcular tiempo transcurrido desde el último mensaje
    const getTimeElapsed = () => {
        if (!lastMessageAt) return null

        const now = new Date()
        const last = new Date(lastMessageAt)
        const diffMs = now.getTime() - last.getTime()
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
        const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))

        if (diffHours > 0) {
            return `Hace ${diffHours}h`
        }
        if (diffMinutes > 0) {
            return `Hace ${diffMinutes}m`
        }
        return 'Reciente'
    }

    return (
        <div
            className={cn(
                'flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg backdrop-blur-md border transition-all duration-200',
                config.bgColor,
                config.borderColor,
                className
            )}
        >
            <div className="flex items-center gap-2">
                {config.icon}
                <span className="text-xs font-medium text-white/90">
                    {config.label}
                </span>
            </div>

            <div className="flex items-center gap-2">
                {/* Indicador de mensajes */}
                <div className="flex items-center gap-1">
                    {[1, 2, 3, 4].map((num) => (
                        <div
                            key={num}
                            className={cn(
                                'w-1.5 h-1.5 rounded-full transition-all duration-200',
                                num <= messageCount
                                    ? 'bg-white/80 shadow-sm shadow-white/50'
                                    : 'bg-white/20'
                            )}
                        />
                    ))}
                </div>

                {/* Contador de mensajes */}
                <span className="text-xs text-white/70 font-mono">
                    {messageCount}/4
                </span>
            </div>

            {/* Tiempo transcurrido */}
            {lastMessageAt && (
                <span className="text-xs text-white/50">
                    {getTimeElapsed()}
                </span>
            )}
        </div>
    )
}
