import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

// Rate limiting: max 5 requests per IP per 10 minutes
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

// Clean up stale entries periodically
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of rateLimitMap) {
    if (now > entry.resetAt) rateLimitMap.delete(ip);
  }
}, 60_000);

function escapeHtml(text: string): string {
  if (!text) return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const clientIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
                     req.headers.get('cf-connecting-ip') || 'unknown';
    if (isRateLimited(clientIp)) {
      return new Response(JSON.stringify({ error: 'Too many requests' }), {
        status: 429,
        headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Retry-After': '600' },
      });
    }

    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
    if (!RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY is not configured');
    }

    const body = await req.json();
    const { nombre, apellidos, email, telefono, perfil_inversor, mensaje, variant } = body;

    if (typeof nombre !== 'string' || typeof apellidos !== 'string' || typeof email !== 'string' || typeof telefono !== 'string') {
      return new Response(JSON.stringify({ error: 'Missing or invalid required fields' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (nombre.length > 100 || apellidos.length > 100 || email.length > 254 || telefono.length > 30) {
      return new Response(JSON.stringify({ error: 'Field length exceeded' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (mensaje && typeof mensaje === 'string' && mensaje.length > 2000) {
      return new Response(JSON.stringify({ error: 'Message too long' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (!EMAIL_REGEX.test(email)) {
      return new Response(JSON.stringify({ error: 'Invalid email format' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const isOwnerAsset = variant === 'owner_asset';
    const tipoSolicitud = isOwnerAsset
      ? 'Propietario / activo vacacional en bloque'
      : variant === 'dossier'
        ? 'Solicitud de Dossier'
        : 'Solicitud de Contacto';
    const profileLabel = isOwnerAsset ? 'Activo y objetivo' : 'Perfil inversor';

    const safeName = escapeHtml(nombre);
    const safeApellidos = escapeHtml(apellidos);
    const safeEmail = escapeHtml(email);
    const safeTelefono = escapeHtml(telefono);
    const safePerfil = escapeHtml(perfil_inversor || 'No especificado');
    const safeMensaje = escapeHtml(mensaje || '');

    const htmlContent = `
      <h2>Nuevo lead recibido: ${escapeHtml(tipoSolicitud)}</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 8px; font-weight: bold; color: #555;">Nombre</td>
          <td style="padding: 8px;">${safeName} ${safeApellidos}</td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 8px; font-weight: bold; color: #555;">Email</td>
          <td style="padding: 8px;"><a href="mailto:${encodeURIComponent(email)}">${safeEmail}</a></td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 8px; font-weight: bold; color: #555;">Teléfono</td>
          <td style="padding: 8px;">${safeTelefono}</td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 8px; font-weight: bold; color: #555;">${escapeHtml(profileLabel)}</td>
          <td style="padding: 8px;">${safePerfil}</td>
        </tr>
        ${safeMensaje ? `
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 8px; font-weight: bold; color: #555;">Mensaje</td>
          <td style="padding: 8px;">${safeMensaje}</td>
        </tr>` : ''}
        <tr>
          <td style="padding: 8px; font-weight: bold; color: #555;">Tipo</td>
          <td style="padding: 8px;">${escapeHtml(tipoSolicitud)}</td>
        </tr>
      </table>
    `;

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'RL10 Invest <noreply@rl10invest.com>',
        to: ['info@rl10invest.com'],
        subject: `[RL10 Invest] ${escapeHtml(tipoSolicitud)} - ${safeName} ${safeApellidos}`,
        html: htmlContent,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error('Resend API error:', data);
      return new Response(JSON.stringify({ error: 'Failed to send notification' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error sending notification:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
