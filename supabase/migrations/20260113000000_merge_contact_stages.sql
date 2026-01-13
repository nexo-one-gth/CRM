-- Rename 'Primer Contacto' to 'Contactado'
UPDATE pipeline_stages 
SET name = 'Contactado' 
WHERE name = 'Primer Contacto';

-- Get IDs for 'Contactado' and 'Segundo Contacto' to update leads
DO $$
DECLARE
    contactado_id UUID;
    segundo_contacto_id UUID;
BEGIN
    SELECT id INTO contactado_id FROM pipeline_stages WHERE name = 'Contactado';
    SELECT id INTO segundo_contacto_id FROM pipeline_stages WHERE name = 'Segundo Contacto';

    -- Update leads currently in 'Segundo Contacto' to 'Contactado'
    IF segundo_contacto_id IS NOT NULL AND contactado_id IS NOT NULL THEN
        UPDATE leads 
        SET stage_id = contactado_id 
        WHERE stage_id = segundo_contacto_id;
        
        -- Delete 'Segundo Contacto' stage
        DELETE FROM pipeline_stages WHERE id = segundo_contacto_id;
    END IF;
END $$;

-- Reorder stages to fill the gap
-- Current order: Contactado (1), [Deleted was 2], Cotización (3)...
-- We want: Contactado (1), Cotización (2), Seguimiento (3)...
UPDATE pipeline_stages SET "order" = "order" - 1 WHERE "order" > 2;
