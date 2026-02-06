import { Button } from "@/components/ui/button";
import { FileText, Phone, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";

interface FinalCTASectionProps {
  onOpenDossier: () => void;
  onOpenContact: () => void;
}

export function FinalCTASection({ onOpenDossier, onOpenContact }: FinalCTASectionProps) {
  return (
    <section id="contacto" className="section-padding bg-primary text-primary-foreground overflow-hidden">
      <div className="container-narrow text-center">
        {/* Headline */}
        <ScrollReveal animation="fade-up" className="mb-12">
          <span className="text-sea-light font-medium tracking-widest text-sm uppercase mb-4 block">
            Solo inversores cualificados
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-6">
            ¿Listo para dar el siguiente paso?
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Esta oportunidad está dirigida a inversores serios interesados en un activo 
            operativo con ingresos demostrables en la Costa del Sol.
          </p>
        </ScrollReveal>

        {/* Key Points */}
        <ScrollReveal animation="fade-up" delay={150} className="flex flex-wrap justify-center gap-4 mb-12">
          {["Activo escaso", "Licencia activa", "Ingresos +€100K", "Continuidad inmediata"].map((point, index) => (
            <div 
              key={index} 
              className="flex items-center gap-2 bg-primary-foreground/10 px-4 py-2 rounded-full transition-all duration-300 hover:bg-primary-foreground/20 hover:scale-105"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ArrowRight className="w-4 h-4 text-sea-light" />
              <span className="text-primary-foreground/90">{point}</span>
            </div>
          ))}
        </ScrollReveal>

        {/* CTAs */}
        <ScrollReveal animation="zoom" delay={300} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            onClick={onOpenDossier}
            className="bg-card text-foreground hover:bg-card/90 text-lg px-8 py-6 shadow-elevated transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <FileText className="w-5 h-5 mr-2" />
            Descargar dossier completo
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={onOpenContact}
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 py-6 transition-all duration-300 hover:scale-105"
          >
            <Phone className="w-5 h-5 mr-2" />
            Agendar llamada confidencial
          </Button>
        </ScrollReveal>

        {/* Disclaimer */}
        <ScrollReveal animation="fade" delay={450}>
          <p className="mt-12 text-sm text-primary-foreground/60 max-w-lg mx-auto">
            La información presentada está sujeta a verificación documental. 
            Dossier completo disponible bajo acuerdo de confidencialidad.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}