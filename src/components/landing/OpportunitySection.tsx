import { Sparkles, TrendingUp, Clock } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";

export function OpportunitySection() {
  return (
    <section id="oportunidad" className="section-padding bg-sand-gradient">
      <div className="container-narrow">
        {/* Section Header */}
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">
            The opportunity
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            A unique investment on the Costa del Sol
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            This is not a single property. It is a complete, operational and profitable business, 
            ready to generate income from day one.
          </p>
        </ScrollReveal>

        {/* Key Points */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          <ScrollReveal animation="fade-up" delay={0}>
            <div className="text-center p-8 bg-card rounded-lg shadow-soft card-interactive">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse-scale">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-4">What's for sale?</h3>
              <p className="text-muted-foreground leading-relaxed">
                A unique package comprising 6 penthouses with terraces, 6 storage units, 
                11 parking spaces and a fully operational holiday rental business.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={150}>
            <div className="text-center p-8 bg-card rounded-lg shadow-soft card-interactive">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-4">Why is it scarce?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Current tourist regulations make it very difficult to obtain new licences. 
                This asset has an active licence and established operations.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={300}>
            <div className="text-center p-8 bg-card rounded-lg shadow-soft card-interactive">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-4">Why now?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Tourism demand on the Costa del Sol continues to grow. 
                This business generates constant cash flow with no development or start-up required.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
