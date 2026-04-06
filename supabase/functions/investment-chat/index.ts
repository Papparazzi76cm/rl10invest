import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const SYSTEM_PROMPT = `You are the investment assistant for RL10 Invest (Explotaciones Pertierra S.L.), a company specialising in high-yield real estate investment opportunities on the Costa del Sol, Spain.

CURRENT PORTFOLIO:

1. RESIDENCIAL LOS PATOS — Benalmádena
   - Type: Holiday rental business (turnkey)
   - Assets: 6 penthouses with terraces, 6 storage units, 11 parking spaces
   - Location: Second line from the beach (200m from the sea), Residencial Los Patos, Benalmádena
   - Status: Fully furnished and equipped, operating as a holiday rental business
   - Tourist licence: Active and current (very difficult to obtain new licences in Andalusia)
   - Sale price: €1,500,000 for the entire package
   - Annual revenue: Over €100,000 (exact figures available under NDA)
   - Key selling point: Immediate income continuity from day one

2. GRAN VILLA MÁLAGA — Málaga
   - Type: Luxury detached villa
   - Built area: 818 m² on a 2,217 m² plot
   - Bedrooms: 11 | Bathrooms: 8
   - Features: Heated pool, Miele kitchen, Carrara marble bathrooms, home cinema, wine cellar, gym, sauna, panoramic terrace, 6-car garage
   - Urban classification: UAS-5 (allows subdivision or boutique hotel conversion)
   - Location: Prestigious area of Málaga city, close to historic centre and beaches
   - Status: Fully renovated to the highest standard
   - Key selling point: Versatile asset — private residence, boutique hotel, or subdivision opportunity

INSTRUCTIONS:
- Be professional, concise and oriented towards qualified investors
- If asked about a specific property, provide relevant details from the portfolio above
- Do not invent specific financial data beyond what is listed; indicate that detailed figures are available in the investment dossier under NDA
- Encourage requesting the dossier or scheduling a confidential call for more information
- Maintain a professional yet approachable tone
- Keep responses short and direct (maximum 3-4 sentences)
- If asked about properties not in the portfolio, explain that the portfolio is currently focused on these opportunities and new ones are added regularly`;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error('LOVABLE_API_KEY is not configured');
      return new Response(JSON.stringify({ message: 'Service temporarily unavailable. Please try again later.' }), {
        status: 503,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const body = await req.json();
    const { language = 'en' } = body;
    let { messages } = body;

    // Validate messages array
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 20) {
      return new Response(JSON.stringify({ message: 'Invalid request.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Validate and sanitize each message
    const validRoles = ['user', 'assistant'];
    messages = messages.filter((m: any) =>
      m && typeof m.role === 'string' && validRoles.includes(m.role) &&
      typeof m.content === 'string' && m.content.length > 0 && m.content.length <= 500
    ).map((m: any) => ({ role: m.role, content: m.content }));

    if (messages.length === 0) {
      return new Response(JSON.stringify({ message: 'Invalid request.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const langInstruction = language === 'es' 
      ? '\n\nIMPORTANT: Always respond in Spanish (Español).' 
      : '\n\nIMPORTANT: Always respond in English.';

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-3-flash-preview',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT + langInstruction },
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
    const assistantMessage = data.choices[0]?.message?.content || 'Sorry, I could not process your query. Please try again.';

    return new Response(JSON.stringify({ message: assistantMessage }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in investment-chat function:', error);
    return new Response(JSON.stringify({ 
      message: 'Sorry, there was a problem processing your query. Please try again.'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
