'use client'

import { Button } from '@/components/ui/button'
import { seedPipeline } from '@/app/actions/pipeline'
import { useState } from 'react'
import { Loader2, Wand2 } from 'lucide-react'
import { toast } from 'sonner' // Assuming sonner is used, or generic alert

export default function InitializePipelineButton() {
    const [isLoading, setIsLoading] = useState(false)

    const handleInitialize = async () => {
        setIsLoading(true)
        try {
            await seedPipeline()
            toast.success('Pipeline inicializado correctamente')
        } catch (error) {
            console.error(error)
            toast.error('Error al inicializar el pipeline')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-900/50">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-4">
                <Wand2 className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                Tu Pipeline está vacío
            </h3>
            <p className="text-slate-500 text-center max-w-md mb-6">
                Parece que aún no has configurado las etapas de tu proceso de ventas.
                Podemos crear un pipeline estándar automáticamente por ti.
            </p>
            <Button
                onClick={handleInitialize}
                disabled={isLoading}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white"
            >
                {isLoading ? (
                    <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creando etapas...
                    </>
                ) : (
                    <>
                        Inicializar Pipeline Estándar
                    </>
                )}
            </Button>
        </div>
    )
}
