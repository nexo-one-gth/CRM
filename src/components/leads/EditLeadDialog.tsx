'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { updateLead } from '@/app/actions/lead-actions'
import { toast } from 'sonner'

type Lead = {
    id: string
    first_name: string
    last_name: string
    phone: string
    phone_alt: string | null
    email: string | null
    dni: string | null
    campaign: string | null
    source: string | null
    estimated_value: number | null
    priority: string
    stage_id: string
    notes: string | null
    address_city: string | null
    address_state: string | null
    address_street: string | null
    address_zip: string | null
}

type Props = {
    lead: Lead
    stages: { id: string; name: string }[]
    open: boolean
    onOpenChange: (open: boolean) => void
}

const EditLeadDialog = ({ lead, stages, open, onOpenChange }: Props) => {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formData, setFormData] = useState({
        first_name: lead.first_name,
        last_name: lead.last_name,
        phone: lead.phone,
        phone_alt: lead.phone_alt || '',
        email: lead.email || '',
        dni: lead.dni || '',
        campaign: lead.campaign || '',
        source: lead.source || '',
        address_city: lead.address_city || '',
        address_state: lead.address_state || '',
        address_street: lead.address_street || '',
        address_zip: lead.address_zip || '',
        notes: lead.notes || '',
        estimated_value: lead.estimated_value?.toString() || '',
        stage_id: lead.stage_id,
        priority: lead.priority,
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            const result = await updateLead(lead.id, {
                first_name: formData.first_name,
                last_name: formData.last_name,
                phone: formData.phone,
                phone_alt: formData.phone_alt || null,
                email: formData.email || null,
                dni: formData.dni || null,
                campaign: formData.campaign || null,
                source: formData.source || null,
                address_city: formData.address_city || null,
                address_state: formData.address_state || null,
                address_street: formData.address_street || null,
                address_zip: formData.address_zip || null,
                notes: formData.notes || null,
                estimated_value: formData.estimated_value ? parseFloat(formData.estimated_value) : null,
                stage_id: formData.stage_id,
                priority: formData.priority,
            })

            if (result.success) {
                toast.success('Lead actualizado correctamente')
                onOpenChange(false)
                // Recargar la página para mostrar los cambios
                window.location.reload()
            } else {
                toast.error(result.error || 'Error al actualizar el lead')
            }
        } catch (error) {
            toast.error('Error al actualizar el lead')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold">Editar Lead</DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <Accordion type="multiple" defaultValue={["personal", "origen"]} className="w-full">
                        {/* Datos Personales */}
                        <AccordionItem value="personal">
                            <AccordionTrigger className="text-lg font-semibold">
                                Datos Personales
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="grid grid-cols-2 gap-4 pt-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="first_name">Nombre *</Label>
                                        <Input
                                            id="first_name"
                                            value={formData.first_name}
                                            onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="last_name">Apellido *</Label>
                                        <Input
                                            id="last_name"
                                            value={formData.last_name}
                                            onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="dni">DNI</Label>
                                        <Input
                                            id="dni"
                                            value={formData.dni}
                                            onChange={(e) => setFormData({ ...formData, dni: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Teléfono *</Label>
                                        <Input
                                            id="phone"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone_alt">Teléfono Alternativo</Label>
                                        <Input
                                            id="phone_alt"
                                            value={formData.phone_alt}
                                            onChange={(e) => setFormData({ ...formData, phone_alt: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="address_state">Provincia</Label>
                                        <Input
                                            id="address_state"
                                            value={formData.address_state}
                                            onChange={(e) => setFormData({ ...formData, address_state: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="address_city">Localidad</Label>
                                        <Input
                                            id="address_city"
                                            value={formData.address_city}
                                            onChange={(e) => setFormData({ ...formData, address_city: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        {/* Datos de Origen */}
                        <AccordionItem value="origen">
                            <AccordionTrigger className="text-lg font-semibold">
                                Datos de Origen
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="grid grid-cols-2 gap-4 pt-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="campaign">Campaña</Label>
                                        <Input
                                            id="campaign"
                                            value={formData.campaign}
                                            onChange={(e) => setFormData({ ...formData, campaign: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="source">Referido</Label>
                                        <Input
                                            id="source"
                                            value={formData.source}
                                            onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        {/* Información Adicional */}
                        <AccordionItem value="adicional">
                            <AccordionTrigger className="text-lg font-semibold">
                                Información Adicional
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-4 pt-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="address_street">Dirección</Label>
                                            <Input
                                                id="address_street"
                                                value={formData.address_street}
                                                onChange={(e) => setFormData({ ...formData, address_street: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="address_zip">Código Postal</Label>
                                            <Input
                                                id="address_zip"
                                                value={formData.address_zip}
                                                onChange={(e) => setFormData({ ...formData, address_zip: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="estimated_value">Valor Estimado</Label>
                                            <Input
                                                id="estimated_value"
                                                type="number"
                                                value={formData.estimated_value}
                                                onChange={(e) => setFormData({ ...formData, estimated_value: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="priority">Prioridad</Label>
                                            <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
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
                                        <Label htmlFor="notes">Notas</Label>
                                        <Textarea
                                            id="notes"
                                            value={formData.notes}
                                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                            rows={3}
                                        />
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>

                    {/* Etapa Actual */}
                    <div className="space-y-2 pt-4">
                        <Label htmlFor="stage">Etapa Actual</Label>
                        <Select value={formData.stage_id} onValueChange={(value) => setFormData({ ...formData, stage_id: value })}>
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

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={isSubmitting}
                        >
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? 'Guardando...' : 'Guardar Cambios'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default EditLeadDialog
