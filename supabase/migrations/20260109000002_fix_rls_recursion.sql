-- Function to check if a user is admin or supervisor without recursion
CREATE OR REPLACE FUNCTION public.is_admin_or_supervisor()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role IN ('admin', 'supervisor')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop the old recursive policy
DROP POLICY IF EXISTS "Admins and supervisors can view all profiles" ON public.profiles;

-- Create the new non-recursive policy
CREATE POLICY "Admins and supervisors can view all profiles"
  ON public.profiles FOR SELECT
  USING (
    public.is_admin_or_supervisor()
  );
