import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const SYSTEM_PROMPT = `You are an investment assistant specialising in a high-yield holiday rental property project in Benalmádena, Costa del Sol, Spain.

PROJECT INFORMATION:
- Location: Residencial Los Patos, Benalmádena, second line from the beach (200m from the sea)
- Assets included: 6 penthouses with terraces, 6 storage units and 11 parking spaces
- Status: Fully furnished and equipped, operating as a holiday rental business
- Tourist licence: Active and current (very difficult to obtain new licences in Andalusia)
- Annual revenue: Over €100,000 (exact figures available under NDA)
- Area: Established residential neighbourhood, all amenities, excellent connectivity with Málaga Airport

INSTRUCTIONS:
- Always respond in English
- Be professional, concise and oriented towards qualified investors
- Highlight the value of the active tourist licence as a scarce asset
- Do not invent specific financial data; indicate that it is available in the dossier under NDA
- If asked for the exact price, indicate that it is in the investment dossier
- Encourage requesting the dossier or scheduling a confidential call for more information
- Maintain a professional yet approachable tone
- Keep responses short and direct (maximum 3-4 sentences)`;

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
      error: error.message,
      message: 'Sorry, there was a problem processing your query. Please try again.'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
