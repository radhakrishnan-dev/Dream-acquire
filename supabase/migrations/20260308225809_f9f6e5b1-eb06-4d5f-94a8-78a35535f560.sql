
-- Drop all restrictive policies on user_roles and recreate as permissive
DROP POLICY IF EXISTS "Super admins can manage roles" ON public.user_roles;
DROP POLICY IF EXISTS "Users can view own roles" ON public.user_roles;

CREATE POLICY "Super admins can manage roles"
ON public.user_roles
FOR ALL
TO authenticated
USING (has_role(auth.uid(), 'super_admin'::app_role));

CREATE POLICY "Users can view own roles"
ON public.user_roles
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Fix profiles policies too
DROP POLICY IF EXISTS "Admins can manage profiles" ON public.profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;

CREATE POLICY "Admins can manage profiles"
ON public.profiles
FOR ALL
TO authenticated
USING (is_admin(auth.uid()));

CREATE POLICY "Users can view own profile"
ON public.profiles
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can update own profile"
ON public.profiles
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);

-- Fix properties policies
DROP POLICY IF EXISTS "Admins full access to properties" ON public.properties;
DROP POLICY IF EXISTS "Anyone can view approved properties" ON public.properties;
DROP POLICY IF EXISTS "Staff can insert properties" ON public.properties;
DROP POLICY IF EXISTS "Staff can update properties" ON public.properties;
DROP POLICY IF EXISTS "Staff can view all properties" ON public.properties;

CREATE POLICY "Admins full access to properties"
ON public.properties FOR ALL TO authenticated
USING (is_admin(auth.uid()));

CREATE POLICY "Anyone can view approved properties"
ON public.properties FOR SELECT TO anon, authenticated
USING (is_approved = true);

CREATE POLICY "Staff can insert properties"
ON public.properties FOR INSERT TO authenticated
WITH CHECK (has_role(auth.uid(), 'staff'::app_role));

CREATE POLICY "Staff can update properties"
ON public.properties FOR UPDATE TO authenticated
USING (has_role(auth.uid(), 'staff'::app_role));

CREATE POLICY "Staff can view all properties"
ON public.properties FOR SELECT TO authenticated
USING (has_role(auth.uid(), 'staff'::app_role));

-- Fix leads policies
DROP POLICY IF EXISTS "Admins can manage leads" ON public.leads;
DROP POLICY IF EXISTS "Anyone can submit leads" ON public.leads;
DROP POLICY IF EXISTS "Staff can view leads" ON public.leads;

CREATE POLICY "Admins can manage leads"
ON public.leads FOR ALL TO authenticated
USING (is_admin(auth.uid()));

CREATE POLICY "Anyone can submit leads"
ON public.leads FOR INSERT TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Staff can view leads"
ON public.leads FOR SELECT TO authenticated
USING (has_role(auth.uid(), 'staff'::app_role));

-- Fix login_activity policies
DROP POLICY IF EXISTS "Admins can view login activity" ON public.login_activity;
DROP POLICY IF EXISTS "Anon can insert login activity" ON public.login_activity;
DROP POLICY IF EXISTS "Authenticated users can insert login activity" ON public.login_activity;

CREATE POLICY "Admins can view login activity"
ON public.login_activity FOR SELECT TO authenticated
USING (is_admin(auth.uid()));

CREATE POLICY "Anyone can insert login activity"
ON public.login_activity FOR INSERT TO anon, authenticated
WITH CHECK (true);

-- Fix site_settings policies
DROP POLICY IF EXISTS "Admins can manage site settings" ON public.site_settings;
DROP POLICY IF EXISTS "Anyone can view site settings" ON public.site_settings;

CREATE POLICY "Admins can manage site settings"
ON public.site_settings FOR ALL TO authenticated
USING (is_admin(auth.uid()));

CREATE POLICY "Anyone can view site settings"
ON public.site_settings FOR SELECT TO anon, authenticated
USING (true);
