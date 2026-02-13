import { Shield, Building, Gem, MapPin, Banknote, CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";

export function WhyInvestSection() {
  const reasons = [
    { icon: Shield, title: "Licensed and legal", description: "100% compliant with current Andalusian tourist regulations." },
    { icon: Building, title: "Fully operational", description: "No development phase. Systems, processes and clients already in place." },
    { icon: Gem, title: "Scarce asset", description: "Current regulations limit new licences. This type of package is very hard to replicate." },
    { icon: MapPin, title: "Prime location", description: "Costa del Sol: one of Europe's most established tourist destinations." },
    { icon: Banknote, title: "Backed by income", description: "Demonstrable cash flow with verifiable financial documentation." },
    { icon: CheckCircle2, title: "Tangible assets", description: "Investment backed by real property assets with market value." }
  ];

  return (
    <section id="por-que" className="section-padding bg-sand-gradient overflow-hidden">
      <div className="container-narrow">
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">
            Why invest
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            An investment with solid fundamentals
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            This is not a speculative project. It is a consolidated business that combines 
            operational profitability with asset value.
          </p>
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
