import { Button } from "@/components/ui/button";
import { FileText, Phone, ArrowRight } from "lucide-react";

interface FinalCTASectionProps {
  onOpenDossier: () => void;
  onOpenContact: () => void;
}

export function FinalCTASection({ onOpenDossier, onOpenContact }: FinalCTASectionProps) {
  return (
    <section id="contacto" className="section-padding bg-primary text-primary-foreground">
      <div className="container-narrow text-center">
        {/* Headline */}
        <div className="mb-12">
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
        </div>

        {/* Key Points */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {["Activo escaso", "Licencia activa", "Ingresos +€100K", "Continuidad inmediata"].map((point, index) => (
            <div key={index} className="flex items-center gap-2 bg-primary-foreground/10 px-4 py-2 rounded-full">
              <ArrowRight className="w-4 h-4 text-sea-light" />
              <span className="text-primary-foreground/90">{point}</span>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg"
            onClick={onOpenDossier}
            className="bg-card text-foreground hover:bg-card/90 text-lg px-8 py-6 shadow-elevated"
          >
            <FileText className="w-5 h-5 mr-2" />
            Descargar dossier completo
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={onOpenContact}
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 py-6"
          >
            <Phone className="w-5 h-5 mr-2" />
            Agendar llamada confidencial
          </Button>
        </div>

        {/* Disclaimer */}
        <p className="mt-12 text-sm text-primary-foreground/60 max-w-lg mx-auto">
          La información presentada está sujeta a verificación documental. 
          Dossier completo disponible bajo acuerdo de confidencialidad.
        </p>
      </div>
    </section>
  );
}