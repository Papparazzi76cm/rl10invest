import { Layers, MapPin, Maximize, Gem, Accessibility, TrendingUp } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";

export function VillaWhyInvestSection() {
  const { t } = useLanguage();

  const reasons = [
    { icon: Layers, title: t.villa.whyInvest.versatile, desc: t.villa.whyInvest.versatileDesc },
    { icon: MapPin, title: t.villa.whyInvest.location, desc: t.villa.whyInvest.locationDesc },
    { icon: Maximize, title: t.villa.whyInvest.size, desc: t.villa.whyInvest.sizeDesc },
    { icon: Gem, title: t.villa.whyInvest.quality, desc: t.villa.whyInvest.qualityDesc },
    { icon: Accessibility, title: t.villa.whyInvest.accessibility, desc: t.villa.whyInvest.accessibilityDesc },
    { icon: TrendingUp, title: t.villa.whyInvest.potential, desc: t.villa.whyInvest.potentialDesc },
  ];

  return (
    <section className="section-padding bg-card overflow-hidden">
      <div className="container-narrow">
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">{t.villa.whyInvest.label}</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">{t.villa.whyInvest.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.villa.whyInvest.description}</p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <ScrollReveal key={index} animation="fade-up" delay={index * 100}>
              <div className="p-6 rounded-lg bg-background shadow-soft card-interactive">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-4">
                  <reason.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-lg text-foreground mb-2">{reason.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{reason.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
