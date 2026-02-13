import { Euro, TrendingUp, BarChart3 } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";

export function FinancialSection() {
  const { t } = useLanguage();

  return (
    <section id="financiero" className="section-padding bg-sand-gradient overflow-hidden">
      <div className="container-narrow">
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">{t.financial.label}</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">{t.financial.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.financial.description}</p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          <ScrollReveal animation="fade-right" delay={0}>
            <div className="md:col-span-1 bg-card rounded-xl shadow-elevated p-8 text-center card-interactive">
              <div className="w-16 h-16 rounded-full bg-coastal-gradient flex items-center justify-center mx-auto mb-6 animate-pulse-scale">
                <Euro className="w-8 h-8 text-primary-foreground" />
              </div>
              <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">{t.financial.annualRevenue}</p>
              <p className="font-serif text-4xl md:text-5xl text-foreground mb-2">€100,000+</p>
              <p className="text-muted-foreground text-sm">{t.financial.verifiable}</p>
            </div>
          </ScrollReveal>

          <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
            <ScrollReveal animation="fade-left" delay={150}>
              <div className="bg-card rounded-xl shadow-soft p-6 flex items-center gap-5 card-interactive">
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:rotate-12">
                  <TrendingUp className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">{t.financial.demand}</p>
                  <p className="font-serif text-xl text-foreground">{t.financial.highOccupancy}</p>
                  <p className="text-muted-foreground text-sm">{t.financial.extendedSeason}</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-left" delay={300}>
              <div className="bg-card rounded-xl shadow-soft p-6 flex items-center gap-5 card-interactive">
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:rotate-12">
                  <BarChart3 className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">{t.financial.trackRecord}</p>
                  <p className="font-serif text-xl text-foreground">{t.financial.verifiableData}</p>
                  <p className="text-muted-foreground text-sm">{t.financial.docAvailable}</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={450} className="sm:col-span-2">
              <div className="bg-secondary/50 rounded-lg p-5 border-l-4 border-primary">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">{t.financial.note}</strong> {t.financial.disclaimer}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
