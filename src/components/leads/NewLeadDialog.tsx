'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createLead } from '@/app/actions/pipeline'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Plus, ChevronDown, ChevronUp } from 'lucide-react'
import { Textarea } from '@/components/ui/textarea'

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'

type Stage = {
    id: string
    name: string
}

type Props = {
    stages: Stage[]
}

export default function NewLeadDialog({ stages }: Props) {
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)

    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        dni: '',
        phone: '',
        phone_alt: '',
        email: '',
        address_street: '',
        address_city: '',
        address_state: '',
        address_zip: '',
        campaign: '',
        source: '',
        stage_id: stages[0]?.id || '',
        priority: 'medium' as 'low' | 'medium' | 'high',
        estimated_value: '',
        notes: '',
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            if (!formData.stage_id) {
                alert('Por favor selecciona una etapa del pipeline')
                setLoading(false)
                return
            }

            await createLead({
                first_name: formData.first_name,
                last_name: formData.last_name,
                dni: formData.dni || null,
                phone: formData.phone,
                phone_alt: formData.phone_alt || null,
                email: formData.email || null,
                address_street: formData.address_street || null,
                address_city: formData.address_city || null,
                address_state: formData.address_state || null,
                address_zip: formData.address_zip || null,
                campaign: formData.campaign || null,
                source: formData.source || null,
                stage_id: formData.stage_id,
                priority: formData.priority,
                estimated_value: formData.estimated_value ? parseFloat(formData.estimated_value) : null,
                notes: formData.notes || null,
            })

            setFormData({
                first_name: '',
                last_name: '',
                dni: '',
                phone: '',
                phone_alt: '',
                email: '',
                address_street: '',
                address_city: '',
                address_state: '',
                address_zip: '',
                campaign: '',
                source: '',
                stage_id: stages[0]?.id || '',
                priority: 'medium',
                estimated_value: '',
                notes: '',
            })
            setOpen(false)
        } catch (error: any) {
            console.error('Error creating lead:', error)
            alert('Error al crear el lead: ' + (error.message || 'Error desconocido'))
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="h-12 px-6 bg-slate-900 dark:bg-slate-100 border-none hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-bold rounded-xl transition-all duration-300 hover:scale-105 shadow-xl shadow-slate-900/20">
                    <Plus className="w-5 h-5 mr-2" />
                    Nuevo Lead
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[650px] max-h-[90vh] overflow-hidden flex flex-col p-0 bg-white/80 dark:bg-slate-900/90 backdrop-blur-xl border-white/20 dark:border-slate-800 shadow-2xl">
                <DialogHeader className="p-6 pb-2">
                    <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 bg-clip-text text-transparent">
                        Nuevo Lead
                    </DialogTitle>
                    <DialogDescription className="text-slate-500 dark:text-slate-400">
                        Completa la información del prospecto para añadirlo al pipeline
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 pb-6 space-y-6">
                    <Accordion type="multiple" defaultValue={['personal', 'contact']} className="space-y-4">
                        {/* Datos Personales */}
                        <AccordionItem value="personal" className="border border-white/10 dark:border-slate-800 rounded-xl overflow-hidden bg-white/5 dark:bg-slate-950/20 transition-all duration-300">
                            <AccordionTrigger className="px-4 hover:no-underline hover:bg-white/10 dark:hover:bg-slate-800/50 transition-colors">
                                <span className="font-bold text-slate-800 dark:text-slate-100">Datos Personales</span>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4 pt-2 space-y-4 transition-all duration-500">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="first_name" className="text-xs font-semibold uppercase tracking-wider text-slate-500">Nombre *</Label>
                                        <Input
                                            id="first_name"
                                            value={formData.first_name}
                                            onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                                            required
                                            placeholder="Juan"
                                            className="bg-white/5 dark:bg-slate-950/30 border-white/10 dark:border-slate-800/50 rounded-lg focus-visible:ring-blue-500/20"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="last_name" className="text-xs font-semibold uppercase tracking-wider text-slate-500">Apellido *</Label>
                                        <Input
                                            id="last_name"
                                            value={formData.last_name}
                                            onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                                            required
                                            placeholder="Pérez"
                                            className="bg-white/5 dark:bg-slate-950/30 border-white/10 dark:border-slate-800/50 rounded-lg focus-visible:ring-blue-500/20"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="dni" className="text-xs font-semibold uppercase tracking-wider text-slate-500">DNI</Label>
                                    <Input
                                        id="dni"
                                        value={formData.dni}
                                        onChange={(e) => setFormData({ ...formData, dni: e.target.value })}
                                        placeholder="22000679"
                                        className="bg-white/5 dark:bg-slate-950/30 border-white/10 dark:border-slate-800/50 rounded-lg focus-visible:ring-blue-500/20"
                                    />
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        {/* Datos de Contacto */}
                        <AccordionItem value="contact" className="border border-white/10 dark:border-slate-800 rounded-xl overflow-hidden bg-white/5 dark:bg-slate-950/20 transition-all duration-300">
                            <AccordionTrigger className="px-4 hover:no-underline hover:bg-white/10 dark:hover:bg-slate-800/50 transition-colors">
                                <span className="font-bold text-slate-800 dark:text-slate-100">Datos de Contacto</span>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4 pt-2 space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wider text-slate-500">Teléfono *</Label>
                                        <Input
                                            id="phone"
                                            type="tel"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            required
                                            placeholder="+54-11-65841464"
                                            className="bg-white/5 dark:bg-slate-950/30 border-white/10 dark:border-slate-800/50 rounded-lg"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone_alt" className="text-xs font-semibold uppercase tracking-wider text-slate-500">Teléfono Alternativo</Label>
                                        <Input
                                            id="phone_alt"
                                            type="tel"
                                            value={formData.phone_alt}
                                            onChange={(e) => setFormData({ ...formData, phone_alt: e.target.value })}
                                            placeholder="+54-11-12345678"
                                            className="bg-white/5 dark:bg-slate-950/30 border-white/10 dark:border-slate-800/50 rounded-lg"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-slate-500">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="ejemplo@email.com"
                                        className="bg-white/5 dark:bg-slate-950/30 border-white/10 dark:border-slate-800/50 rounded-lg"
                                    />
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        {/* Dirección */}
                        <AccordionItem value="address" className="border border-white/10 dark:border-slate-800 rounded-xl overflow-hidden bg-white/5 dark:bg-slate-950/20 transition-all duration-300">
                            <AccordionTrigger className="px-4 hover:no-underline hover:bg-white/10 dark:hover:bg-slate-800/50 transition-colors">
                                <span className="font-bold text-slate-800 dark:text-slate-100">Dirección</span>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4 pt-2 space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="address_street" className="text-xs font-semibold uppercase tracking-wider text-slate-500">Calle</Label>
                                    <Input
                                        id="address_street"
                                        value={formData.address_street}
                                        onChange={(e) => setFormData({ ...formData, address_street: e.target.value })}
                                        placeholder="Av. Corrientes 1234"
                                        className="bg-white/5 dark:bg-slate-950/30 border-white/10 dark:border-slate-800/50 rounded-lg"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="address_city" className="text-xs font-semibold uppercase tracking-wider text-slate-500">Ciudad</Label>
                                        <Input
                                            id="address_city"
                                            value={formData.address_city}
                                            onChange={(e) => setFormData({ ...formData, address_city: e.target.value })}
                                            placeholder="Buenos Aires"
                                            className="bg-white/5 dark:bg-slate-950/30 border-white/10 dark:border-slate-800/50 rounded-lg"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="address_state" className="text-xs font-semibold uppercase tracking-wider text-slate-500">Provincia</Label>
                                        <Input
                                            id="address_state"
                                            value={formData.address_state}
                                            onChange={(e) => setFormData({ ...formData, address_state: e.target.value })}
                                            placeholder="CABA"
                                            className="bg-white/5 dark:bg-slate-950/30 border-white/10 dark:border-slate-800/50 rounded-lg"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="address_zip" className="text-xs font-semibold uppercase tracking-wider text-slate-500">Código Postal</Label>
                                    <Input
                                        id="address_zip"
                                        value={formData.address_zip}
                                        onChange={(e) => setFormData({ ...formData, address_zip: e.target.value })}
                                        placeholder="C1043"
                                        className="bg-white/5 dark:bg-slate-950/30 border-white/10 dark:border-slate-800/50 rounded-lg"
                                    />
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        {/* Datos de Origen */}
                        <AccordionItem value="origin" className="border border-white/10 dark:border-slate-800 rounded-xl overflow-hidden bg-white/5 dark:bg-slate-950/20 transition-all duration-300">
                            <AccordionTrigger className="px-4 hover:no-underline hover:bg-white/10 dark:hover:bg-slate-800/50 transition-colors">
                                <span className="font-bold text-slate-800 dark:text-slate-100">Datos de Origen</span>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4 pt-2 space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="campaign" className="text-xs font-semibold uppercase tracking-wider text-slate-500">Campaña</Label>
                                    <Input
                                        id="campaign"
                                        value={formData.campaign}
                                        onChange={(e) => setFormData({ ...formData, campaign: e.target.value })}
                                        placeholder="Campaña Verano 2024"
                                        className="bg-white/5 dark:bg-slate-950/30 border-white/10 dark:border-slate-800/50 rounded-lg"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="source" className="text-xs font-semibold uppercase tracking-wider text-slate-500">Fuente</Label>
                                    <Select
                                        value={formData.source}
                                        onValueChange={(value) => setFormData({ ...formData, source: value })}
                                    >
                                        <SelectTrigger className="bg-white/5 dark:bg-slate-950/30 border-white/10 dark:border-slate-800/50 rounded-lg">
                                            <SelectValue placeholder="Seleccionar fuente" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-white/20 dark:border-slate-800">
                                            <SelectItem value="web">Web</SelectItem>
                                            <SelectItem value="facebook">Facebook</SelectItem>
                                            <SelectItem value="instagram">Instagram</SelectItem>
                                            <SelectItem value="referido">Referido</SelectItem>
                                            <SelectItem value="llamada">Llamada</SelectItem>
                                            <SelectItem value="otro">Otro</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>

                    <div className="p-4 border border-blue-500/20 rounded-xl bg-blue-500/5 dark:bg-blue-400/5 space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="stage" className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Etapa Actual *</Label>
                                <Select
                                    value={formData.stage_id}
                                    onValueChange={(value) => setFormData({ ...formData, stage_id: value })}
                                >
                                    <SelectTrigger className="bg-white/50 dark:bg-slate-950/50 border-blue-500/20 rounded-lg">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-white/20 dark:border-slate-800">
                                        {stages.map((stage) => (
                                            <SelectItem key={stage.id} value={stage.id}>
                                                {stage.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="priority" className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Prioridad</Label>
                                <Select
                                    value={formData.priority}
                                    onValueChange={(value: any) => setFormData({ ...formData, priority: value })}
                                >
                                    <SelectTrigger className="bg-white/50 dark:bg-slate-950/50 border-blue-500/20 rounded-lg">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-white/20 dark:border-slate-800">
                                        <SelectItem value="low">Baja</SelectItem>
                                        <SelectItem value="medium">Media</SelectItem>
                                        <SelectItem value="high">Alta</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="estimated_value" className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Valor Estimado</Label>
                            <Input
                                id="estimated_value"
                                type="number"
                                step="0.01"
                                value={formData.estimated_value}
                                onChange={(e) => setFormData({ ...formData, estimated_value: e.target.value })}
                                placeholder="0.00"
                                className="bg-white/50 dark:bg-slate-950/50 border-blue-500/20 rounded-lg"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="notes" className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Notas</Label>
                            <Textarea
                                id="notes"
                                value={formData.notes}
                                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                placeholder="Información adicional sobre el prospecto..."
                                rows={3}
                                className="bg-white/50 dark:bg-slate-950/50 border-blue-500/20 rounded-lg resize-none"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-white/10 dark:border-slate-800">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={() => setOpen(false)}
                            disabled={loading}
                            className="rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="submit"
                            disabled={loading}
                            className="rounded-xl px-8 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:scale-105 active:scale-95"
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Creando...
                                </span>
                            ) : 'Crear Lead'}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
