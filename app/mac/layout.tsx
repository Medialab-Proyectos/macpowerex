import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Productos Apple",
  description:
    "Explora Mac, iPad, iPhone y Apple Watch para empresas. MacPower IT Solutions, Apple Business Partner en Colombia.",
  alternates: { canonical: "https://www.macpower.com.co/mac" },
  openGraph: {
    title: "Productos Apple | MacPower IT Solutions",
    description:
      "Catálogo de productos Apple para empresas. Mac, iPad, iPhone y Apple Watch con soporte certificado.",
    url: "https://www.macpower.com.co/mac",
  },
};

export default function MacLayout({ children }: { children: React.ReactNode }) {
  return children;
}
