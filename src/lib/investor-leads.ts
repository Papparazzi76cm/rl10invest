// Dedicated EU Supabase project for RL10 Invest inquiries.
// Only the public publishable key is shipped; RLS grants INSERT only.
const LEADS_URL = "https://stxrtflzoytebcawgwzw.supabase.co/rest/v1/investor_leads";
const LEADS_PUBLISHABLE_KEY = "sb_publishable_KbF7x7fLMBMcKjNMGp29YA_lkUyYIys";
const paths = ["/", "/lospatos", "/lospatos/inversion", "/villa-malaga", "/villa-malaga/inversion"];

export interface LeadInput {
  nombre: string;
  apellidos: string;
  email: string;
  telefono: string;
  perfil_inversor?: string | null;
  mensaje?: string | null;
  variant: string;
  accept_nda: boolean;
  accept_privacy: boolean;
}

export async function saveInvestorLead(lead: LeadInput): Promise<void> {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const origen = paths.includes(path) ? path : "/";
  const data = {
    ...lead,
    nombre: lead.nombre.trim(),
    apellidos: lead.apellidos.trim(),
    email: lead.email.trim(),
    telefono: lead.telefono.trim(),
    origen,
  };
  if (!data.accept_privacy) throw new Error("Missing privacy acceptance");
  if (!["contact", "dossier", "owner_asset"].includes(data.variant)) throw new Error("Invalid inquiry type");
  const response = await fetch(LEADS_URL, {
    method: "POST",
    headers: {
      apikey: LEADS_PUBLISHABLE_KEY,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error(`Inquiry not saved (${response.status})`);
}
