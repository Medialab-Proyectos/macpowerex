"use client";

import { useEffect, useState, useRef } from "react";
import { Award, Rocket, Globe, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const metricsDisplay = [
  { value: 25, suffix: "+", label: "Años de experiencia", Icon: Award, color: "#2EAFC7" },
  { value: 1000, suffix: "+", label: "Proyectos ejecutados", Icon: Rocket, color: "#00ffe3" },
  { value: 8, suffix: "", label: "Países", Icon: Globe, color: "#FF8A00" },
  { value: 20, suffix: "+", label: "Ciudades en la región", Icon: MapPin, color: "#3b82f6" },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-4xl font-black tracking-tight md:text-5xl">
      <span className="bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-transparent">
        {count.toLocaleString()}{suffix}
      </span>
    </div>
  );
}

export function MetricsSection() {
  return (
    <section className="relative -mt-1 z-10">
      {/* Seamless gradient connector from hero dark to page background */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0a0e1a] to-transparent dark:to-transparent pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-4 lg:px-6 pt-10 pb-16">
        <div className="rounded-3xl bg-card/80 backdrop-blur-xl border border-border/50 p-6 md:p-10 shadow-2xl shadow-black/5 dark:shadow-black/20">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {metricsDisplay.map((metric, i) => (
              <div
                key={metric.label}
                className={cn(
                  "relative text-center group",
                  i < metricsDisplay.length - 1 && "lg:border-r lg:border-border/30"
                )}
              >
                {/* Subtle hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative flex flex-col items-center">
                  <div
                    className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: `${metric.color}15`,
                      color: metric.color,
                    }}
                  >
                    <metric.Icon className="h-5 w-5" />
                  </div>
                  <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                  <p className="mt-1.5 text-xs font-medium text-muted-foreground tracking-wide uppercase">
                    {metric.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
