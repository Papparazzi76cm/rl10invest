import { Button } from "@/components/ui/button";
import { FileText, Phone, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";

interface VillaCTASectionProps {
  onOpenContact: () => void;
  onOpenVisit: () => void;
}

export function VillaCTASection({ onOpenContact, onOpenVisit }: VillaCTASectionProps) {
  const { t } = useLanguage();

  return (
    <section id="contacto" className="section-padding bg-primary text-primary-foreground overflow-hidden">
      <div className="container-narrow text-center">
        <ScrollReveal animation="fade-up" className="mb-12">
          <span className="text-sea-light font-medium tracking-widest text-sm uppercase mb-4 block">{t.villa.cta.label}</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-6">{t.villa.cta.title}</h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">{t.villa.cta.description}</p>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={150} className="flex flex-wrap justify-center gap-4 mb-12">
          {t.villa.cta.points.map((point, index) => (
            <div key={index} className="flex items-center gap-2 bg-primary-foreground/10 px-4 py-2 rounded-full transition-all duration-300 hover:bg-primary-foreground/20 hover:scale-105">
              <ArrowRight className="w-4 h-4 text-sea-light" />
              <span className="text-primary-foreground/90">{point}</span>
            </div>
          ))}
        </ScrollReveal>

        <ScrollReveal animation="zoom" delay={300} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" onClick={onOpenContact} className="bg-card text-foreground hover:bg-card/90 text-lg px-8 py-6 shadow-elevated transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <FileText className="w-5 h-5 mr-2" />
            {t.villa.cta.downloadDossier}
          </Button>
          <Button size="lg" variant="outline" onClick={onOpenVisit} className="border-2 border-card bg-card/20 text-card hover:bg-card/30 text-lg px-8 py-6 transition-all duration-300 hover:scale-105 font-medium">
            <Phone className="w-5 h-5 mr-2" />
            {t.villa.cta.scheduleCall}
          </Button>
        </ScrollReveal>

        <ScrollReveal animation="fade" delay={450}>
          <p className="mt-12 text-sm text-primary-foreground/60 max-w-lg mx-auto">{t.villa.cta.disclaimer}</p>
        </ScrollReveal>
      </div>
    </section>
  );
}
