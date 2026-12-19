'use client';

import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselApi,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { PillarContent } from '@/data/pillarContent';

interface GallerySectionProps {
  content: PillarContent;
}

const GallerySection: React.FC<GallerySectionProps> = ({ content }) => {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(1);
  const count = content.galleryImages.length;
  const [requestedImages, setRequestedImages] = React.useState<Set<number>>(new Set([0]));

  React.useEffect(() => {
    if (!api) {
      return;
    }

    const handleSelect = () => {
      const selectedIndex = api.selectedScrollSnap();
      setCurrent(selectedIndex + 1);
      setRequestedImages((requested) => {
        if (requested.has(selectedIndex)) {
          return requested;
        }
        return new Set(requested).add(selectedIndex);
      });
    };

    handleSelect();
    api.on("select", handleSelect);

    return () => {
      api.off("select", handleSelect);
    };
  }, [api]);

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Gallery
          </h2>
          <div className="relative">
            <Carousel
              aria-label="Gallery"
              className="w-full"
              setApi={setApi}
              opts={{
                align: "center",
                loop: true,
              }}
            >
              <CarouselContent>
                {content.galleryImages.map((image, index) => (
                  <CarouselItem key={index} className="basis-full">
                    <div className="text-center">
                      <div className="bg-gray-50 rounded-lg overflow-hidden shadow-md mx-auto max-w-lg">
                        <AspectRatio ratio={4 / 3}>
                          {requestedImages.has(index) ? (
                            <img
                              src={image.src}
                              alt={image.description}
                              width={image.width}
                              height={image.height}
                              sizes="(min-width: 640px) 512px, calc(100vw - 2rem)"
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <div
                              className="h-full w-full bg-gray-100 animate-pulse"
                              aria-hidden="true"
                            />
                          )}
                        </AspectRatio>
                      </div>
                      <p className="text-gray-600 text-sm mt-4 italic font-light max-w-md mx-auto">
                        {image.description}
                      </p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <div className="mt-4 flex items-center justify-center gap-2">
                <CarouselPrevious className="static h-11 w-11 translate-y-0 border-teal/30 text-teal" />
                {content.galleryImages.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    className="group flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-teal"
                    aria-label={`Go to gallery image ${index + 1}`}
                    aria-pressed={current === index + 1}
                    onClick={() => api?.scrollTo(index)}
                  >
                    <span className={`h-2 rounded-full transition-colors ${current === index + 1
                      ? 'w-6 bg-teal'
                      : 'w-2 bg-gray-500 group-hover:bg-teal'
                    }`} />
                  </button>
                ))}
                <CarouselNext className="static h-11 w-11 translate-y-0 border-teal/30 text-teal" />
              </div>
              <p role="status" className="mt-1 text-center text-sm text-gray-600">
                {current} of {count}
              </p>
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
