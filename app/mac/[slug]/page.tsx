import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { products, type Product } from "@/lib/data"
import { ProductDetailClient } from "@/components/pdp/product-detail-client"

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = products.find((p) => p.slug === slug)
  if (!product) return {}
  return {
    title: product.name,
    description: `${product.name} — disponible en MacPower IT Solutions. ${product.description?.slice(0, 140) ?? "Apple Business Partner en Colombia."}`,
    alternates: { canonical: `https://www.macpower.com.co/mac/${slug}` },
    openGraph: {
      title: `${product.name} | MacPower IT Solutions`,
      description: product.description?.slice(0, 160) ?? `${product.name} disponible en MacPower.`,
      url: `https://www.macpower.com.co/mac/${slug}`,
      images: product.image ? [{ url: product.image, alt: product.name }] : undefined,
    },
  }
}

function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

function getRelatedProducts(product: Product): Product[] {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProduct(slug)

  if (!product) {
    notFound()
  }

  const relatedProducts = getRelatedProducts(product)

  return <ProductDetailClient product={product} relatedProducts={relatedProducts} />
}
