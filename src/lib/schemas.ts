// Structured Data for SEO
export const charterPageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Private Jet Charter Services",
  "provider": {
    "@type": "Organization",
    "name": "Fly Via Jets",
    "url": "https://flyviajets.com",
  },
  "serviceType": "Private Jet Charter",
  "areaServed": "Worldwide",
  "description": "Elite private jet charter services offering luxury aircraft rental with 24/7 availability. From light jets to VIP airliners.",
  "offers": {
    "@type": "AggregateOffer",
    "availability": "https://schema.org/InStock",
    "priceCurrency": "USD",
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "250",
  },
}

export const aircraftSchema = (aircraft: {
  name: string
  description: string
  passengers: number
  range: number
  speed: number
  image: string
}) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  "name": aircraft.name,
  "description": aircraft.description,
  "image": aircraft.image,
  "offers": {
    "@type": "Offer",
    "availability": "https://schema.org/InStock",
    "priceCurrency": "USD",
  },
  "additionalProperty": [
    {
      "@type": "PropertyValue",
      "name": "Passengers",
      "value": aircraft.passengers,
    },
    {
      "@type": "PropertyValue",
      "name": "Range",
      "value": `${aircraft.range} nautical miles`,
    },
    {
      "@type": "PropertyValue",
      "name": "Speed",
      "value": `${aircraft.speed} knots`,
    },
  ],
})
