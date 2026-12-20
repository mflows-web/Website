// JSON-LD structured data (single source of truth, rendered in the root layout).
import { videos } from "@/constants/videos";

export const SITE_URL = "https://merseyflowsband.com";

const sameAs = [
  "https://www.facebook.com/TheMerseyFlows/",
  "https://www.instagram.com/themerseyflowsband/",
  "https://www.youtube.com/@themerseyflows5485",
];

const areaServed = [
  "Runcorn",
  "Widnes",
  "Warrington",
  "Liverpool",
  "Merseyside",
  "Chester",
  "Cheshire",
  "Manchester",
  "North West England",
  "United Kingdom",
].map((name) => ({ "@type": "Place", name }));

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "The Mersey Flows",
      inLanguage: "en-GB",
      publisher: { "@id": `${SITE_URL}/#band` },
    },
    {
      "@type": ["MusicGroup", "EntertainmentBusiness"],
      "@id": `${SITE_URL}/#band`,
      name: "The Mersey Flows",
      alternateName: ["The Mersey Flows Band", "Mersey Flows"],
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/og-image.jpg`,
      image: [`${SITE_URL}/og-image.jpg`, `${SITE_URL}/hero-1920.jpg`],
      description:
        "Britpop and 90s live covers band from Runcorn, Cheshire, playing Oasis, Blur, Pulp, Ocean Colour Scene, Paul Weller and more at weddings, parties, corporate events and venues across North-West England.",
      genre: ["Britpop", "90s", "Indie", "Rock", "Cover band"],
      telephone: "+447454713523",
      email: "themerseyflows@gmail.com",
      priceRange: "££",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Runcorn",
        addressRegion: "Cheshire",
        postalCode: "WA7",
        addressCountry: "GB",
      },
      areaServed,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+447454713523",
        email: "themerseyflows@gmail.com",
        contactType: "booking",
        areaServed: "GB",
        availableLanguage: ["English"],
      },
      sameAs,
      makesOffer: [
        ["Wedding band", "Live Britpop and 90s anthems for wedding receptions and evening do's."],
        ["Corporate event band", "Live band for corporate events, awards nights and company parties."],
        ["Party band", "Britpop band for birthdays, anniversaries and private parties."],
        ["Pub and venue gigs", "2x45 minute sets of Britpop and 90s classics with sound and lighting provided."],
      ].map(([name, description]) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, description, serviceType: "Live music entertainment" },
      })),
      subjectOf: videos.map((v) => ({
        "@type": "VideoObject",
        name: `The Mersey Flows – ${v.title}`,
        embedUrl: `https://www.youtube.com/embed/${v.id}`,
        contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
        thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
      })),
    },
  ],
};
