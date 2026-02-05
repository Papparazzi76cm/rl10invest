import { MapPin, Waves, Plane, Sun } from "lucide-react";
import beachImage from "@/assets/beach-benalmadena.jpg";

export function LocationSection() {
  const locationFeatures = [
    {
      icon: Waves,
      title: "200m de la playa",
      description: "Segunda línea de playa con acceso directo al paseo marítimo"
    },
    {
      icon: MapPin,
      title: "Zona consolidada",
      description: "Barrio residencial establecido con todos los servicios"
    },
    {
      icon: Plane,
      title: "20 min del aeropuerto",
      description: "Excelente conectividad con el Aeropuerto de Málaga-Costa del Sol"
    },
    {
      icon: Sun,
      title: "320 días de sol",
      description: "Clima mediterráneo ideal para turismo durante todo el año"
    }
  ];

  return (
    <section id="ubicacion" className="section-padding bg-card">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">
            Ubicación
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Los Patos, Benalmádena
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Una de las zonas más demandadas de la Costa del Sol, conocida por su 
            ambiente residencial de calidad y proximidad al mar.
          </p>
        </div>

        {/* Location Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Features */}
          <div className="grid sm:grid-cols-2 gap-4">
            {locationFeatures.map((feature, index) => (
              <div 
                key={index}
                className="p-5 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-serif text-lg text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Map/Image */}
          <div className="relative rounded-lg overflow-hidden shadow-elevated">
            <img 
              src={beachImage} 
              alt="Playa de Benalmádena, Costa del Sol" 
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex items-center gap-2 text-primary-foreground">
                <MapPin className="w-5 h-5" />
                <span className="font-medium">Benalmádena, Málaga, España</span>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 grid sm:grid-cols-3 gap-6 text-center">
          <div className="p-6 bg-secondary/30 rounded-lg">
            <p className="font-serif text-2xl text-foreground mb-1">Costa del Sol</p>
            <p className="text-muted-foreground text-sm">Destino turístico de primer nivel</p>
          </div>
          <div className="p-6 bg-secondary/30 rounded-lg">
            <p className="font-serif text-2xl text-foreground mb-1">Puerto Marina</p>
            <p className="text-muted-foreground text-sm">A pocos minutos del puerto deportivo</p>
          </div>
          <div className="p-6 bg-secondary/30 rounded-lg">
            <p className="font-serif text-2xl text-foreground mb-1">Servicios completos</p>
            <p className="text-muted-foreground text-sm">Restaurantes, comercios, transporte</p>
          </div>
        </div>
      </div>
    </section>
  );
}