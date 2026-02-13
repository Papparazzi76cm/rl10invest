import { FileCheck, Eye, Lock, Handshake } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";

export function TrustSection() {
  const steps = [
    { step: "01", icon: FileCheck, title: "Complete documentation", description: "All legal, financial and operational documentation is prepared and organised for your review." },
    { step: "02", icon: Eye, title: "Transparent process", description: "Access to accurate and detailed information. No surprises or hidden data." },
    { step: "03", icon: Lock, title: "Guaranteed confidentiality", description: "NDA available before sharing sensitive information. Maximum discretion throughout the process." },
    { step: "04", icon: Handshake, title: "Investor-friendly due diligence", description: "We facilitate access to all the information needed for your analysis and verification." }
  ];

  return (
    <section id="proceso" className="section-padding bg-card overflow-hidden">
      <div className="container-narrow">
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">
            Trust and transparency
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            A professional process from start to finish
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We understand that an investment of this scale requires trust. 
            Our process is designed to support your decision-making.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <ScrollReveal key={index} animation="fade-up" delay={index * 150}>
              <div className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-border -translate-x-1/2 z-0" />
                )}
                <div className="relative z-10 text-center group">
                  <div className="relative inline-block mb-6">
                    <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto transition-all duration-300 group-hover:bg-primary/10 group-hover:scale-105">
                      <step.icon className="w-8 h-8 text-primary transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center animate-bounce-subtle">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
