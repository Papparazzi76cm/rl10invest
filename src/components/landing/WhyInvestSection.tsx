import { Shield, Building, Gem, MapPin, Banknote, CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";

export function WhyInvestSection() {
  const reasons = [
    {
      icon: Shield,
      title: "Licenciado y legal",
      description: "Operación 100% conforme con la normativa turística andaluza vigente."
    },
    {
      icon: Building,
      title: "Totalmente operativo",
      description: "Sin fase de desarrollo. Sistemas, procesos y clientes ya establecidos."
    },
    {
      icon: Gem,
      title: "Activo escaso",
      description: "La regulación actual limita nuevas licencias. Este tipo de paquete es difícil de replicar."
    },
    {
      icon: MapPin,
      title: "Ubicación prime",
      description: "Costa del Sol: uno de los destinos turísticos más consolidados de Europa."
    },
    {
      icon: Banknote,
      title: "Ingresos respaldados",
      description: "Flujo de caja demostrable con documentación financiera verificable."
    },
    {
      icon: CheckCircle2,
      title: "Patrimonio tangible",
      description: "Inversión respaldada por activos inmobiliarios reales con valor de mercado."
    }
  ];

  return (
    <section id="por-que" className="section-padding bg-sand-gradient overflow-hidden">
      <div className="container-narrow">
        {/* Section Header */}
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">
            Por qué invertir
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Una inversión con fundamentos sólidos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Este no es un proyecto especulativo. Es un negocio consolidado que combina 
            rentabilidad operativa con valor patrimonial.
          </p>
        </ScrollReveal>

        {/* Reasons Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <ScrollReveal key={index} animation="zoom" delay={index * 80}>
              <div 
                className="bg-card p-6 rounded-lg shadow-soft card-interactive group"
              >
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