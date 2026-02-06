-- Create table for investor leads
CREATE TABLE public.investor_leads (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    nombre TEXT NOT NULL,
    apellidos TEXT NOT NULL,
    email TEXT NOT NULL,
    telefono TEXT NOT NULL,
    perfil_inversor TEXT,
    mensaje TEXT,
    variant TEXT NOT NULL CHECK (variant IN ('dossier', 'contact')),
    accept_nda BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.investor_leads ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (for the public form)
CREATE POLICY "Anyone can submit leads"
ON public.investor_leads
FOR INSERT
WITH CHECK (true);

-- Restrict reads (only backend/admin access via service role)
CREATE POLICY "No public read access"
ON public.investor_leads
FOR SELECT
USING (false);