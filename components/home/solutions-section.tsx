"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cloud, Shield, Laptop, Wrench, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const solutions = [
  {
    id: "apple",
    label: "Apple",
    title: "Soluciones Apple",
    description:
      "Diseñamos, implementamos e integramos el ecosistema Apple para que funcione de forma segura, escalable y alineada a cada entorno operativo.",
    icon: Laptop,
    href: "/mac-para-empresas",
    image: "/images/sol-apple.png",
    benefits: [
      "Despliegue automatizado (Zero-Touch)",
      "Gestión centralizada con MDM",
      "Seguridad nativa y administración eficiente",
      "Soporte especializado Apple",
    ],
    accentFrom: "#00ffe3",
    accentTo: "#00a6d6",
  },
  {
    id: "daas",
    label: "DaaS",
    title: "Soluciones DaaS",
    description:
      "Device as a Service con flexibilidad, seguridad y ahorro de costos, asegurando productividad continua y control total de la operación.",
    icon: Cloud,
    href: "/portafolio/daas",
    image: "/images/sol-daas.png",
    benefits: [
      "Mantenimiento, soporte y renovación incluidos",
      "Gestión integral del ciclo de vida",
      "Costos predecibles y operación sin interrupciones",
    ],
    accentFrom: "#FF8A00",
    accentTo: "#FFB347",
  },
  {
    id: "valor-it",
    label: "Valor IT",
    title: "Soluciones de Valor IT",
    description:
      "Ciberprotección, ciberrecuperación, SOC 24/7 y servicios profesionales especializados que garantizan la continuidad de tu negocio.",
    icon: Shield,
    href: "/portafolio/valor-it",
    image: "/images/sol-valor-it.png",
    benefits: [
      "SOC 24/7 y respuesta en tiempo real",
      "Recuperación ante desastres y protección avanzada",
      "Escalabilidad, bajas latencias y nube accesible",
    ],
    accentFrom: "#00CED1",
    accentTo: "#2EAFC7",
  },
  {
    id: "labpower",
    label: "LabPower",
    title: "LabPower",
    description:
      "Centro de Servicio Autorizado Apple con diagnóstico, reparación autorizada, borrado seguro y gestión de garantías de marca y extendidas.",
    icon: Wrench,
    href: "/labpower",
    image: "/images/sol-labpower.png",
    benefits: [
      "Técnicos certificados y repuestos originales",
      "Garantías extendidas y daño accidental",
      "Procesos seguros y trazables",
    ],
    accentFrom: "#3b82f6",
    accentTo: "#60a5fa",
  },
];

export function SolutionsSection() {
  const [activeId, setActiveId] = useState("apple");
  const active = solutions.find((s) => s.id === activeId)!;

  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        {/* Header row */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-xl">
            <span className="inline-block mb-3 text-xs font-bold tracking-widest uppercase text-[#2EAFC7]">
              Nuestras soluciones
            </span>
            <h2 className="text-3xl font-black text-foreground md:text-4xl leading-[1.1]">
              Soluciones de{" "}
              <span className="bg-gradient-to-r from-[#2EAFC7] to-[#00ffe3] bg-clip-text text-transparent">
                alto impacto
              </span>
            </h2>
          </div>

          {/* Tabs — desktop */}
          <div className="hidden md:flex items-center gap-1 p-1 rounded-2xl bg-card/60 border border-border/40">
            {solutions.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveId(s.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer",
                  activeId === s.id
                    ? "bg-[#2EAFC7]/15 text-[#2EAFC7] shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-card/80"
                )}
              >
                <s.icon className="h-4 w-4" />
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tabs — mobile (horizontal scroll) */}
        <div className="flex md:hidden gap-2 mb-6 overflow-x-auto pb-2 no-scrollbar">
          {solutions.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveId(s.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 cursor-pointer border",
                activeId === s.id
                  ? "border-[#2EAFC7]/30 bg-[#2EAFC7]/10 text-[#2EAFC7]"
                  : "border-border/40 text-muted-foreground hover:text-foreground"
              )}
            >
              <s.icon className="h-4 w-4" />
              {s.label}
            </button>
          ))}
        </div>

        {/* Content panel */}
        <div
          className="relative overflow-hidden rounded-2xl border border-border/40 bg-card/40 dark:bg-card/20"
        >
          {/* Ambient glow */}
          <div
            className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full blur-[100px] transition-all duration-700 pointer-events-none opacity-20"
            style={{ backgroundColor: active.accentFrom }}
          />

          <div className="relative grid lg:grid-cols-2">
            {/* Image side */}
            <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden">
              {solutions.map((s) => (
                <div
                  key={s.id}
                  className={cn(
                    "absolute inset-0 transition-all duration-500",
                    activeId === s.id
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105"
                  )}
                >
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  {/* Overlay for text readability on mobile */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:hidden" />
                </div>
              ))}
              {/* Right edge fade into content on desktop */}
              <div className="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-card/40 dark:from-[hsl(var(--card)/0.2)] to-transparent pointer-events-none" />
            </div>

            {/* Content side */}
            <div className="p-6 lg:p-10 flex flex-col justify-center">
              {solutions.map((s) => (
                <div
                  key={s.id}
                  className={cn(
                    "transition-all duration-400",
                    activeId === s.id
                      ? "opacity-100 translate-y-0 relative"
                      : "opacity-0 translate-y-2 absolute inset-0 pointer-events-none invisible"
                  )}
                >
                  {/* Icon + Title */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: `${s.accentFrom}15`,
                        color: s.accentFrom,
                      }}
                    >
                      <s.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground lg:text-2xl">
                      {s.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed mb-5 text-sm lg:text-base">
                    {s.description}
                  </p>

                  {/* Benefits */}
                  <ul className="space-y-2.5 mb-6">
                    {s.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 mt-0.5"
                          style={{ color: s.accentFrom }}
                        />
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    asChild
                    className="group/btn border-0 font-bold shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                    style={{
                      background: `linear-gradient(135deg, ${s.accentFrom}, ${s.accentTo})`,
                      color: "#0a0e1a",
                      boxShadow: `0 0 25px ${s.accentFrom}25`,
                    }}
                  >
                    <Link href={s.href}>
                      Ver solución
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
