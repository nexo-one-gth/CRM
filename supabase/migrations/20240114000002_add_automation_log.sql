-- Create automation_log table for tracking N8N workflow executions
CREATE TABLE IF NOT EXISTS automation_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  workflow_id TEXT NOT NULL,
  execution_id TEXT,
  message_number INTEGER NOT NULL CHECK (message_number BETWEEN 1 AND 4),
  status TEXT NOT NULL CHECK (status IN ('pending', 'sent', 'failed')),
  sent_at TIMESTAMPTZ,
  error_message TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX idx_automation_log_lead_id ON automation_log(lead_id);
CREATE INDEX idx_automation_log_status ON automation_log(status);
CREATE INDEX idx_automation_log_created_at ON automation_log(created_at DESC);

-- Enable Row Level Security
ALTER TABLE automation_log ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Users can view automation logs for their assigned leads or admin/supervisor can view all
CREATE POLICY "Users can view automation logs for their assigned leads"
  ON automation_log FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM leads
      WHERE leads.id = automation_log.lead_id
      AND leads.assigned_to = auth.uid()
    )
    OR EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'supervisor')
    )
  );

-- RLS Policy: Only system can insert automation logs (via service role)
CREATE POLICY "System can insert automation logs"
  ON automation_log FOR INSERT
  WITH CHECK (true);

COMMENT ON TABLE automation_log IS 'Tracks all N8N workflow executions and message deliveries for leads';
COMMENT ON COLUMN automation_log.message_number IS 'Message sequence number (1-4) in the Contactado stage automation';
COMMENT ON COLUMN automation_log.status IS 'Status of the message: pending, sent, or failed';
