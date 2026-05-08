"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const AUTOPLAY_MS = 7000;

const slides = [
  {
    id: 1,
    badge: "Soluciones IT",
    image: "/images/hero-it-solutions.png",
    titleBefore: "Tecnología que impulsa",
    titleAccent: "tu negocio",
    subtitle:
      "Soluciones IT con continuidad, seguridad y rendimiento para organizaciones que no se detienen.",
    cta: {
      primary: "Solicitar cotización",
      primaryHref: "#contacto",
      secondary: null as string | null,
      secondaryHref: null as string | null,
    },
  },
  {
    id: 2,
    badge: "Apple Business Partner",
    image: "/images/hero-apple-ecosystem.png",
    titleBefore: "Ecosistema Apple",
    titleAccent: "para tu empresa",
    subtitle:
      "Apple Business Partner y Centro de Servicio Autorizado en Colombia con estándares técnicos oficiales.",
    cta: {
      primary: "Soluciones Apple",
      primaryHref: "/mac-para-empresas",
      secondary: "Conocer más",
      secondaryHref: "/mac",
    },
  },
  {
    id: 3,
    badge: "Centro de Servicio Autorizado",
    image: "/images/hero-labpower-service.png",
    titleBefore: "Servicio técnico",
    titleAccent: "certificado Apple",
    subtitle:
      "Soporte especializado, repuestos originales y garantías extendidas bajo estándares oficiales.",
    cta: {
      primary: "Explorar LabPower",
      primaryHref: "/labpower",
      secondary: "Agendar servicio",
      secondaryHref: "#contacto",
    },
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [progress, setProgress] = useState(0);
  const [textVisible, setTextVisible] = useState(true);

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const progressRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  /* ---- prefers-reduced-motion ---- */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReducedMotion(true);
      setIsPlaying(false);
    }
    const handler = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) setIsPlaying(false);
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  /* ---- progress bar + autoplay ---- */
  useEffect(() => {
    if (!isPlaying) {
      if (progressRef.current) cancelAnimationFrame(progressRef.current);
      return;
    }

    startTimeRef.current = Date.now();
    setProgress(0);

    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min(elapsed / AUTOPLAY_MS, 1);
      setProgress(pct);

      if (pct >= 1) {
        setCurrent((prev) => (prev + 1) % slides.length);
        startTimeRef.current = Date.now();
        setProgress(0);
      }
      progressRef.current = requestAnimationFrame(tick);
    };

    progressRef.current = requestAnimationFrame(tick);
    return () => {
      if (progressRef.current) cancelAnimationFrame(progressRef.current);
    };
  }, [isPlaying, current]);

  /* ---- text stagger animation on slide change ---- */
  useEffect(() => {
    setTextVisible(false);
    const timer = setTimeout(() => setTextVisible(true), 100);
    return () => clearTimeout(timer);
  }, [current]);

  /* ---- navigation helpers ---- */
  const goTo = useCallback((idx: number) => {
    setCurrent(idx);
    setIsPlaying(false);
    setProgress(0);
  }, []);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
    setIsPlaying(false);
    setProgress(0);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    setIsPlaying(false);
    setProgress(0);
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((p) => !p);
  }, []);

  /* ---- swipe ---- */
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev();
    }
  };

  /* ---- keyboard ---- */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  const slide = slides[current];
  const transition = reducedMotion ? "duration-0" : "duration-1000";
  const microTransition = reducedMotion ? "" : "transition-all duration-300";

  return (
    <section
      className="relative overflow-hidden bg-[#0a0e1a] min-h-[85svh] md:min-h-[92svh] flex items-end"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label="Servicios principales de MacPower"
      tabIndex={0}
    >
      {/* ============================================================ */}
      {/*  Background images with Ken Burns effect                      */}
      {/* ============================================================ */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={cn(
              "absolute inset-0 transition-opacity",
              transition,
              i === current ? "opacity-100" : "opacity-0"
            )}
            aria-hidden={i !== current}
          >
            <div
              className={cn(
                "absolute inset-0",
                !reducedMotion && i === current && "animate-ken-burns"
              )}
            >
              <Image
                src={s.image}
                alt=""
                fill
                className="object-cover object-center"
                priority={i === 0}
                sizes="100vw"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Cinematic gradient overlay - deeper, more dramatic */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        {/* Bottom-to-top heavy gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a] via-[#0a0e1a]/60 via-35% to-transparent" />
        {/* Left side gradient for text panel */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a]/80 via-transparent via-60% to-transparent" />
        {/* Subtle top gradient for header blend */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a]/40 via-transparent via-20% to-transparent" />
      </div>

      {/* Ambient glow effect */}
      <div className="pointer-events-none absolute inset-0 z-[2]">
        <div
          className={cn(
            "absolute -bottom-32 -left-32 h-96 w-96 rounded-full blur-[120px] transition-opacity duration-1000",
            "bg-[#2EAFC7]/20",
            current === 0 ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          className={cn(
            "absolute -bottom-32 -left-32 h-96 w-96 rounded-full blur-[120px] transition-opacity duration-1000",
            "bg-[#00ffe3]/15",
            current === 1 ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          className={cn(
            "absolute -bottom-32 -left-32 h-96 w-96 rounded-full blur-[120px] transition-opacity duration-1000",
            "bg-[#3b82f6]/20",
            current === 2 ? "opacity-100" : "opacity-0"
          )}
        />
      </div>

      {/* ============================================================ */}
      {/*  Content layer                                               */}
      {/* ============================================================ */}
      <div className="relative z-10 w-full pb-10 pt-44 sm:pb-14 sm:pt-52 md:pb-16 md:pt-60 lg:pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Content area — no glass panel, just clean typography */}
          <div className="relative max-w-2xl lg:max-w-3xl">
            {/* Slides content with stagger animation */}
            <div className="relative min-h-[260px] sm:min-h-[240px] md:min-h-[270px]">
              {slides.map((s, i) => (
                <div
                  key={s.id}
                  className={cn(
                    "transition-all",
                    transition,
                    i === current
                      ? "opacity-100 translate-y-0 relative z-10"
                      : "opacity-0 translate-y-4 absolute inset-0 z-0 invisible"
                  )}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Slide ${i + 1} de ${slides.length}`}
                  aria-hidden={i !== current}
                >
                  {/* Badge with glow */}
                  <span
                    className={cn(
                      "inline-flex items-center gap-2 mb-5 px-4 py-1.5 text-xs font-bold tracking-widest uppercase",
                      "rounded-full border border-[#2EAFC7]/25 bg-[#2EAFC7]/8 text-[#2EAFC7]",
                      "shadow-[0_0_20px_rgba(46,175,199,0.15)]",
                      "select-none",
                      "transform transition-all duration-700 delay-100",
                      textVisible && i === current
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-3"
                    )}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2EAFC7] animate-pulse" />
                    {s.badge}
                  </span>

                  {/* Title with stagger */}
                  {i === current ? (
                    <h1
                      className={cn(
                        "mb-5 text-4xl font-black leading-[1.05] text-white sm:text-5xl md:text-6xl lg:text-7xl text-balance",
                        "transform transition-all duration-700 delay-200",
                        textVisible
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-4"
                      )}
                    >
                      {s.titleBefore}
                      <br className="hidden sm:block" />{" "}
                      <span className="bg-gradient-to-r from-[#2EAFC7] via-[#00ffe3] to-[#2EAFC7] bg-clip-text text-transparent">
                        {s.titleAccent}
                      </span>
                    </h1>
                  ) : (
                    <p
                      className={cn(
                        "mb-5 text-4xl font-black leading-[1.05] text-white sm:text-5xl md:text-6xl lg:text-7xl text-balance",
                        "transform transition-all duration-700 delay-200",
                        textVisible
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-4"
                      )}
                    >
                      {s.titleBefore}
                      <br className="hidden sm:block" />{" "}
                      <span className="bg-gradient-to-r from-[#2EAFC7] via-[#00ffe3] to-[#2EAFC7] bg-clip-text text-transparent">
                        {s.titleAccent}
                      </span>
                    </p>
                  )}

                  {/* Subtitle with stagger */}
                  <p
                    className={cn(
                      "mb-8 text-base text-white/60 sm:text-lg leading-relaxed max-w-lg text-pretty",
                      "transform transition-all duration-700 delay-300",
                      textVisible && i === current
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4"
                    )}
                  >
                    {s.subtitle}
                  </p>
                </div>
              ))}
            </div>

            {/* CTAs with stagger */}
            <div
              className={cn(
                "flex flex-wrap items-center gap-3 sm:gap-4",
                "transform transition-all duration-700 delay-[400ms]",
                textVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              )}
            >
              <Button
                size="lg"
                className={cn(
                  "relative bg-gradient-to-r from-[#2EAFC7] to-[#00ffe3] text-[#0a0e1a] font-bold border-0",
                  "shadow-[0_0_30px_rgba(46,175,199,0.3)] hover:shadow-[0_0_40px_rgba(46,175,199,0.5)]",
                  "hover:-translate-y-0.5 active:translate-y-0",
                  "text-sm sm:text-base px-6 sm:px-8 h-11 sm:h-12",
                  microTransition
                )}
                asChild
              >
                <Link href={slide.cta.primaryHref || "#"}>
                  {slide.cta.primary}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              {slide.cta.secondary && slide.cta.secondaryHref && (
                <Button
                  size="lg"
                  variant="outline"
                  className={cn(
                    "border-white/15 text-white bg-white/[0.04] backdrop-blur-sm",
                    "hover:bg-white/[0.1] hover:border-white/25",
                    "hover:-translate-y-0.5 active:translate-y-0",
                    "text-sm sm:text-base px-6 sm:px-8 h-11 sm:h-12",
                    microTransition
                  )}
                  asChild
                >
                  <Link href={slide.cta.secondaryHref}>
                    {slide.cta.secondary}
                  </Link>
                </Button>
              )}
            </div>
          </div>

          {/* ======================================================== */}
          {/*  Controls row — minimal, elegant                          */}
          {/* ======================================================== */}
          <div className="mt-10 flex items-center gap-5">
            {/* Slide counter */}
            <div className="flex items-center gap-2 text-sm font-mono text-white/40 select-none">
              <span className="text-white font-semibold tabular-nums">
                {String(current + 1).padStart(2, "0")}
              </span>
              <span className="text-white/20">/</span>
              <span className="tabular-nums">
                {String(slides.length).padStart(2, "0")}
              </span>
            </div>

            {/* Progress bars */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Navegacion de slides">
              {slides.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Ir a slide ${i + 1}`}
                  onClick={() => goTo(i)}
                  className={cn(
                    "relative h-10 flex items-center cursor-pointer group",
                    i === current ? "w-20 sm:w-28" : "w-8 sm:w-10",
                    microTransition
                  )}
                >
                  {/* Track */}
                  <span className="block h-[2px] w-full rounded-full bg-white/10 overflow-hidden">
                    {i === current && (
                      <span
                        className="block h-full rounded-full bg-gradient-to-r from-[#2EAFC7] to-[#00ffe3]"
                        style={{
                          width: `${isPlaying ? progress * 100 : 100}%`,
                          transition: reducedMotion ? "none" : undefined,
                        }}
                      />
                    )}
                    {i < current && (
                      <span className="block h-full w-full rounded-full bg-[#2EAFC7]/40" />
                    )}
                  </span>
                </button>
              ))}
            </div>

            {/* Nav buttons */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={prev}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full cursor-pointer",
                  "border border-white/10 bg-white/[0.04] text-white/60 backdrop-blur-sm",
                  "hover:border-[#2EAFC7]/40 hover:bg-[#2EAFC7]/10 hover:text-white hover:scale-105 active:scale-100",
                  microTransition
                )}
                aria-label="Slide anterior"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={next}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full cursor-pointer",
                  "border border-white/10 bg-white/[0.04] text-white/60 backdrop-blur-sm",
                  "hover:border-[#2EAFC7]/40 hover:bg-[#2EAFC7]/10 hover:text-white hover:scale-105 active:scale-100",
                  microTransition
                )}
                aria-label="Siguiente slide"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                onClick={togglePlay}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full cursor-pointer",
                  "border border-white/10 bg-white/[0.04] text-white/60 backdrop-blur-sm",
                  "hover:border-[#2EAFC7]/40 hover:bg-[#2EAFC7]/10 hover:text-white hover:scale-105 active:scale-100",
                  microTransition
                )}
                aria-label={isPlaying ? "Pausar carrusel" : "Reproducir carrusel"}
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-white/30">
        <div className="h-8 w-[1px] bg-gradient-to-b from-transparent via-white/20 to-white/40 animate-pulse" />
      </div>
    </section>
  );
}
