-- Function to atomically increment message count in automation_status JSONB column
CREATE OR REPLACE FUNCTION increment_automation_message_count(lead_id UUID)
RETURNS VOID AS $$
DECLARE
  current_count INTEGER;
  new_status TEXT;
BEGIN
  -- Get current message count
  SELECT (automation_status->>'message_count')::INTEGER
  INTO current_count
  FROM leads
  WHERE id = lead_id;

  -- Determine new status based on message count
  IF current_count >= 3 THEN
    -- After 4th message, mark as completed
    new_status := 'completed';
  ELSE
    new_status := 'active';
  END IF;

  -- Update automation_status with incremented count and timestamp
  UPDATE leads
  SET automation_status = jsonb_set(
    jsonb_set(
      jsonb_set(
        automation_status,
        '{message_count}',
        to_jsonb((current_count + 1))
      ),
      '{last_message_at}',
      to_jsonb(now())
    ),
    '{status}',
    to_jsonb(new_status)
  ),
  updated_at = now()
  WHERE id = lead_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON FUNCTION increment_automation_message_count IS 'Increments the automation message count and updates status for a lead';

-- Function to mark automation as expired if SLA is breached
CREATE OR REPLACE FUNCTION mark_automation_expired(lead_id UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE leads
  SET automation_status = jsonb_set(
    automation_status,
    '{status}',
    to_jsonb('expired'::text)
  ),
  updated_at = now()
  WHERE id = lead_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON FUNCTION mark_automation_expired IS 'Marks a lead automation as expired when SLA is breached';

-- Function to initialize automation for a new lead in Contactado stage
CREATE OR REPLACE FUNCTION initialize_contactado_automation()
RETURNS TRIGGER AS $$
DECLARE
  contactado_stage_id UUID;
BEGIN
  -- Get the stage_id for "Contactado"
  SELECT id INTO contactado_stage_id
  FROM pipeline_stages
  WHERE name = 'Contactado'
  LIMIT 1;

  -- If the lead is being created or moved to Contactado stage and automation_status is pending
  IF NEW.stage_id = contactado_stage_id AND 
     (NEW.automation_status->>'status' IS NULL OR NEW.automation_status->>'status' = 'pending') THEN
    
    NEW.automation_status = jsonb_build_object(
      'status', 'pending',
      'message_count', 0,
      'last_message_at', NULL,
      'workflow_id', NULL,
      'sla_expires_at', NULL
    );
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to auto-initialize automation status
DROP TRIGGER IF EXISTS trigger_initialize_contactado_automation ON leads;
CREATE TRIGGER trigger_initialize_contactado_automation
  BEFORE INSERT OR UPDATE OF stage_id ON leads
  FOR EACH ROW
  EXECUTE FUNCTION initialize_contactado_automation();

COMMENT ON FUNCTION initialize_contactado_automation IS 'Automatically initializes automation_status when a lead enters Contactado stage';
