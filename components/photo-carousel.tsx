"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";

export type MemorySlide = {
  id: string;
  image: string;
  message: string;
  alt: string;
};

type PhotoCarouselProps = {
  slides: MemorySlide[];
  initialIndex?: number;
  className?: string;
};

export function PhotoCarousel({
  slides,
  initialIndex = 1,
  className,
}: PhotoCarouselProps) {
  const safeInitialIndex =
    slides.length === 0
      ? 0
      : ((initialIndex % slides.length) + slides.length) % slides.length;

  const [activeIndex, setActiveIndex] = useState(safeInitialIndex);

  if (slides.length === 0) {
    return null;
  }

  const goToPrevious = () => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % slides.length);
  };

  return (
    <div
      className={["flex flex-col gap-5", className].filter(Boolean).join(" ")}
    >
      <div className="hidden gap-4 md:flex md:items-end">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;

          return (
            <motion.article
              key={slide.id}
              layout
              initial={false}
              animate={{
                flex: isActive ? 1.5 : 1,
                opacity: isActive ? 1 : 0.9,
                y: isActive ? 0 : 12,
              }}
              transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={[
                "group relative overflow-hidden rounded-[1.6rem] transition-all duration-300 ease-out",
                isActive
                  ? "h-[32rem] flex-[1.5] shadow-[0_20px_45px_rgba(40,97,129,0.22)]"
                  : "h-[26rem] flex-1 opacity-90",
              ].join(" ")}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={isActive}
                sizes="(min-width: 1024px) 42vw, (min-width: 768px) 32vw, 100vw"
                className="object-cover"
              />
              <motion.div
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0.86,
                }}
                transition={{ duration: 0.3 }}
                className={[
                  "absolute inset-0 bg-gradient-to-t from-[rgba(21,44,61,0.74)] via-[rgba(21,44,61,0.18)] to-transparent",
                  isActive ? "" : "from-[rgba(32,52,64,0.52)]",
                ].join(" ")}
              />
              <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
                <motion.p
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0.92,
                    y: isActive ? 0 : 10,
                  }}
                  transition={{ duration: 0.35 }}
                  className={[
                    "max-w-[16ch] font-heading leading-[1.02] text-balance text-white",
                    isActive ? "text-4xl lg:text-[2.7rem]" : "text-3xl",
                  ].join(" ")}
                >
                  {slide.message}
                </motion.p>
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="md:hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={slides[activeIndex].id}
            initial={{ opacity: 0, x: 32, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -32, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-4/5 overflow-hidden rounded-[1.75rem] shadow-[0_16px_38px_rgba(40,97,129,0.2)]"
          >
            <Image
              src={slides[activeIndex].image}
              alt={slides[activeIndex].alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[rgba(21,44,61,0.74)] via-[rgba(21,44,61,0.22)] to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.28, delay: 0.05 }}
                className="max-w-[14ch] font-heading text-3xl leading-[1.02] text-balance text-white"
              >
                {slides[activeIndex].message}
              </motion.p>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Ir para slide ${index + 1}`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className={[
                "rounded-full transition-all duration-300",
                index === activeIndex
                  ? "h-2 w-10 bg-primary"
                  : "h-2 w-2 bg-primary/20 hover:bg-primary/35",
              ].join(" ")}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <CarouselArrow
            label="Slide anterior"
            direction="left"
            onClick={goToPrevious}
          />
          <CarouselArrow
            label="Próximo slide"
            direction="right"
            onClick={goToNext}
          />
        </div>
      </div>
    </div>
  );
}

type CarouselArrowProps = {
  label: string;
  direction: "left" | "right";
  onClick: () => void;
};

function CarouselArrow({ label, direction, onClick }: CarouselArrowProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/12 bg-surface text-primary transition-colors hover:bg-primary hover:text-surface"
    >
      <span aria-hidden="true" className="text-xl leading-none">
        {direction === "left" ? "←" : "→"}
      </span>
    </button>
  );
}
