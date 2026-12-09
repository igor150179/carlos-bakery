import { getPathname, routing } from "@/i18n/routing";
import { SITE_CONFIG } from "@/lib/constants";
import { localizedUrl } from "@/lib/seo";
import {
  bakerySchemaId,
  getSiteUrl,
  organizationSchemaId,
  websiteSchemaId,
} from "@/lib/site";

import { JsonLd } from "./JsonLd";

export function OrganizationJsonLd() {
  const base = getSiteUrl();
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": organizationSchemaId(base),
        name: "Carlo's Bakery Brasil",
        alternateName: "Cake Boss Brasil",
        url: base,
        logo: `${base}/logo.png`,
        description:
          "A única Carlo's Bakery fora dos Estados Unidos. Confeitaria italiana de Buddy Valastro em São Paulo desde 2016.",
        foundingDate: "2016-12-07",
        founder: {
          "@type": "Person",
          name: "Buddy Valastro",
          alternateName: "Cake Boss",
        },
        sameAs: [
          SITE_CONFIG.social.instagram,
          SITE_CONFIG.social.facebook,
          SITE_CONFIG.social.tiktok,
          SITE_CONFIG.social.youtube,
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+55-11-99315-0639",
            contactType: "customer service",
            areaServed: "BR",
            availableLanguage: ["Portuguese", "English", "Italian"],
          },
          {
            "@type": "ContactPoint",
            email: "imprensa@carlosbakery.com.br",
            contactType: "press",
          },
        ],
      }}
    />
  );
}

export function WebSiteJsonLd() {
  const base = getSiteUrl();
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": websiteSchemaId(base),
        url: base,
        name: SITE_CONFIG.name,
        description: SITE_CONFIG.description,
        publisher: { "@id": organizationSchemaId(base) },
        inLanguage: ["pt-BR", "en-US", "it-IT"],
      }}
    />
  );
}

export function BakeryJsonLd() {
  const base = getSiteUrl();
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Bakery",
        "@id": bakerySchemaId(base),
        name: "Carlo's Bakery Brasil",
        image: `${base}${SITE_CONFIG.ogImage}`,
        url: base,
        priceRange: "$$",
        servesCuisine: ["Italian", "American"],
        acceptsReservations: false,
        hasMenu: localizedUrl("pt", "menu"),
        parentOrganization: { "@id": organizationSchemaId(base) },
      }}
    />
  );
}

export function BreadcrumbJsonLd({
  locale,
  currentName,
  currentPath,
}: {
  locale: string;
  currentName: string;
  currentPath: string;
}) {
  const homeUrl = localizedUrl(locale, "home");
  const currentUrl = `${getSiteUrl()}${getPathname({
    locale,
    href: currentPath as keyof typeof routing.pathnames,
  })}`;

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: currentName,
            item: currentUrl,
          },
        ],
      }}
    />
  );
}

export function FAQJsonLd({
  items,
}: {
  items: Array<{ question: string; answer: string }>;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }}
    />
  );
}