import { Building2, Warehouse, Car, Sun } from "lucide-react";
import penthouseImage from "@/assets/terrace-main.jpg";
import { ScrollReveal } from "@/hooks/useScrollReveal";

export function AssetsSection() {
  const assets = [
    {
      icon: Building2,
      title: "6 Penthouses with terrace",
      description: "Spacious private terraces with sea and mountain views. Layout optimised for holiday guests."
    },
    {
      icon: Warehouse,
      title: "6 Storage units",
      description: "Additional storage for equipment, linen and operational supplies."
    },
    {
      icon: Car,
      title: "11 Parking spaces",
      description: "Private parking that adds both operational and asset value to the investment."
    },
    {
      icon: Sun,
      title: "Residencial Los Patos",
      description: "Established residential complex with communal areas, swimming pool and maintained gardens."
    }
  ];

  return (
    <section id="activos" className="section-padding bg-card overflow-hidden">
      <div className="container-narrow">
        {/* Section Header */}
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">
            The assets
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Solid real estate portfolio
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A set of complementary assets that maximise both guest comfort 
            and the operational efficiency of the business.
          </p>
        </ScrollReveal>

        {/* Image + Assets Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <ScrollReveal animation="fade-right">
            <div className="relative rounded-lg overflow-hidden shadow-elevated img-zoom">
              <img 
                src={penthouseImage} 
                alt="Penthouse terrace with Mediterranean sea views" 
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-6">
                <p className="text-primary-foreground font-serif text-xl">
                  Private terraces with Mediterranean views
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
