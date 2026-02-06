import { Building2, Warehouse, Car, Sun } from "lucide-react";
import penthouseImage from "@/assets/terrace-main.jpg";
import { ScrollReveal } from "@/hooks/useScrollReveal";

export function AssetsSection() {
  const assets = [
    {
      icon: Building2,
      title: "6 Áticos con terraza",
      description: "Amplias terrazas privadas con vistas al mar y la montaña. Diseño optimizado para huéspedes vacacionales."
    },
    {
      icon: Warehouse,
      title: "6 Trasteros",
      description: "Almacenamiento adicional para equipamiento, ropa de cama y suministros de operación."
    },
    {
      icon: Car,
      title: "11 Plazas de aparcamiento",
      description: "Aparcamiento privado que añade valor tanto operativo como patrimonial a la inversión."
    },
    {
      icon: Sun,
      title: "Residencial Los Patos",
      description: "Complejo residencial consolidado con zonas comunes, piscina y jardines mantenidos."
    }
  ];

  return (
    <section id="activos" className="section-padding bg-card overflow-hidden">
      <div className="container-narrow">
        {/* Section Header */}
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">
            Los activos
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Patrimonio inmobiliario sólido
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Un conjunto de activos complementarios que maximizan tanto el confort del huésped 
            como la eficiencia operativa del negocio.
          </p>
        </ScrollReveal>

        {/* Image + Assets Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <ScrollReveal animation="fade-right">
            <div className="relative rounded-lg overflow-hidden shadow-elevated img-zoom">
              <img 
                src={penthouseImage} 
                alt="Terraza de ático con vistas al mar Mediterráneo" 
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-6">
                <p className="text-primary-foreground font-serif text-xl">
                  Terrazas privadas con vistas al Mediterráneo
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Assets List */}
          <div className="space-y-6">
            {assets.map((asset, index) => (
              <ScrollReveal key={index} animation="fade-left" delay={index * 100}>
                <div 
                  className="flex items-start gap-5 p-5 rounded-lg bg-secondary/50 hover:bg-secondary transition-all duration-300 hover:translate-x-2"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:scale-110 hover:rotate-6">
                    <asset.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-foreground mb-2">{asset.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{asset.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}