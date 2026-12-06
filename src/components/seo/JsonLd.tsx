import { founder, site } from "@/lib/content";

/** schema.org EducationalOrganization. Only confirmed facts: no hours, prices, ratings or coordinates. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: site.fullName,
    alternateName: site.name,
    url: site.url,
    description: site.description,
    telephone: site.phoneE164,
    areaServed: { "@type": "City", name: site.city },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressCountry: "IN",
    },
    sameAs: [site.instagram],
    founder: { "@type": "Person", name: founder.name, sameAs: [founder.linkedin] },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
