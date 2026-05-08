import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/home/hero-section";
import { MetricsSection } from "@/components/home/metrics-section";
import { SolutionsSection } from "@/components/home/solutions-section";
import { ApplePartnerSection } from "@/components/home/apple-partner-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { PartnersSection } from "@/components/home/partners-section";
import { EventsSection } from "@/components/home/events-section";
import { BlogSection } from "@/components/home/blog-section";
import { ContactFormSection } from "@/components/nosotros/contact-form-section";
import { StickyCTA } from "@/components/shared/sticky-cta";

export const metadata: Metadata = {
  title: "MacPower IT Solutions | Apple Business Partner Colombia",
  description:
    "Soluciones IT empresariales, ecosistema Apple, ciberseguridad, infraestructura y servicio técnico certificado. Apple Business Partner y Centro de Servicio Autorizado en Colombia.",
  alternates: { canonical: "https://www.macpower.com.co" },
  openGraph: {
    title: "MacPower IT Solutions | Apple Business Partner Colombia",
    description:
      "Soluciones IT empresariales, ecosistema Apple, ciberseguridad e infraestructura. Apple Business Partner en Colombia.",
    url: "https://www.macpower.com.co",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <MetricsSection />
        <SolutionsSection />
        <ApplePartnerSection />
        <PartnersSection />
        <EventsSection />
        <ContactFormSection />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}
