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
import penthouseImage from "@/assets/penthouse-terrace.jpg";
import beachImage from "@/assets/beach-benalmadena.jpg";
import heroImage from "@/assets/hero-costa-del-sol.jpg";

const galleryImages = [
  {
    src: penthouseImage,
    alt: "Terraza de ático con vistas panorámicas al Mediterráneo",
    caption: "Amplias terrazas privadas"
  },
  {
    src: beachImage,
    alt: "Playa de Benalmádena a 200 metros del complejo",
    caption: "A 200 metros de la playa"
  },
  {
    src: heroImage,
    alt: "Vista aérea de la Costa del Sol",
    caption: "Costa del Sol, Benalmádena"
  },
  {
    src: penthouseImage,
    alt: "Interior de ático amueblado y equipado",
    caption: "Completamente amueblado"
  },
  {
    src: beachImage,
    alt: "Paseo marítimo de Benalmádena",
    caption: "Entorno privilegiado"
  },
  {
    src: heroImage,
    alt: "Residencial Los Patos, complejo consolidado",
    caption: "Residencial Los Patos"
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
            Explora los espacios, las vistas y el entorno privilegiado de esta 
            oportunidad de inversión única en la Costa del Sol.
          </p>
        </div>

        {/* Desktop Grid Gallery */}
        <div className="hidden md:grid grid-cols-3 gap-4">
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
                  <p className="text-primary-foreground p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 font-medium">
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
          <DialogContent className="max-w-4xl p-0 bg-background/95 backdrop-blur-sm border-none">
            {selectedImage !== null && (
              <Carousel 
                className="w-full"
                opts={{ startIndex: selectedImage }}
              >
                <CarouselContent>
                  {galleryImages.map((image, index) => (
                    <CarouselItem key={index}>
                      <div className="p-4">
                        <AspectRatio ratio={16/9}>
                          <img 
                            src={image.src} 
                            alt={image.alt}
                            className="w-full h-full object-contain rounded-lg"
                          />
                        </AspectRatio>
                        <p className="text-center text-foreground mt-4 font-serif text-xl">
                          {image.caption}
                        </p>
                        <p className="text-center text-muted-foreground mt-2 text-sm">
                          {image.alt}
                        </p>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
              </Carousel>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
