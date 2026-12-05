export function buildGlobalAutoRepairSchema(businessData) {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${businessData.url}/#business`,
    name: businessData.name,
    description: businessData.description,
    url: businessData.url,
    telephone: businessData.telephone,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: businessData.telephone,
        contactType: "customer service",
        areaServed: "TR",
        availableLanguage: ["Turkish", "English", "Russian", "Ukrainian", "Arabic"]
      },
      {
        "@type": "ContactPoint",
        telephone: businessData.telephoneSecondary,
        contactType: "customer service",
        areaServed: "TR",
        availableLanguage: ["Turkish", "English", "Russian", "Ukrainian", "Arabic"]
      },
      {
        "@type": "ContactPoint",
        telephone: businessData.telephoneLandline,
        contactType: "customer service",
        areaServed: "TR",
        availableLanguage: ["Turkish", "English", "Russian", "Ukrainian", "Arabic"]
      }
    ],
    image: businessData.image,
    priceRange: "₺₺",
    address: {
      "@type": "PostalAddress",
      ...businessData.address
    },
    openingHours: businessData.openingHours,
    geo: {
      "@type": "GeoCoordinates",
      latitude: 36.6257216,
      longitude: 29.1368531
    },
    openingHoursSpecification: businessData.openingHoursSpecification.map((spec) => ({
      "@type": "OpeningHoursSpecification",
      ...spec
    })),
    areaServed: [
      { "@type": "City", name: "Fethiye" },
      { "@type": "City", name: "Göcek" },
      { "@type": "City", name: "Ölüdeniz" },
      { "@type": "City", name: "Seydikemer" },
      { "@type": "City", name: "Ortaca" },
      { "@type": "City", name: "Dalaman" },
      { "@type": "City", name: "Kaş" },
      { "@type": "City", name: "Kalkan" }
    ],
    knowsLanguage: ["tr", "en", "ru", "uk", "ar"],
    hasMap: businessData.hasMap,
    sameAs: [
      businessData.hasMap,
      "https://www.instagram.com/bursaliotoserviss"
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Hizmetler",
      itemListElement: businessData.makesOffer.map(offer => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: offer.name, description: offer.description }
      }))
    }
  };
}
