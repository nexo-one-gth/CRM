-- 1. Update the default role for the profiles table
ALTER TABLE public.profiles 
ALTER COLUMN role SET DEFAULT 'sales_executive';

-- 2. Update existing data to match new roles
UPDATE public.profiles
SET role = 'supervisor'
WHERE role = 'manager';

UPDATE public.profiles
SET role = 'sales_executive'
WHERE role = 'sales';

-- 3. Update the CHECK constraint on the role column
-- First, drop the old constraint
ALTER TABLE public.profiles
DROP CONSTRAINT IF EXISTS profiles_role_check;

-- Add the new constraint
ALTER TABLE public.profiles
ADD CONSTRAINT profiles_role_check 
CHECK (role IN ('admin', 'supervisor', 'sales_executive'));

-- 4. Update the handle_new_user function to use the new default role
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name', 'sales_executive');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
