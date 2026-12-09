import type { MetadataRoute } from "next";

import { getPathname } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { BUDDYS_CLUB_ENABLED, STORY_ENABLED } from "@/lib/feature-flags";
import { getSiteUrl } from "@/lib/site";

const LANGUAGE_KEYS = {
  pt: "pt-BR",
  en: "en-US",
  it: "it-IT",
} as const;

type SitemapRoute = {
  href: "/" | "/cardapio" | "/bolos-personalizados" | "/a-historia" | "/lojas" | "/buddys-club" | "/contato";
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
};

const ROUTES: SitemapRoute[] = [
  { href: "/", priority: 1.0, changeFrequency: "weekly" },
  { href: "/cardapio", priority: 0.9, changeFrequency: "weekly" },
  { href: "/bolos-personalizados", priority: 0.9, changeFrequency: "monthly" },
  ...(STORY_ENABLED
    ? [{ href: "/a-historia" as const, priority: 0.7, changeFrequency: "yearly" as const }]
    : []),
  { href: "/lojas", priority: 0.8, changeFrequency: "monthly" },
  ...(BUDDYS_CLUB_ENABLED
    ? [{ href: "/buddys-club" as const, priority: 0.8, changeFrequency: "monthly" as const }]
    : []),
  { href: "/contato", priority: 0.6, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const now = new Date();
  const locales = routing.locales;

  return locales.flatMap((locale) =>
    ROUTES.map((route) => {
      const path = getPathname({ locale, href: route.href });
      const defaultPath = getPathname({
        locale: routing.defaultLocale,
        href: route.href,
      });

      return {
        url: `${baseUrl}${path}`,
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: {
          languages: {
            ...Object.fromEntries(
              locales.map((item) => [
                LANGUAGE_KEYS[item],
                `${baseUrl}${getPathname({ locale: item, href: route.href })}`,
              ]),
            ),
            "x-default": `${baseUrl}${defaultPath}`,
          },
        },
      };
    }),
  );
}