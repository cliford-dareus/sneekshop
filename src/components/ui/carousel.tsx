"use client";
import React, { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Cards, { type CardProductItem } from "./cards";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  items: CardProductItem[];
};

const Carousel = ({ items }: Props) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start" });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-5">
          {items.map((product) => (
            <Cards
              className="flex-[0_0_82%] sm:flex-[0_0_46%] lg:flex-[0_0_31%]"
              key={product.id}
              item={product}
            />
          ))}
        </div>
      </div>

      {items.length > 3 && (
        <div className="flex items-center justify-end mt-5 gap-2">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous slide"
            className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#5B4EF5] hover:text-[#5B4EF5] flex items-center justify-center shadow-sm transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next slide"
            className="w-10 h-10 rounded-full bg-[#5B4EF5] text-white hover:bg-[#493CE0] flex items-center justify-center shadow-sm transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default Carousel;
