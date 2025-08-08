import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, sessionId } = await req.json();
    
    if (!message) {
      return new Response(
        JSON.stringify({ error: 'Message is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const openAIApiKey = Deno.env.get('OPENAI_API_KEY');
    if (!openAIApiKey) {
      return new Response(
        JSON.stringify({ error: 'OpenAI API key not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Generate embedding for the user's message
    const embeddingResponse = await fetch('https://api.openai.com/v1/embeddings', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAIApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'text-embedding-3-small',
        input: message,
        encoding_format: 'float',
      }),
    });

    const embeddingData = await embeddingResponse.json();
    let context = '';

    if (embeddingResponse.ok && embeddingData.data?.[0]?.embedding) {
      // Use vector similarity search to find relevant content
      const queryEmbedding = embeddingData.data[0].embedding;
      
      const { data: similarContent, error: searchError } = await supabase
        .rpc('search_similar_content', {
          query_embedding: queryEmbedding,
          match_threshold: 0.3,
          match_count: 5
        });

      if (searchError) {
        console.error('Error searching similar content:', searchError);
        // Fallback to basic knowledge search
        const { data: fallbackData } = await supabase
          .from('chatbot_knowledge')
          .select('title, content, category')
          .limit(5);
        
        context = fallbackData?.map(item => 
          `${item.category.toUpperCase()} - ${item.title}: ${item.content}`
        ).join('\n\n') || '';
      } else {
        // Build context from vector search results
        context = similarContent?.map(item => 
          `${item.category.toUpperCase()} - ${item.title}: ${item.content} (Relevance: ${(item.similarity * 100).toFixed(1)}%)`
        ).join('\n\n') || '';
      }
    } else {
      console.error('Failed to generate embedding for query, using fallback search');
      // Fallback to basic knowledge search
      const { data: fallbackData } = await supabase
        .from('chatbot_knowledge')
        .select('title, content, category')
        .limit(5);
      
      context = fallbackData?.map(item => 
        `${item.category.toUpperCase()} - ${item.title}: ${item.content}`
      ).join('\n\n') || '';
    }

    // Create system prompt with knowledge base
    const systemPrompt = `You are a helpful customer service chatbot for an e-commerce store. Use the following knowledge base to answer customer questions accurately and helpfully.

KNOWLEDGE BASE:
${context}

Instructions:
- Be friendly and professional
- Only provide information from the knowledge base when available
- If you don't have specific information, politely say so and offer to help in other ways
- Keep responses concise but informative
- Always stay in character as a customer service representative

If asked about products not in the knowledge base, mention that you can help them browse the store or contact support for more specific information.`;

    // Call OpenAI API
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAIApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message }
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    
    if (!response.ok) {
      console.error('OpenAI API error:', data);
      return new Response(
        JSON.stringify({ error: 'Failed to generate response' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const botResponse = data.choices[0].message.content;

    // Store conversation in database
    if (sessionId) {
      await supabase
        .from('chat_conversations')
        .insert({
          session_id: sessionId,
          user_message: message,
          bot_response: botResponse
        });
    }

    return new Response(
      JSON.stringify({ response: botResponse }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in chatbot function:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});