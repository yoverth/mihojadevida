"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import leftPortrait from "../images/mifoto2.jpg";
import rightPortrait from "../images/mifotoringh.jpg";

interface PortraitProps {
  blend: number;
  isMobile?: boolean;
}

const AUTO_ADVANCE_MS = 4000;
const SWIPE_OFFSET_PX = 40;
const SWIPE_VELOCITY_PX = 300;
const SLIDE_EASE = [0.22, 1, 0.36, 1] as const;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0.45,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? "-100%" : "100%",
    opacity: 0.45,
  }),
};

export default function Portrait({ blend, isMobile = false }: PortraitProps) {
  const { lang } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [isPaused, setIsPaused] = useState(false);

  const leftBoundary = Number((100 - blend).toFixed(2));
  const leftClip = `polygon(0 0, ${leftBoundary}% 0, ${leftBoundary}% 100%, 0 100%)`;
  const rightClip = `polygon(${leftBoundary}% 0, 100% 0, 100% 100%, ${leftBoundary}% 100%)`;

  const altText =
    lang === "es"
      ? {
          left: "Yoverth Preciado — Retrato estudio",
          right: "Yoverth Preciado — Retrato frontal",
          carouselLabel: "Carrusel de retratos",
          prevAria: "Foto anterior",
          nextAria: "Siguiente foto",
          dotAria: (n: number) => `Ver foto ${n}`,
        }
      : {
          left: "Yoverth Preciado — Studio portrait",
          right: "Yoverth Preciado — Front portrait",
          carouselLabel: "Portrait carousel",
          prevAria: "Previous photo",
          nextAria: "Next photo",
          dotAria: (n: number) => `Show photo ${n}`,
        };

  const slides = [
    { src: rightPortrait, alt: altText.right },
    { src: leftPortrait, alt: altText.left },
  ];

  const stepSlide = useCallback(
    (delta: number) => {
      setSlide(([prev]) => [
        (prev + delta + slides.length) % slides.length,
        delta >= 0 ? 1 : -1,
      ]);
    },
    [slides.length]
  );

  const goToSlide = (targetIndex: number) => {
    setSlide(([prev]) => {
      if (targetIndex === prev) return [prev, 1];
      return [targetIndex, targetIndex > prev ? 1 : -1];
    });
  };

  useEffect(() => {
    if (!isMobile || shouldReduceMotion || isPaused) return;
    const timer = window.setInterval(() => {
      stepSlide(1);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex, isMobile, isPaused, shouldReduceMotion, stepSlide]);

  const currentSlide = slides[activeIndex];

  return (
    <div
      className="relative mx-auto w-full max-w-[260px] h-[340px] sm:max-w-none sm:w-[320px] sm:h-[440px] md:w-[340px] md:h-[470px] lg:w-[400px] lg:h-[540px] overflow-hidden rounded-2xl"
      style={{
        filter:
          "drop-shadow(0 25px 50px rgba(2, 6, 23, 0.7)) drop-shadow(0 12px 28px rgba(30, 41, 59, 0.5))",
      }}
    >
      {/* Mobile & touch carousel view */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={altText.carouselLabel}
        className={isMobile ? "absolute inset-0 select-none" : "absolute inset-0 md:hidden select-none"}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        onTouchCancel={() => setIsPaused(false)}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={activeIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: shouldReduceMotion ? 0 : 0.45,
              ease: SLIDE_EASE,
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragStart={() => setIsPaused(true)}
            onDragEnd={(_, info) => {
              setIsPaused(false);
              if (
                info.offset.x < -SWIPE_OFFSET_PX ||
                info.velocity.x < -SWIPE_VELOCITY_PX
              ) {
                stepSlide(1);
              } else if (
                info.offset.x > SWIPE_OFFSET_PX ||
                info.velocity.x > SWIPE_VELOCITY_PX
              ) {
                stepSlide(-1);
              }
            }}
            className="absolute inset-0 touch-pan-y cursor-grab active:cursor-grabbing"
          >
            <Image
              src={currentSlide.src}
              alt={currentSlide.alt}
              fill
              priority
              draggable={false}
              sizes="(max-width: 767px) 280px, 420px"
              className="object-cover"
              style={{ objectPosition: "50% 15%" }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Bottom subtle gradient for control legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 to-transparent"
        />

        <button
          type="button"
          onClick={() => stepSlide(-1)}
          aria-label={altText.prevAria}
          className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-bg/55 text-ink/90 backdrop-blur-sm transition-colors hover:bg-bg/80 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentUx"
        >
          <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => stepSlide(1)}
          aria-label={altText.nextAria}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-bg/55 text-ink/90 backdrop-blur-sm transition-colors hover:bg-bg/80 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentDev"
        >
          <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
        </button>

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 rounded-full border border-white/15 bg-bg/55 px-2.5 py-1.5 backdrop-blur-sm">
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.alt}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={altText.dotAria(idx + 1)}
                aria-current={isActive ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentDev ${
                  isActive
                    ? "w-5 bg-gradient-to-r from-accentUx to-accentDev"
                    : "w-1.5 bg-ink/45 hover:bg-ink/75"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Desktop left layer */}
      <div
        className={isMobile ? "hidden" : "absolute inset-0 hidden md:block"}
        style={{ clipPath: leftClip }}
      >
        <Image
          src={leftPortrait}
          alt={altText.left}
          fill
          priority
          sizes="(min-width: 768px) 420px"
          className="object-cover"
          style={{ objectPosition: "50% 15%" }}
        />
      </div>

      {/* Desktop right layer */}
      <div
        className={isMobile ? "hidden" : "absolute inset-0 hidden md:block"}
        style={{ clipPath: rightClip }}
      >
        <Image
          src={rightPortrait}
          alt={altText.right}
          fill
          priority
          sizes="(min-width: 768px) 420px"
          className="object-cover"
          style={{ objectPosition: "50% 15%" }}
        />
      </div>
    </div>
  );
}
