
-- The "Anyone can submit leads" policy with WITH CHECK (true) is intentional 
-- since unauthenticated visitors must be able to submit lead forms.
-- Add a constraint to validate required fields instead.
ALTER TABLE public.leads ADD CONSTRAINT leads_name_not_empty CHECK (length(trim(name)) > 0);
ALTER TABLE public.leads ADD CONSTRAINT leads_mobile_not_empty CHECK (length(trim(mobile)) > 0);
