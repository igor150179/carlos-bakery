import type { Metadata } from "next";
import type { getTranslations } from "next-intl/server";

import { getPathname } from "@/i18n/routing";
import { routing } from "@/i18n/routing";

import { SITE_CONFIG } from "./constants";
import { getSiteUrl, siteRobots, siteVerification } from "./site";

export type SeoPageKey =
  | "home"
  | "menu"
  | "customCakes"
  | "story"
  | "stores"
  | "buddysClub"
  | "contact";

export const SEO_PAGE_HREFS = {
  home: "/",
  menu: "/cardapio",
  customCakes: "/bolos-personalizados",
  story: "/a-historia",
  stores: "/lojas",
  buddysClub: "/buddys-club",
  contact: "/contato",
} as const satisfies Record<SeoPageKey, keyof typeof routing.pathnames | "/">;

/** @deprecated Use `SEO_PAGE_HREFS` — slugs sem prefixo de locale. */
export const PAGE_PATHS: Record<SeoPageKey, string> = {
  home: "",
  menu: "cardapio",
  customCakes: "bolos-personalizados",
  story: "a-historia",
  stores: "lojas",
  buddysClub: "buddys-club",
  contact: "contato",
};

const LOCALE_OG: Record<string, string> = {
  pt: "pt_BR",
  en: "en_US",
  it: "it_IT",
};

const LANGUAGE_KEYS: Record<string, string> = {
  pt: "pt-BR",
  en: "en-US",
  it: "it-IT",
};

type Translator = Awaited<ReturnType<typeof getTranslations>>;

export function localizedUrl(locale: string, page: SeoPageKey) {
  const href = SEO_PAGE_HREFS[page];
  const path = getPathname({ locale, href });
  return `${getSiteUrl()}${path}`;
}

export function buildPageMetadata({
  locale,
  page,
  t,
}: {
  locale: string;
  page: SeoPageKey;
  t: Translator;
}): Metadata {
  const url = localizedUrl(locale, page);
  const imageUrl = `/opengraph-image?locale=${locale}&page=${page}`;
  const languageAlternates = Object.fromEntries(
    routing.locales.map((item) => [
      LANGUAGE_KEYS[item],
      localizedUrl(item, page),
    ]),
  );

  return {
    metadataBase: new URL(getSiteUrl()),
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
    robots: siteRobots(),
    verification: siteVerification(),
    openGraph: {
      title: t("og.title"),
      description: t("og.description"),
      url,
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: t("og.imageAlt"),
        },
      ],
      locale: LOCALE_OG[locale] ?? "pt_BR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t("og.title"),
      description: t("og.description"),
      images: [imageUrl],
    },
    alternates: {
      canonical: url,
      languages: {
        ...languageAlternates,
        "x-default": localizedUrl(routing.defaultLocale, page),
      },
    },
  };
}