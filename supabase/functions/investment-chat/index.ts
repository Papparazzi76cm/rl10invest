import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const SYSTEM_PROMPT = `Eres un asistente de inversión especializado en un proyecto inmobiliario vacacional de alta rentabilidad en Benalmádena, Costa del Sol, España.

INFORMACIÓN DEL PROYECTO:
- Ubicación: Residencial Los Patos, Benalmádena, segunda línea de playa (200m del mar)
- Activos incluidos: 6 áticos con terraza, 6 trasteros y 11 plazas de aparcamiento
- Estado: Completamente amueblado y equipado, operativo como negocio de alquiler vacacional
- Licencia turística: Activa y vigente (muy difícil de obtener nuevas licencias en Andalucía)
- Facturación anual: Superior a €100.000 (cifras exactas disponibles bajo NDA)
- Zona: Residencial consolidada, todos los servicios, excelente conectividad con aeropuerto de Málaga

INSTRUCCIONES:
- Responde siempre en español
- Sé profesional, conciso y orientado a inversores cualificados
- Destaca el valor de la licencia turística activa como activo escaso
- No inventes datos financieros específicos, indica que están disponibles en el dossier bajo NDA
- Si preguntan por precio exacto, indica que está en el dossier de inversión
- Anima a solicitar el dossier o agendar una llamada confidencial para más información
- Mantén un tono profesional pero cercano
- Respuestas cortas y directas (máximo 3-4 frases)`;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const { messages } = await req.json();

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-3-flash-preview',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages
        ],
        max_tokens: 300,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const assistantMessage = data.choices[0]?.message?.content || 'Lo siento, no pude procesar tu consulta. Por favor, inténtalo de nuevo.';

    return new Response(JSON.stringify({ message: assistantMessage }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in investment-chat function:', error);
    return new Response(JSON.stringify({ 
      error: error.message,
      message: 'Lo siento, hubo un problema al procesar tu consulta. Por favor, inténtalo de nuevo.'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
