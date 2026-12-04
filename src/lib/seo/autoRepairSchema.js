export function buildGlobalAutoRepairSchema(businessData) {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${businessData.url}/#business`,
    name: "Bursalı Oto Servis Fethiye",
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
      streetAddress: "Taşyaka Mahallesi, Yeni Sanayi Sitesi, 264. Sokak, No: 1/2",
      addressLocality: "Fethiye",
      addressRegion: "Muğla",
      postalCode: "48300",
      addressCountry: "TR"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 36.6257216,
      longitude: 29.1368531
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:30",
        closes: "19:30"
      }
    ],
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
