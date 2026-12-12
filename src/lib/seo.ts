import { SITE_URL } from "./page-meta";

const NIGERIA = { "@type": "Country", name: "Nigeria" } as const;

/**
 * Site structured data: Bayek, its Integrated Services arm and its
 * Construction arm. Names and email addresses are the public ones on the
 * contact and arm pages. No address, phone, hours or social profiles.
 */
export function bayekJsonLd(): Record<string, unknown> {
  const organization = `${SITE_URL}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organization,
        name: "Bayek",
        url: SITE_URL,
        email: "hi@bayek.org",
        areaServed: NIGERIA,
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/integrated-services#business`,
        name: "Bayek Integrated Services Ltd",
        url: `${SITE_URL}/integrated-services`,
        email: "services@bayek.org",
        areaServed: NIGERIA,
        parentOrganization: { "@id": organization },
      },
      {
        "@type": "GeneralContractor",
        "@id": `${SITE_URL}/construction#business`,
        name: "Bayek Construction",
        url: `${SITE_URL}/construction`,
        email: "construction@bayek.org",
        areaServed: NIGERIA,
        parentOrganization: { "@id": organization },
      },
    ],
  };
}

/** Serialises JSON-LD for a script tag, escaping "<" so it cannot close the tag. */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
