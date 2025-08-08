-- Create table for chatbot knowledge base
CREATE TABLE public.chatbot_knowledge (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL, -- 'faq', 'product', 'policy', 'about'
  tags TEXT[],
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.chatbot_knowledge ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access (chatbot needs to read this data)
CREATE POLICY "Public can read chatbot knowledge" 
ON public.chatbot_knowledge 
FOR SELECT 
USING (true);

-- Create table for chat conversations
CREATE TABLE public.chat_conversations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL,
  user_message TEXT NOT NULL,
  bot_response TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS for conversations
ALTER TABLE public.chat_conversations ENABLE ROW LEVEL SECURITY;

-- Public can insert new conversations
CREATE POLICY "Public can insert conversations" 
ON public.chat_conversations 
FOR INSERT 
WITH CHECK (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
NEW.updated_at = now();
RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_chatbot_knowledge_updated_at
BEFORE UPDATE ON public.chatbot_knowledge
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create index for better search performance
CREATE INDEX idx_chatbot_knowledge_category ON public.chatbot_knowledge(category);
CREATE INDEX idx_chatbot_knowledge_tags ON public.chatbot_knowledge USING GIN(tags);
CREATE INDEX idx_chat_conversations_session ON public.chat_conversations(session_id);