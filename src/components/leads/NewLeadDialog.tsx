'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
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

type Stage = {
    id: string
    name: string
}

type Props = {
    stages: Stage[]
}

export default function NewLeadDialog({ stages }: Props) {
    const router = useRouter()
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [expandedSections, setExpandedSections] = useState({
        personal: true,
        contact: true, // Abierto por defecto para mostrar el teléfono requerido
        address: false,
        origin: false,
    })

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

    const toggleSection = (section: keyof typeof expandedSections) => {
        setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            // Validar que stage_id no esté vacío
            if (!formData.stage_id) {
                alert('Por favor selecciona una etapa del pipeline')
                setLoading(false)
                return
            }

            const supabase = createClient()
            const { data: { user } } = await supabase.auth.getUser()

            const { error } = await supabase.from('leads').insert({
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
                assigned_to: user?.id,
            })

            if (error) {
                console.error('Supabase error:', error)
                throw new Error(error.message || 'Error desconocido')
            }

            // Reset form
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
            router.refresh()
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
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Nuevo Lead
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-2xl">Nuevo Lead</DialogTitle>
                    <DialogDescription>
                        Completa la información del prospecto
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Datos Personales */}
                    <div className="border rounded-lg">
                        <button
                            type="button"
                            onClick={() => toggleSection('personal')}
                            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                            <h3 className="font-semibold text-slate-900 dark:text-white">Datos Personales</h3>
                            {expandedSections.personal ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </button>
                        {expandedSections.personal && (
                            <div className="p-4 pt-0 space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="first_name">Nombre *</Label>
                                        <Input
                                            id="first_name"
                                            value={formData.first_name}
                                            onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                                            required
                                            placeholder="Juan"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="last_name">Apellido *</Label>
                                        <Input
                                            id="last_name"
                                            value={formData.last_name}
                                            onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                                            required
                                            placeholder="Pérez"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="dni">DNI</Label>
                                    <Input
                                        id="dni"
                                        value={formData.dni}
                                        onChange={(e) => setFormData({ ...formData, dni: e.target.value })}
                                        placeholder="22000679"
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Datos de Contacto */}
                    <div className="border rounded-lg">
                        <button
                            type="button"
                            onClick={() => toggleSection('contact')}
                            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                            <h3 className="font-semibold text-slate-900 dark:text-white">Datos de Contacto</h3>
                            {expandedSections.contact ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </button>
                        {expandedSections.contact && (
                            <div className="p-4 pt-0 space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Teléfono *</Label>
                                    <Input
                                        id="phone"
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        required
                                        placeholder="+54-11-65841464"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone_alt">Teléfono Alternativo</Label>
                                    <Input
                                        id="phone_alt"
                                        type="tel"
                                        value={formData.phone_alt}
                                        onChange={(e) => setFormData({ ...formData, phone_alt: e.target.value })}
                                        placeholder="+54-11-12345678"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="ejemplo@email.com"
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Dirección */}
                    <div className="border rounded-lg">
                        <button
                            type="button"
                            onClick={() => toggleSection('address')}
                            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                            <h3 className="font-semibold text-slate-900 dark:text-white">Dirección</h3>
                            {expandedSections.address ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </button>
                        {expandedSections.address && (
                            <div className="p-4 pt-0 space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="address_street">Calle</Label>
                                    <Input
                                        id="address_street"
                                        value={formData.address_street}
                                        onChange={(e) => setFormData({ ...formData, address_street: e.target.value })}
                                        placeholder="Av. Corrientes 1234"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="address_city">Ciudad</Label>
                                        <Input
                                            id="address_city"
                                            value={formData.address_city}
                                            onChange={(e) => setFormData({ ...formData, address_city: e.target.value })}
                                            placeholder="Buenos Aires"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="address_state">Provincia</Label>
                                        <Input
                                            id="address_state"
                                            value={formData.address_state}
                                            onChange={(e) => setFormData({ ...formData, address_state: e.target.value })}
                                            placeholder="CABA"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="address_zip">Código Postal</Label>
                                    <Input
                                        id="address_zip"
                                        value={formData.address_zip}
                                        onChange={(e) => setFormData({ ...formData, address_zip: e.target.value })}
                                        placeholder="C1043"
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Datos de Origen */}
                    <div className="border rounded-lg">
                        <button
                            type="button"
                            onClick={() => toggleSection('origin')}
                            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                            <h3 className="font-semibold text-slate-900 dark:text-white">Datos de Origen</h3>
                            {expandedSections.origin ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </button>
                        {expandedSections.origin && (
                            <div className="p-4 pt-0 space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="campaign">Campaña</Label>
                                    <Input
                                        id="campaign"
                                        value={formData.campaign}
                                        onChange={(e) => setFormData({ ...formData, campaign: e.target.value })}
                                        placeholder="Campaña Verano 2024"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="source">Fuente</Label>
                                    <Select
                                        value={formData.source}
                                        onValueChange={(value) => setFormData({ ...formData, source: value })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Seleccionar fuente" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="web">Web</SelectItem>
                                            <SelectItem value="facebook">Facebook</SelectItem>
                                            <SelectItem value="instagram">Instagram</SelectItem>
                                            <SelectItem value="referido">Referido</SelectItem>
                                            <SelectItem value="llamada">Llamada</SelectItem>
                                            <SelectItem value="otro">Otro</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Información Adicional */}
                    <div className="space-y-4 p-4 border rounded-lg bg-slate-50 dark:bg-slate-900">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="stage">Etapa Actual *</Label>
                                <Select
                                    value={formData.stage_id}
                                    onValueChange={(value) => setFormData({ ...formData, stage_id: value })}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {stages.map((stage) => (
                                            <SelectItem key={stage.id} value={stage.id}>
                                                {stage.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="priority">Prioridad</Label>
                                <Select
                                    value={formData.priority}
                                    onValueChange={(value: any) => setFormData({ ...formData, priority: value })}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="low">Baja</SelectItem>
                                        <SelectItem value="medium">Media</SelectItem>
                                        <SelectItem value="high">Alta</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="estimated_value">Valor Estimado</Label>
                            <Input
                                id="estimated_value"
                                type="number"
                                step="0.01"
                                value={formData.estimated_value}
                                onChange={(e) => setFormData({ ...formData, estimated_value: e.target.value })}
                                placeholder="0.00"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="notes">Notas</Label>
                            <Textarea
                                id="notes"
                                value={formData.notes}
                                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                placeholder="Información adicional sobre el prospecto..."
                                rows={3}
                            />
                        </div>
                    </div>

                    {/* Botones */}
                    <div className="flex justify-end gap-3 pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setOpen(false)}
                            disabled={loading}
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="submit"
                            disabled={loading}
                            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        >
                            {loading ? 'Creando...' : 'Crear Lead'}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
