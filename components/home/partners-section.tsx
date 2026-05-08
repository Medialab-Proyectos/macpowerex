"use client";

import Image from "next/image";

const partners = [
  { name: "Canon", logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/181x112px%20banner%20aliado%20%2020%201-fUC4zuD6pmJgzV4UMq1CB4gKS60pv8.png" },
  { name: "Cross Identity", logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/181x112px%20banner%20aliad%2025o%20%201-yWyIbIqlWVPaNBtjoTPqjUkEV7ZXc4.png" },
  { name: "Targus", logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/181x112px%20banner%20aliado%20%2021%201-Pxf5hyWHgil9EhHfPbysmGuHhsRrbP.png" },
  { name: "ASUS", logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/181x112px%20banner%20aliado%20%2016_1%201-WgS1h8qBDU1fd6VH47A7gjMBv1b4zI.png" },
  { name: "Aruba", logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/181x112px%20banner%20aliado%20%2016%201-oAhtIUaQNQuUVmgK1PjQiGwWZYh4HX.png" },
  { name: "Comforte", logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/181x112px%20banner%20aliado%20%2024%201-YxbIYmNH66J9RPkLn0TwQzYbgYnsu3.png" },
  { name: "Vertiv", logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/181x112px%20banner%20aliado%20%2026%201-UBqa4ITvcRva2kJj7Y8MqmSSgsMkzh.png" },
  { name: "Hewlett Packard Enterprise", logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/181x112px%20banner%20aliado%20%2028%201-CkByi8T3zSrGLrwVwQ2rlYmVDb2Ebd.png" },
  { name: "Huawei", logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/181x112px%20banner%20aliado%2044%201-9AjgzgKyQSpM6KDWMQx7RQmT9xAzWL.png" },
  { name: "BeyondTrust", logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/181x112px%20banner%20aliado%20%2019%201-RiMvw7qMCUsNz5wazsjE4RlWByucWL.png" },
];

export function PartnersSection() {
  return (
    <section className="relative border-y border-border/50 bg-background py-16 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block mb-3 text-xs font-bold tracking-widest uppercase text-[#2EAFC7]">
            Alianzas estratégicas
          </span>
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            Respaldados por las mejores marcas
          </h2>
        </div>
      </div>

      {/* CSS-only infinite marquee */}
      <div className="relative w-full">
        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-32 z-10 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-32 z-10 bg-gradient-to-l from-background to-transparent" />

        <div className="flex overflow-hidden">
          <div className="animate-marquee flex shrink-0 items-center gap-16 pr-16">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="flex-shrink-0 flex items-center justify-center group"
              >
                <div
                  className="transition-all duration-500 ease-out
                    grayscale opacity-40 dark:brightness-0 dark:invert dark:opacity-40
                    group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 dark:group-hover:brightness-100 dark:group-hover:invert-0"
                >
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={181}
                    height={112}
                    className="h-20 w-auto object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="animate-marquee flex shrink-0 items-center gap-16 pr-16" aria-hidden="true">
            {partners.map((partner) => (
              <div
                key={`dup-${partner.name}`}
                className="flex-shrink-0 flex items-center justify-center group"
              >
                <div
                  className="transition-all duration-500 ease-out
                    grayscale opacity-40 dark:brightness-0 dark:invert dark:opacity-40
                    group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 dark:group-hover:brightness-100 dark:group-hover:invert-0"
                >
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={181}
                    height={112}
                    className="h-20 w-auto object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
