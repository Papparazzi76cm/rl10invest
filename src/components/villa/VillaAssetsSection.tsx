import { BedDouble, Waves, Car, ChefHat } from "lucide-react";
import villaAerial from "@/assets/villa-aerial.png";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";

export function VillaAssetsSection() {
  const { t } = useLanguage();

  const assets = [
    { icon: BedDouble, title: t.villa.assets.rooms, description: t.villa.assets.roomsDesc },
    { icon: Waves, title: t.villa.assets.pool, description: t.villa.assets.poolDesc },
    { icon: Car, title: t.villa.assets.garage, description: t.villa.assets.garageDesc },
    { icon: ChefHat, title: t.villa.assets.kitchen, description: t.villa.assets.kitchenDesc },
  ];

  return (
    <section id="activos" className="section-padding bg-card overflow-hidden">
      <div className="container-narrow">
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">{t.villa.assets.label}</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">{t.villa.assets.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.villa.assets.description}</p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal animation="fade-right">
            <div className="relative rounded-lg overflow-hidden shadow-elevated img-zoom">
              <img src={villaAerial} alt="Aerial view of the villa" className="w-full h-[400px] object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-6">
                <p className="text-primary-foreground font-serif text-xl">{t.villa.assets.imageCaption}</p>
              </div>
            </div>
          </ScrollReveal>

          <div className="space-y-6">
            {assets.map((asset, index) => (
              <ScrollReveal key={index} animation="fade-left" delay={index * 100}>
                <div className="flex items-start gap-5 p-5 rounded-lg bg-secondary/50 hover:bg-secondary transition-all duration-300 hover:translate-x-2">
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
