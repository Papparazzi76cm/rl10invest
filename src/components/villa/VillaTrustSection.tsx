import { FileCheck, Eye, Lock, Search } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";

export function VillaTrustSection() {
  const { t } = useLanguage();

  const steps = [
    { icon: FileCheck, number: "01", title: t.villa.trust.step1, desc: t.villa.trust.step1Desc },
    { icon: Eye, number: "02", title: t.villa.trust.step2, desc: t.villa.trust.step2Desc },
    { icon: Lock, number: "03", title: t.villa.trust.step3, desc: t.villa.trust.step3Desc },
    { icon: Search, number: "04", title: t.villa.trust.step4, desc: t.villa.trust.step4Desc },
  ];

  return (
    <section className="section-padding bg-background overflow-hidden">
      <div className="container-narrow">
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">{t.villa.trust.label}</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">{t.villa.trust.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.villa.trust.description}</p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <ScrollReveal key={index} animation="fade-up" delay={index * 100}>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4 relative">
                  <step.icon className="w-7 h-7 text-primary" />
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-serif text-lg text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
