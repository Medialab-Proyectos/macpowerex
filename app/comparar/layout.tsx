import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Comparar productos Apple",
  description:
    "Compara especificaciones de Mac, iPad, iPhone y Apple Watch. Encuentra el producto ideal para tu empresa con MacPower IT Solutions.",
  alternates: { canonical: "https://www.macpower.com.co/comparar" },
  openGraph: {
    title: "Comparar productos Apple | MacPower IT Solutions",
    description:
      "Herramienta de comparación de productos Apple para empresas.",
    url: "https://www.macpower.com.co/comparar",
  },
};

export default function CompararLayout({ children }: { children: React.ReactNode }) {
  return children;
}
