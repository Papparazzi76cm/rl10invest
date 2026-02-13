import { Shield, Sofa, Calendar, Zap } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";

export function BusinessSection() {
  const features = [
    {
      icon: Shield,
      title: "Active tourist licence",
      description: "Official registration in force allowing legal operation of the holiday rental business."
    },
    {
      icon: Sofa,
      title: "Fully furnished",
      description: "Furniture, appliances, kitchenware and textiles included. Ready to welcome guests."
    },
    {
      icon: Calendar,
      title: "Existing bookings",
      description: "Operational booking management system with occupancy history and guest reviews."
    },
    {
      icon: Zap,
      title: "Immediate continuity",
      description: "No start-up or development phase. The business continues operating after the transaction."
    }
  ];

  return (
    <section id="negocio" className="section-padding bg-primary text-primary-foreground overflow-hidden">
      <div className="container-narrow">
        {/* Section Header */}
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-sea-light font-medium tracking-widest text-sm uppercase mb-4 block">
            Operational business
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-6">
            Acquire today. Earn from day one.
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            This is not a project to be developed. It is an established operation 
            with a demonstrable income stream and proven systems.
          </p>
        </ScrollReveal>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <ScrollReveal key={index} animation="zoom" delay={index * 100}>
              <div 
                className="text-center p-6 rounded-lg bg-primary-foreground/5 hover:bg-primary-foreground/10 transition-all duration-300 border border-primary-foreground/10 hover:-translate-y-1 hover:border-primary-foreground/20"
              >
                <div className="w-14 h-14 rounded-full bg-primary-foreground/10 flex items-center justify-center mx-auto mb-5 transition-transform duration-300 hover:scale-110">
                  <feature.icon className="w-7 h-7 text-sea-light" />
                </div>
                <h3 className="font-serif text-lg text-primary-foreground mb-3">{feature.title}</h3>
                <p className="text-primary-foreground/70 text-sm leading-relaxed">{feature.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
