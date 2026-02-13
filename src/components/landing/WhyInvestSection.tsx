import { Shield, Building, Gem, MapPin, Banknote, CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";

export function WhyInvestSection() {
  const { t } = useLanguage();

  const reasons = [
    { icon: Shield, title: t.whyInvest.licensed, description: t.whyInvest.licensedDesc },
    { icon: Building, title: t.whyInvest.operational, description: t.whyInvest.operationalDesc },
    { icon: Gem, title: t.whyInvest.scarce, description: t.whyInvest.scarceDesc },
    { icon: MapPin, title: t.whyInvest.prime, description: t.whyInvest.primeDesc },
    { icon: Banknote, title: t.whyInvest.income, description: t.whyInvest.incomeDesc },
    { icon: CheckCircle2, title: t.whyInvest.tangible, description: t.whyInvest.tangibleDesc },
  ];

  return (
    <section id="por-que" className="section-padding bg-sand-gradient overflow-hidden">
      <div className="container-narrow">
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">{t.whyInvest.label}</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">{t.whyInvest.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.whyInvest.description}</p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <ScrollReveal key={index} animation="zoom" delay={index * 80}>
              <div className="bg-card p-6 rounded-lg shadow-soft card-interactive group">
                <div className="w-12 h-12 rounded-full bg-coastal-gradient flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <reason.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-serif text-lg text-foreground mb-3">{reason.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
