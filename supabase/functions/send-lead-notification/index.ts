import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
    if (!RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY is not configured');
    }

    const { nombre, apellidos, email, telefono, perfil_inversor, mensaje, variant } = await req.json();

    const tipoSolicitud = variant === 'dossier' ? 'Solicitud de Dossier' : 'Solicitud de Contacto';

    const htmlContent = `
      <h2>Nuevo lead recibido: ${tipoSolicitud}</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 8px; font-weight: bold; color: #555;">Nombre</td>
          <td style="padding: 8px;">${nombre} ${apellidos}</td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 8px; font-weight: bold; color: #555;">Email</td>
          <td style="padding: 8px;"><a href="mailto:${email}">${email}</a></td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 8px; font-weight: bold; color: #555;">Teléfono</td>
          <td style="padding: 8px;"><a href="tel:${telefono}">${telefono}</a></td>
        </tr>
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 8px; font-weight: bold; color: #555;">Perfil inversor</td>
          <td style="padding: 8px;">${perfil_inversor || 'No especificado'}</td>
        </tr>
        ${mensaje ? `
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 8px; font-weight: bold; color: #555;">Mensaje</td>
          <td style="padding: 8px;">${mensaje}</td>
        </tr>` : ''}
        <tr>
          <td style="padding: 8px; font-weight: bold; color: #555;">Tipo</td>
          <td style="padding: 8px;">${tipoSolicitud}</td>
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
        subject: `[RL10 Invest] ${tipoSolicitud} - ${nombre} ${apellidos}`,
        html: htmlContent,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error('Resend API error:', data);
      throw new Error(`Resend error: ${JSON.stringify(data)}`);
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error sending notification:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
