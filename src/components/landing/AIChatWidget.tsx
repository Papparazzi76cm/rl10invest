import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

interface Message {
  id: string;
  role: "assistant" | "user";
  content: string;
}

const initialMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    content: "¡Hola! Soy el asistente de inversión para este proyecto vacacional en Benalmádena. ¿En qué puedo ayudarte?"
  }
];

const quickQuestions = [
  "¿Qué incluye la inversión?",
  "¿Cuál es la facturación anual?",
  "¿Tiene licencia turística?",
  "¿Dónde está ubicado exactamente?"
];

// Simulated responses based on keywords
const getResponse = (message: string): string => {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes("incluye") || lowerMessage.includes("qué") || lowerMessage.includes("compone")) {
    return "La inversión incluye un paquete completo: 6 áticos con terraza en el residencial Los Patos, 6 trasteros y 11 plazas de aparcamiento. Todo completamente amueblado y equipado, listo para continuar operando. ¿Te gustaría conocer más detalles sobre los activos?";
  }
  
  if (lowerMessage.includes("factura") || lowerMessage.includes("ingreso") || lowerMessage.includes("rentab") || lowerMessage.includes("dinero") || lowerMessage.includes("€") || lowerMessage.includes("euro")) {
    return "El negocio tiene una facturación anual demostrable superior a €100.000. Las cifras exactas y el desglose completo están disponibles en el dossier de inversión bajo acuerdo de confidencialidad. ¿Quieres que te envíe el dossier?";
  }
  
  if (lowerMessage.includes("licencia") || lowerMessage.includes("legal") || lowerMessage.includes("permit")) {
    return "Sí, el negocio cuenta con licencia turística activa y vigente, cumpliendo con toda la normativa andaluza de alquiler vacacional. Este es uno de sus principales valores, dado que la regulación actual dificulta la obtención de nuevas licencias.";
  }
  
  if (lowerMessage.includes("ubica") || lowerMessage.includes("donde") || lowerMessage.includes("playa") || lowerMessage.includes("zona")) {
    return "Los áticos están ubicados en el residencial Los Patos, en Benalmádena (Costa del Sol). Es segunda línea de playa, a solo 200 metros del mar. La zona es residencial y consolidada, con todos los servicios y excelente conectividad con el aeropuerto de Málaga.";
  }
  
  if (lowerMessage.includes("dossier") || lowerMessage.includes("información") || lowerMessage.includes("document")) {
    return "Puedo enviarte el dossier completo de inversión que incluye toda la información financiera, operativa y legal. Solo necesito tus datos de contacto y aceptar el acuerdo de confidencialidad. ¿Te interesa recibirlo?";
  }
  
  if (lowerMessage.includes("precio") || lowerMessage.includes("cuánto") || lowerMessage.includes("cuesta") || lowerMessage.includes("valor")) {
    return "El precio de venta del paquete completo está detallado en el dossier de inversión, junto con el análisis de rentabilidad. Por confidencialidad, esta información solo se comparte con inversores cualificados. ¿Quieres solicitar el dossier?";
  }
  
  if (lowerMessage.includes("contacto") || lowerMessage.includes("llamar") || lowerMessage.includes("hablar") || lowerMessage.includes("reunión")) {
    return "Perfecto, puedo ayudarte a agendar una llamada confidencial con nuestro equipo. Solo necesitamos tus datos de contacto y tu disponibilidad. ¿Cuándo preferirías la llamada?";
  }
  
  return "Gracias por tu interés. Puedo ayudarte con información sobre los activos, la ubicación, el rendimiento financiero, la licencia turística o el proceso de inversión. ¿Qué te gustaría saber?";
};

export function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text: string = input) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));

    const aiResponse: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: getResponse(text)
    };

    setMessages(prev => [...prev, aiResponse]);
    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-coastal-gradient shadow-elevated flex items-center justify-center transition-all duration-300 hover:scale-105 ${isOpen ? "hidden" : ""}`}
        aria-label="Abrir asistente de inversión"
      >
        <MessageCircle className="w-7 h-7 text-primary-foreground" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full animate-pulse" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] h-[600px] max-h-[calc(100vh-6rem)] bg-card rounded-xl shadow-elevated flex flex-col overflow-hidden border border-border">
          {/* Header */}
          <div className="bg-coastal-gradient text-primary-foreground p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-medium">Asistente de inversión</h3>
                <p className="text-sm text-primary-foreground/70">Respuesta inmediata</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.role === "assistant" ? "bg-primary/10" : "bg-secondary"
                }`}>
                  {message.role === "assistant" ? (
                    <Bot className="w-4 h-4 text-primary" />
                  ) : (
                    <User className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
                <div className={`max-w-[75%] p-3 rounded-lg text-sm leading-relaxed ${
                  message.role === "assistant" 
                    ? "bg-secondary text-foreground" 
                    : "bg-primary text-primary-foreground"
                }`}>
                  {message.content}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <div className="bg-secondary p-3 rounded-lg">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-pulse" />
                    <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
                    <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length <= 2 && (
            <div className="px-4 pb-2">
              <p className="text-xs text-muted-foreground mb-2">Preguntas frecuentes:</p>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleSend(question)}
                    className="text-xs px-3 py-1.5 bg-secondary hover:bg-secondary/80 text-foreground rounded-full transition-colors"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Escribe tu pregunta..."
                className="flex-1"
              />
              <Button onClick={() => handleSend()} size="icon" disabled={!input.trim() || isTyping}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}