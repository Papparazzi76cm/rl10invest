-- Drop overly permissive INSERT policy
DROP POLICY IF EXISTS "Anyone can submit leads" ON public.investor_leads;

-- Create tighter INSERT policy: still public but validates required fields are not empty
CREATE POLICY "Public can submit leads with valid data"
ON public.investor_leads
FOR INSERT
TO public
WITH CHECK (
  nombre IS NOT NULL AND length(nombre) > 0 AND length(nombre) <= 100
  AND apellidos IS NOT NULL AND length(apellidos) > 0 AND length(apellidos) <= 100
  AND email IS NOT NULL AND length(email) > 0 AND length(email) <= 255
  AND telefono IS NOT NULL AND length(telefono) > 0 AND length(telefono) <= 30
  AND variant IS NOT NULL AND variant IN ('contact', 'dossier')
  AND (mensaje IS NULL OR length(mensaje) <= 1000)
  AND (perfil_inversor IS NULL OR length(perfil_inversor) <= 200)
);