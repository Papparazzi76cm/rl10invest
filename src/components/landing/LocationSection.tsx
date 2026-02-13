import { MapPin, Waves, Plane, Sun } from "lucide-react";
import castilloImage from "@/assets/castillo-benalmadena.jpg";
import { ScrollReveal } from "@/hooks/useScrollReveal";

export function LocationSection() {
  const locationFeatures = [
    {
      icon: Waves,
      title: "200m from the beach",
      description: "Second line from the beach with direct access to the seafront promenade"
    },
    {
      icon: MapPin,
      title: "Established area",
      description: "Well-established residential neighbourhood with all amenities"
    },
    {
      icon: Plane,
      title: "20 min from the airport",
      description: "Excellent connectivity with Málaga-Costa del Sol Airport"
    },
    {
      icon: Sun,
      title: "320 days of sunshine",
      description: "Ideal Mediterranean climate for year-round tourism"
    }
  ];

  return (
    <section id="ubicacion" className="section-padding bg-card overflow-hidden">
      <div className="container-narrow">
        {/* Section Header */}
        <ScrollReveal animation="fade-up" className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">
            Location
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Los Patos, Benalmádena
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            One of the most sought-after areas on the Costa del Sol, known for its 
            quality residential atmosphere and proximity to the sea.
          </p>
        </ScrollReveal>

        {/* Location Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Features */}
          <div className="grid sm:grid-cols-2 gap-4">
            {locationFeatures.map((feature, index) => (
              <ScrollReveal key={index} animation="fade-right" delay={index * 100}>
                <div className="p-5 rounded-lg bg-secondary/50 hover:bg-secondary transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Map/Image */}
          <ScrollReveal animation="fade-left" delay={200}>
            <div className="relative rounded-lg overflow-hidden shadow-elevated img-zoom">
              <img src={castilloImage} alt="Castillo Bil-Bil, Benalmádena" className="w-full h-[400px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 text-primary-foreground">
                  <MapPin className="w-5 h-5 animate-bounce-subtle" />
                  <span className="font-medium">Benalmádena, Málaga, Spain</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Additional Info */}
        <div className="mt-12 grid sm:grid-cols-3 gap-6 text-center">
          {[
            { title: "Costa del Sol", desc: "World-class tourist destination" },
            { title: "Puerto Marina", desc: "Minutes from the marina" },
            { title: "Full amenities", desc: "Restaurants, shops, transport" }
          ].map((item, index) => (
            <ScrollReveal key={index} animation="fade-up" delay={index * 100}>
              <div className="p-6 bg-secondary/30 rounded-lg transition-all duration-300 hover:bg-secondary/50 hover:-translate-y-1">
                <p className="font-serif text-2xl text-foreground mb-1">{item.title}</p>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
