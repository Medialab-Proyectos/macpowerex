export function StructuredData() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.macpower.com.co/#organization",
    "name": "MacPower IT Solutions",
    "url": "https://www.macpower.com.co",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.macpower.com.co/images/macpower-logo-color.svg",
      "width": 200,
      "height": 60
    },
    "sameAs": [
      "https://facebook.com/macpoweritsolutions",
      "https://instagram.com/macpower_itsolutions",
      "https://linkedin.com/company/macpower-it-solutions"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+57-300-123-4567",
      "contactType": "customer service",
      "areaServed": "CO",
      "availableLanguage": ["es", "en"]
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Calle 74 # 15-80, Oficina 101, Edificio Osaka Center",
      "addressLocality": "Bogotá",
      "addressRegion": "DC",
      "postalCode": "110221",
      "addressCountry": "CO"
    },
    "description": "Apple Business Partner y Centro de Servicio Autorizado Apple en Colombia. Soluciones IT empresariales, ciberseguridad e infraestructura."
  }

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.macpower.com.co/#localbusiness",
    "name": "MacPower IT Solutions",
    "url": "https://www.macpower.com.co",
    "telephone": "+57-300-123-4567",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Calle 74 # 15-80, Oficina 101, Edificio Osaka Center",
      "addressLocality": "Bogotá",
      "addressRegion": "DC",
      "postalCode": "110221",
      "addressCountry": "CO"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 4.6583,
      "longitude": -74.0564
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "18:00"
      }
    ],
    "image": "https://www.macpower.com.co/images/macpower-logo-color.svg"
  }

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Inicio",
        "item": "https://www.macpower.com.co"
      }
    ]
  }

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.macpower.com.co/#website",
    "name": "MacPower IT Solutions",
    "url": "https://www.macpower.com.co",
    "publisher": { "@id": "https://www.macpower.com.co/#organization" }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  )
}
