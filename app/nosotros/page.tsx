import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroAbout } from "@/components/nosotros/hero-about";
import { HistoryTabs } from "@/components/nosotros/history-tabs";
import { TeamSection } from "@/components/nosotros/team-section";
import { ContactFormSection } from "@/components/nosotros/contact-form-section";
import { StickyCTA } from "@/components/shared/sticky-cta";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce a MacPower IT Solutions: más de 25 años de experiencia en soluciones IT, Apple Business Partner y Centro de Servicio Autorizado Apple en Colombia.",
  alternates: { canonical: "https://www.macpower.com.co/nosotros" },
  openGraph: {
    title: "Nosotros | MacPower IT Solutions",
    description:
      "Más de 25 años de experiencia en soluciones IT empresariales. Apple Business Partner en Colombia.",
    url: "https://www.macpower.com.co/nosotros",
  },
};

export default function NosotrosPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroAbout />
        <HistoryTabs />
        <TeamSection />
        <ContactFormSection />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}
