import { Sparkles, TrendingUp, MapPin } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";

export function VillaOpportunitySection() {
  const { t } = useLanguage();

  const cards = [
    { icon: Sparkles, title: t.villa.opportunity.card1Title, desc: t.villa.opportunity.card1Desc },
    { icon: TrendingUp, title: t.villa.opportunity.card2Title, desc: t.villa.opportunity.card2Desc },
    { icon: MapPin, title: t.villa.opportunity.card3Title, desc: t.villa.opportunity.card3Desc },
  ];

  return (
    <section id="oportunidad" className="section-padding bg-sand-gradient">
      <div className="container-narrow">
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">{t.villa.opportunity.label}</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">{t.villa.opportunity.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.villa.opportunity.description}</p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {cards.map((card, index) => (
            <ScrollReveal key={index} animation="fade-up" delay={index * 150}>
              <div className="text-center p-8 bg-card rounded-lg shadow-soft card-interactive">
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
                  <card.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-4">{card.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{card.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
