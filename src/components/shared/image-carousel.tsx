"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import Image from "next/image";
import { useEffect, useState } from "react";

export function CarouselSize({ gallery }: { gallery: string[] }) {
  const itemBasis = gallery.length >= 3 ? "33.33%" : `${100 / gallery.length}%`;
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <>
      <Carousel setApi={setApi} className="w-full mb-6 space-y-2" dir="ltr">
        <CarouselContent>
          {gallery.map((src, index) => (
            <CarouselItem
              key={index}
              className={`transition-all duration-700 ease-in-out ${
                gallery.length >= 3
                  ? `md:basis-1/3`
                  : `md:basis-[calc(${itemBasis})]`
              }`}
            >
              <div className="relative w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px] overflow-hidden rounded-lg shadow">
                <Image
                  src={src}
                  width={1200}
                  height={600}
                  alt={`Slide ${index + 1}`}
                  className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
                  placeholder="blur"
                  blurDataURL="https://placehold.co/1200x600/png"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-2" hidden={current <= 1} />
        <CarouselNext className="right-2" hidden={current >= count} />
      </Carousel>
    </>
  );
}
