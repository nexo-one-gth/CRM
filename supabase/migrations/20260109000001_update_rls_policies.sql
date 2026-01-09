-- Drop old policies that depend on the 'manager' role
DROP POLICY IF EXISTS "Admins and managers can view all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Users can view their assigned leads" ON public.leads;
DROP POLICY IF EXISTS "Users can update their assigned leads" ON public.leads;
DROP POLICY IF EXISTS "Users can delete their assigned leads" ON public.leads;
DROP POLICY IF EXISTS "Users can view their assigned clients" ON public.clients;
DROP POLICY IF EXISTS "Users can update their assigned clients" ON public.clients;
DROP POLICY IF EXISTS "Users can view activities for their leads/clients" ON public.activities;
DROP POLICY IF EXISTS "Users can view notes for their leads/clients" ON public.notes;

-- Create new policies with 'supervisor' role
CREATE POLICY "Admins and supervisors can view all profiles"
  ON public.profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'supervisor')
    )
  );

CREATE POLICY "Users can view their assigned leads"
  ON public.leads FOR SELECT
  USING (
    assigned_to = auth.uid() OR
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'supervisor')
    )
  );

CREATE POLICY "Users can update their assigned leads"
  ON public.leads FOR UPDATE
  USING (
    assigned_to = auth.uid() OR
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'supervisor')
    )
  );

CREATE POLICY "Users can delete their assigned leads"
  ON public.leads FOR DELETE
  USING (
    assigned_to = auth.uid() OR
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'supervisor')
    )
  );

CREATE POLICY "Users can view their assigned clients"
  ON public.clients FOR SELECT
  USING (
    assigned_to = auth.uid() OR
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'supervisor')
    )
  );

CREATE POLICY "Users can update their assigned clients"
  ON public.clients FOR UPDATE
  USING (
    assigned_to = auth.uid() OR
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'supervisor')
    )
  );

CREATE POLICY "Users can view activities for their leads/clients"
  ON public.activities FOR SELECT
  USING (
    user_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM public.leads
      WHERE public.leads.id = public.activities.lead_id AND public.leads.assigned_to = auth.uid()
    ) OR
    EXISTS (
      SELECT 1 FROM public.clients
      WHERE public.clients.id = public.activities.client_id AND public.clients.assigned_to = auth.uid()
    ) OR
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'supervisor')
    )
  );

CREATE POLICY "Users can view notes for their leads/clients"
  ON public.notes FOR SELECT
  USING (
    user_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM public.leads
      WHERE public.leads.id = public.notes.lead_id AND public.leads.assigned_to = auth.uid()
    ) OR
    EXISTS (
      SELECT 1 FROM public.clients
      WHERE public.clients.id = public.notes.client_id AND public.clients.assigned_to = auth.uid()
    ) OR
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'supervisor')
    )
  );
