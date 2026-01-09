'use client'

import { Button } from '@/components/ui/button'
import { seedPipeline } from '@/app/actions/pipeline'
import { useState } from 'react'
import { Loader2, Sparkles } from 'lucide-react'
import { toast } from 'sonner'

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
        <div className="flex flex-col items-center justify-center p-12 text-center max-w-lg mx-auto">
            <div className="w-24 h-24 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-3xl flex items-center justify-center mb-8 relative group">
                <div className="absolute inset-0 bg-blue-500/10 blur-xl group-hover:blur-2xl transition-all duration-500 rounded-3xl" />
                <Sparkles className="w-12 h-12 text-blue-600 dark:text-blue-400 relative z-10 animate-pulse" />
            </div>

            <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">
                Impulsa tus <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Ventas</span>
            </h3>

            <p className="text-slate-500 dark:text-slate-400 text-lg mb-8 font-medium leading-relaxed">
                Parece que aún no tienes configurado tu proceso comercial.
                Podemos crear un pipeline profesional con etapas optimizadas por ti.
            </p>

            <Button
                onClick={handleInitialize}
                disabled={isLoading}
                size="lg"
                className="h-14 px-8 text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-2xl shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-105 transition-all duration-300"
            >
                {isLoading ? (
                    <>
                        <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                        Configurando tu éxito...
                    </>
                ) : (
                    <>
                        <Sparkles className="w-6 h-6 mr-3" />
                        Inicializar Pipeline Estándar
                    </>
                )}
            </Button>
        </div>
    )
}
