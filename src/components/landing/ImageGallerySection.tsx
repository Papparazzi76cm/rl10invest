import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import terraceMain from "@/assets/terrace-main.jpg";
import poolArea from "@/assets/pool-area.jpg";
import poolComplex from "@/assets/pool-complex.jpg";
import interiorLiving from "@/assets/interior-living.jpg";
import interiorBedroom from "@/assets/interior-bedroom.jpg";
import terraceCoffee from "@/assets/terrace-coffee.jpg";
import terraceBbq from "@/assets/terrace-bbq.jpg";
import terraceDining from "@/assets/terrace-dining.jpg";
import terraceViews from "@/assets/terrace-views.jpg";
import seaViews from "@/assets/sea-views.jpg";
import bathroom from "@/assets/bathroom.jpg";
import terraceGames from "@/assets/terrace-games.jpg";
import entranceHallway from "@/assets/entrance-hallway.jpg";
import livingSofa from "@/assets/living-sofa.jpg";
import bedroomMain from "@/assets/bedroom-main.jpg";

const galleryImages = [
  {
    src: terraceMain,
    alt: "Amplia terraza privada con pérgola azul, columpio y zona de comedor",
    caption: "Terraza privada con pérgola"
  },
  {
    src: seaViews,
    alt: "Vistas panorámicas al mar Mediterráneo desde el ático",
    caption: "Vistas al Mediterráneo"
  },
  {
    src: livingSofa,
    alt: "Salón acogedor con sofá azul, cojines coloridos y escalera de caracol",
    caption: "Salón con sofá cama"
  },
  {
    src: bedroomMain,
    alt: "Dormitorio principal con cama doble, decoración mediterránea y ventana azul",
    caption: "Dormitorio principal"
  },
  {
    src: poolArea,
    alt: "Piscina comunitaria circular con palmeras en Residencial Los Patos",
    caption: "Piscina comunitaria"
  },
  {
    src: poolComplex,
    alt: "Piscina grande del complejo con vistas al edificio y jardines",
    caption: "Zonas comunes del complejo"
  },
  {
    src: bathroom,
    alt: "Baño moderno con acabados en mármol y diseño luminoso",
    caption: "Baño completo"
  },
  {
    src: interiorLiving,
    alt: "Vista del salón con escalera de caracol y cocina equipada",
    caption: "Salón con escalera"
  },
  {
    src: terraceGames,
    alt: "Terraza con mesa de juegos, columpio y tumbonas",
    caption: "Terraza para disfrutar"
  },
  {
    src: terraceBbq,
    alt: "Zona de barbacoa en la terraza privada del ático",
    caption: "Barbacoa privada"
  },
  {
    src: entranceHallway,
    alt: "Entrada del ático con decoración original y vistas al salón",
    caption: "Entrada con encanto"
  },
  {
    src: interiorBedroom,
    alt: "Dormitorio principal visto desde otro ángulo con decoración marina",
    caption: "Dormitorio - otra vista"
  },
  {
    src: terraceCoffee,
    alt: "Terraza con mesa azul preparada para desayuno con vistas",
    caption: "Desayuno en la terraza"
  },
  {
    src: terraceDining,
    alt: "Zona de comedor exterior con columpio y decoración mediterránea",
    caption: "Comedor exterior"
  },
  {
    src: terraceViews,
    alt: "Vistas panorámicas desde la terraza hacia Benalmádena",
    caption: "Vistas desde la terraza"
  }
];

export function ImageGallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="galeria" className="section-padding bg-background">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">
            Galería
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Conoce la propiedad
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explora los interiores, las zonas comunes y el entorno privilegiado de esta 
            oportunidad de inversión única en la Costa del Sol.
          </p>
        </div>

        {/* Desktop Grid Gallery - 5 columns for 15 images */}
        <div className="hidden md:grid grid-cols-5 gap-3">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              onClick={() => setSelectedImage(index)}
              className="group cursor-pointer overflow-hidden rounded-lg shadow-soft hover:shadow-elevated transition-all duration-300"
            >
              <AspectRatio ratio={4/3}>
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300 flex items-end">
                  <p className="text-primary-foreground p-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 font-medium text-xs">
                    {image.caption}
                  </p>
                </div>
              </AspectRatio>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <Carousel className="w-full">
            <CarouselContent>
              {galleryImages.map((image, index) => (
                <CarouselItem key={index}>
                  <div 
                    onClick={() => setSelectedImage(index)}
                    className="cursor-pointer overflow-hidden rounded-lg shadow-soft"
                  >
                    <AspectRatio ratio={4/3}>
                      <img 
                        src={image.src} 
                        alt={image.alt}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent flex items-end">
                        <p className="text-primary-foreground p-4 font-medium">
                          {image.caption}
                        </p>
                      </div>
                    </AspectRatio>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
        </div>

        {/* Lightbox Dialog */}
        <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="w-[90vw] max-w-4xl p-2 sm:p-4 bg-background/95 backdrop-blur-sm border-none overflow-hidden">
            {selectedImage !== null && (
              <div className="w-full overflow-hidden">
                <Carousel 
                  className="w-full"
                  opts={{ startIndex: selectedImage }}
                >
                  <CarouselContent className="ml-0">
                    {galleryImages.map((image, index) => (
                      <CarouselItem key={index} className="pl-0">
                        <div className="flex flex-col items-center">
                          <div className="w-full max-h-[60vh] flex items-center justify-center">
                            <img 
                              src={image.src} 
                              alt={image.alt}
                              className="max-w-full max-h-[60vh] object-contain rounded-lg"
                            />
                          </div>
                          <p className="text-center text-foreground mt-3 font-serif text-base sm:text-xl">
                            {image.caption}
                          </p>
                          <p className="text-center text-muted-foreground mt-1 text-xs sm:text-sm px-2 line-clamp-2">
                            {image.alt}
                          </p>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="-left-2 sm:left-2 h-8 w-8" />
                  <CarouselNext className="-right-2 sm:right-2 h-8 w-8" />
                </Carousel>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
