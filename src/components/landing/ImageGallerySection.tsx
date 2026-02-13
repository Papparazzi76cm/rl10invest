import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { 
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious 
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
  { src: terraceMain, alt: "Spacious private terrace with blue pergola, swing and dining area", caption: "Private terrace with pergola" },
  { src: seaViews, alt: "Panoramic Mediterranean sea views from the penthouse", caption: "Mediterranean views" },
  { src: livingSofa, alt: "Cosy living room with blue sofa, colourful cushions and spiral staircase", caption: "Living room with sofa bed" },
  { src: bedroomMain, alt: "Main bedroom with double bed, Mediterranean décor and blue window", caption: "Main bedroom" },
  { src: poolArea, alt: "Circular communal pool with palm trees at Residencial Los Patos", caption: "Communal swimming pool" },
  { src: poolComplex, alt: "Large complex pool with views of the building and gardens", caption: "Complex common areas" },
  { src: bathroom, alt: "Modern bathroom with marble finishes and bright design", caption: "Full bathroom" },
  { src: interiorLiving, alt: "Living room view with spiral staircase and equipped kitchen", caption: "Living room with staircase" },
  { src: terraceGames, alt: "Terrace with games table, swing and sun loungers", caption: "Terrace for relaxing" },
  { src: terraceBbq, alt: "Barbecue area on the private penthouse terrace", caption: "Private barbecue" },
  { src: entranceHallway, alt: "Penthouse entrance with original décor and living room views", caption: "Charming entrance" },
  { src: interiorBedroom, alt: "Main bedroom from another angle with nautical décor", caption: "Bedroom — another view" },
  { src: terraceCoffee, alt: "Terrace with blue table set for breakfast with views", caption: "Breakfast on the terrace" },
  { src: terraceDining, alt: "Outdoor dining area with swing and Mediterranean décor", caption: "Outdoor dining" },
  { src: terraceViews, alt: "Panoramic views from the terrace towards Benalmádena", caption: "Views from the terrace" },
];

export function ImageGallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="galeria" className="section-padding bg-background">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">
            Gallery
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Explore the property
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse the interiors, common areas and privileged surroundings of this 
            unique investment opportunity on the Costa del Sol.
          </p>
        </div>

        {/* Desktop Grid Gallery */}
        <div className="hidden md:grid grid-cols-5 gap-3">
          {galleryImages.map((image, index) => (
            <div key={index} onClick={() => setSelectedImage(index)} className="group cursor-pointer overflow-hidden rounded-lg shadow-soft hover:shadow-elevated transition-all duration-300">
              <AspectRatio ratio={4/3}>
                <img src={image.src} alt={image.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300 flex items-end">
                  <p className="text-primary-foreground p-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 font-medium text-xs">{image.caption}</p>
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
                  <div onClick={() => setSelectedImage(index)} className="cursor-pointer overflow-hidden rounded-lg shadow-soft">
                    <AspectRatio ratio={4/3}>
                      <img src={image.src} alt={image.alt} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent flex items-end">
                        <p className="text-primary-foreground p-4 font-medium">{image.caption}</p>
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
                <Carousel className="w-full" opts={{ startIndex: selectedImage }}>
                  <CarouselContent className="ml-0">
                    {galleryImages.map((image, index) => (
                      <CarouselItem key={index} className="pl-0">
                        <div className="flex flex-col items-center">
                          <div className="w-full max-h-[60vh] flex items-center justify-center">
                            <img src={image.src} alt={image.alt} className="max-w-full max-h-[60vh] object-contain rounded-lg" />
                          </div>
                          <p className="text-center text-foreground mt-3 font-serif text-base sm:text-xl">{image.caption}</p>
                          <p className="text-center text-muted-foreground mt-1 text-xs sm:text-sm px-2 line-clamp-2">{image.alt}</p>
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
