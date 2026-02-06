import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, MessageCircle, Shield, Home, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-sea-views.jpg";

interface HeroSectionProps {
  onOpenChat: () => void;
  onOpenDossier: () => void;
}

export function HeroSection({ onOpenChat, onOpenDossier }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-hero-overlay" />
      
      {/* Content */}
      <div className="relative z-10 container-narrow text-center py-20">
        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-8 animate-fade-in">
          <Badge variant="outline" className="bg-card/90 border-card text-foreground px-4 py-2 text-sm font-medium backdrop-blur-sm">
            <Shield className="w-4 h-4 mr-2 text-primary" />
            Licencia turística activa
          </Badge>
          <Badge variant="outline" className="bg-card/90 border-card text-foreground px-4 py-2 text-sm font-medium backdrop-blur-sm">
            <Home className="w-4 h-4 mr-2 text-primary" />
            Amueblado y equipado
          </Badge>
          <Badge variant="outline" className="bg-card/90 border-card text-foreground px-4 py-2 text-sm font-medium backdrop-blur-sm">
            <TrendingUp className="w-4 h-4 mr-2 text-primary" />
            Ingresos demostrables
          </Badge>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-primary-foreground mb-6 animate-fade-in-up leading-tight">
          Negocio vacacional en venta
          <span className="block text-sea-light mt-2">6 áticos en Benalmádena</span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto mb-4 animate-fade-in-up font-light" style={{ animationDelay: "0.2s" }}>
          Negocio de alquiler vacacional completamente operativo, a 200 metros de la playa
        </p>

        {/* Key Stats */}
        <p className="text-lg text-sea-light font-medium mb-10 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          Residencial Los Patos · +€100.000 facturación anual · Continuidad inmediata
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <Button 
            size="lg" 
            onClick={onOpenDossier}
            className="bg-card text-foreground hover:bg-card/90 text-lg px-8 py-6 shadow-elevated"
          >
            <FileText className="w-5 h-5 mr-2" />
            Solicitar dossier de inversión
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={onOpenChat}
            className="border-primary-foreground/50 bg-foreground/40 text-primary-foreground hover:bg-foreground/60 text-lg px-8 py-6 backdrop-blur-sm"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Hablar con el asistente IA
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-primary-foreground/40 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-primary-foreground/60 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}