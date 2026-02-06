import { Shield, Sofa, Calendar, Zap } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";

export function BusinessSection() {
  const features = [
    {
      icon: Shield,
      title: "Licencia turística activa",
      description: "Registro oficial en vigor que permite la explotación legal del alquiler vacacional."
    },
    {
      icon: Sofa,
      title: "Completamente amueblado",
      description: "Mobiliario, electrodomésticos, menaje y textiles incluidos. Listo para recibir huéspedes."
    },
    {
      icon: Calendar,
      title: "Reservas existentes",
      description: "Sistema de gestión de reservas operativo con histórico de ocupación y reseñas."
    },
    {
      icon: Zap,
      title: "Continuidad inmediata",
      description: "Sin fase de arranque ni desarrollo. El negocio continúa funcionando tras la transacción."
    }
  ];

  return (
    <section id="negocio" className="section-padding bg-primary text-primary-foreground overflow-hidden">
      <div className="container-narrow">
        {/* Section Header */}
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-sea-light font-medium tracking-widest text-sm uppercase mb-4 block">
            Negocio operativo
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-6">
            Adquirir hoy. Ingresar desde el primer día.
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Este no es un proyecto por desarrollar. Es una operación establecida 
            con flujo de ingresos demostrable y sistemas probados.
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