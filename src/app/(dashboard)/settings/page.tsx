import { Card } from '@/components/ui/card'

export default function SettingsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Configuración</h1>
                <p className="text-slate-600 dark:text-slate-400 mt-1">
                    Personaliza tu CRM
                </p>
            </div>

            <Card className="p-8 text-center">
                <p className="text-slate-500">Configuración en construcción</p>
            </Card>
        </div>
    )
}
