"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Calendar, Video, Users, ArrowRight } from "lucide-react";
import { events } from "@/lib/data";
import { cn } from "@/lib/utils";

const typeIcons = {
  webinar: Video,
  evento: Users,
  capacitacion: Calendar,
};

const typeLabels = {
  webinar: "Webinar",
  evento: "Evento presencial",
  capacitacion: "Capacitación",
};

const typeColors = {
  webinar: { bg: "bg-violet-500/10", text: "text-violet-400", border: "border-violet-500/20" },
  evento: { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/20" },
  capacitacion: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/20" },
};

export function EventsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const [translatePx, setTranslatePx] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const gap = 24; // gap-6 = 24px

  const updateLayout = () => {
    const w = window.innerWidth;
    const newItems = w < 768 ? 1 : w < 1024 ? 2 : 3;
    setItemsPerView(newItems);
  };

  useEffect(() => {
    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  const maxIndex = Math.max(0, events.length - itemsPerView);

  // Clamp when itemsPerView changes
  useEffect(() => {
    setActiveIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  // Recalculate translate whenever activeIndex or container size changes
  useEffect(() => {
    if (!carouselRef.current) return;
    const containerWidth = carouselRef.current.offsetWidth;
    const cardWidth = (containerWidth - (itemsPerView - 1) * gap) / itemsPerView;
    setTranslatePx(activeIndex * (cardWidth + gap));
  }, [activeIndex, itemsPerView]);

  const next = () => setActiveIndex((prev) => Math.min(prev + 1, maxIndex));
  const prev = () => setActiveIndex((prev) => Math.max(prev - 1, 0));

  // Card width based on items per view (for first render before ref is measured)
  const cardWidthClass =
    itemsPerView === 1
      ? "w-full"
      : itemsPerView === 2
      ? "w-[calc(50%-12px)]"
      : "w-[calc(33.333%-16px)]";

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        {/* Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-block mb-4 text-xs font-bold tracking-widest uppercase text-[#2EAFC7]">
              Agenda
            </span>
            <h2 className="mb-4 text-4xl font-black text-foreground md:text-5xl leading-[1.1]">
              Próximos eventos
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Espacios diseñados para líderes y equipos de TI donde compartimos tendencias, casos reales y soluciones tecnológicas.
            </p>
          </div>

          {/* Nav buttons — desktop */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={prev}
              disabled={activeIndex === 0}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all hover:border-[#2EAFC7]/50 hover:text-[#2EAFC7] hover:scale-105 disabled:opacity-30 disabled:hover:scale-100 disabled:hover:border-border disabled:hover:text-muted-foreground"
              aria-label="Eventos anteriores"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              disabled={activeIndex >= maxIndex}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all hover:border-[#2EAFC7]/50 hover:text-[#2EAFC7] hover:scale-105 disabled:opacity-30 disabled:hover:scale-100 disabled:hover:border-border disabled:hover:text-muted-foreground"
              aria-label="Siguientes eventos"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Events carousel */}
        <div className="relative">
          <div className="overflow-hidden" ref={carouselRef}>
            <div
              className="flex gap-6 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${translatePx}px)` }}
            >
              {events.map((event) => {
                const TypeIcon = typeIcons[event.type];
                const colors = typeColors[event.type];
                return (
                  <Card
                    key={event.id}
                    className={cn(
                      "flex-shrink-0 overflow-hidden group border-border/30 bg-card/50 hover:border-[#2EAFC7]/30 transition-all duration-500 hover:-translate-y-1",
                      cardWidthClass
                    )}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={event.image || "/placeholder.svg"}
                        alt={event.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                      {/* Date badge — modern pill */}
                      <div className="absolute left-4 bottom-4 rounded-xl bg-white/90 dark:bg-black/80 backdrop-blur-md px-3 py-2 text-center shadow-lg">
                        <p className="text-2xl font-black text-foreground leading-none">{event.day}</p>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-0.5">{event.month}</p>
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <Badge
                        variant="secondary"
                        className={cn(
                          "mb-3 border",
                          colors.bg,
                          colors.text,
                          colors.border
                        )}
                      >
                        <TypeIcon className="mr-1.5 h-3 w-3" />
                        {typeLabels[event.type]}
                      </Badge>
                      <h3 className="font-bold text-foreground line-clamp-2 text-base leading-snug group-hover:text-[#2EAFC7] transition-colors duration-300">
                        {event.title}
                      </h3>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Mobile navigation arrows */}
          <div className="flex md:hidden items-center justify-center gap-2 mt-6">
            <button
              onClick={prev}
              disabled={activeIndex === 0}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-[#2EAFC7]/50 hover:text-[#2EAFC7] disabled:opacity-30"
              aria-label="Eventos anteriores"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              disabled={activeIndex >= maxIndex}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-[#2EAFC7]/50 hover:text-[#2EAFC7] disabled:opacity-30"
              aria-label="Siguientes eventos"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                activeIndex === index
                  ? "w-10 bg-gradient-to-r from-[#2EAFC7] to-[#00ffe3]"
                  : "w-1.5 bg-muted-foreground/20 hover:bg-muted-foreground/40"
              )}
              aria-label={`Ir a grupo ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
