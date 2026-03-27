import { Plane, Umbrella, Flag, ShoppingBag, Building2, Palmtree, MapPin } from "lucide-react";
import villaLocation from "@/assets/villa-location.png";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";

export function VillaLocationSection() {
  const { t } = useLanguage();

  const locations = [
    { icon: Plane, title: t.villa.location.airport, desc: t.villa.location.airportDesc },
    { icon: Umbrella, title: t.villa.location.beach, desc: t.villa.location.beachDesc },
    { icon: Flag, title: t.villa.location.golf, desc: t.villa.location.golfDesc },
    { icon: ShoppingBag, title: t.villa.location.shopping, desc: t.villa.location.shoppingDesc },
    { icon: Building2, title: t.villa.location.malaga, desc: t.villa.location.malagaDesc },
    { icon: MapPin, title: t.villa.location.marbella, desc: t.villa.location.marbellaDesc },
    { icon: Palmtree, title: t.villa.location.torremolinos, desc: t.villa.location.torremolinosDesc },
  ];

  return (
    <section id="ubicacion" className="section-padding bg-sand-gradient overflow-hidden">
      <div className="container-narrow">
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">{t.villa.location.label}</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">{t.villa.location.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.villa.location.description}</p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <ScrollReveal animation="fade-right">
            <div className="rounded-lg overflow-hidden shadow-elevated">
              <img src={villaLocation} alt="Villa location aerial view" className="w-full h-auto object-cover" />
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 gap-4">
            {locations.map((loc, index) => (
              <ScrollReveal key={index} animation="fade-left" delay={index * 80}>
                <div className="flex items-start gap-4 p-4 rounded-lg bg-card shadow-soft card-interactive">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                    <loc.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-serif text-sm font-semibold text-foreground mb-1">{loc.title}</h3>
                    <p className="text-muted-foreground text-xs leading-relaxed">{loc.desc}</p>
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
