import { Card } from '@/components/ui/card'

export default function CalendarPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Calendario</h1>
                <p className="text-slate-600 dark:text-slate-400 mt-1">
                    Gestiona tus actividades
                </p>
            </div>

            <Card className="p-8 text-center">
                <p className="text-slate-500">Calendario en construcción</p>
            </Card>
        </div>
    )
}
