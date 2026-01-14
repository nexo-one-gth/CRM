import { z } from 'zod'

/**
 * Schema for automation status stored in JSONB column
 * Represents the current state of N8N workflow automation for a lead
 */
export const AutomationStatusSchema = z.object({
    status: z.enum(['pending', 'active', 'completed', 'expired', 'failed']),
    message_count: z.number().int().min(0).max(4),
    last_message_at: z.string().datetime().nullable(),
    workflow_id: z.string().nullable(),
    sla_expires_at: z.string().datetime().nullable(),
})

export type AutomationStatus = z.infer<typeof AutomationStatusSchema>

/**
 * Schema for updating automation status via Server Action
 */
export const UpdateAutomationStatusSchema = z.object({
    leadId: z.string().uuid('ID de lead inválido'),
    status: z.enum(['pending', 'active', 'completed', 'expired', 'failed']),
    message_count: z.number().int().min(0).max(4).optional(),
    workflow_id: z.string().optional(),
})

export type UpdateAutomationStatusInput = z.infer<typeof UpdateAutomationStatusSchema>

/**
 * Schema for N8N webhook callback payload
 * Validates incoming data from N8N workflow executions
 */
export const N8NWebhookPayloadSchema = z.object({
    leadId: z.string().uuid('ID de lead inválido'),
    executionId: z.string().min(1, 'Execution ID es requerido'),
    workflowId: z.string().min(1, 'Workflow ID es requerido'),
    messageNumber: z.number().int().min(1).max(4, 'Número de mensaje debe estar entre 1 y 4'),
    status: z.enum(['sent', 'failed']),
    error: z.string().optional(),
    timestamp: z.string().datetime().optional(),
})

export type N8NWebhookPayload = z.infer<typeof N8NWebhookPayloadSchema>

/**
 * Schema for triggering N8N workflow
 */
export const TriggerWorkflowSchema = z.object({
    leadId: z.string().uuid('ID de lead inválido'),
})

export type TriggerWorkflowInput = z.infer<typeof TriggerWorkflowSchema>
