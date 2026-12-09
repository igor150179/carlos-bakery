import { getPathname } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { BUDDYS_CLUB_ENABLED, STORY_ENABLED } from "@/lib/feature-flags";
import { SITE_CONFIG } from "@/lib/constants";
import { getSiteUrl } from "@/lib/site";

const PUBLIC_PAGES: Array<{
  href: "/" | "/cardapio" | "/bolos-personalizados" | "/a-historia" | "/lojas" | "/buddys-club" | "/contato";
  label: string;
  enabled?: boolean;
}> = [
  { href: "/", label: "Home — Carlo's Bakery Brasil" },
  { href: "/cardapio", label: "Cardápio (PT) / Menu (EN)" },
  { href: "/bolos-personalizados", label: "Bolos personalizados" },
  { href: "/a-historia", label: "História da marca", enabled: STORY_ENABLED },
  { href: "/lojas", label: "Lojas em São Paulo" },
  { href: "/buddys-club", label: "Buddy's Club (programa de fidelidade)", enabled: BUDDYS_CLUB_ENABLED },
  { href: "/contato", label: "Contato" },
];

export function GET() {
  const base = getSiteUrl();
  const lines = [
    "# Carlo's Bakery Brasil",
    "",
    `> ${SITE_CONFIG.description}`,
    "> Primary language: Portuguese (pt-BR). English and Italian mirrors available.",
    "> Official franchise of Buddy Valastro (Cake Boss) in Brazil — retail bakeries in São Paulo.",
    "",
    "## Canonical site",
    base,
    "",
    "## Key pages (Portuguese URLs)",
  ];

  for (const page of PUBLIC_PAGES) {
    if (page.enabled === false) continue;
    const path = getPathname({ locale: "pt", href: page.href });
    lines.push(`- ${page.label}: ${base}${path}`);
  }

  lines.push("", "## Language mirrors");
  for (const locale of routing.locales) {
    if (locale === "pt") continue;
    const label = locale === "en" ? "English" : "Italian";
    const homePath = getPathname({ locale, href: "/" });
    const menuPath = getPathname({ locale, href: "/cardapio" });
    lines.push(`- ${label} home: ${base}${homePath}`);
    lines.push(`  Menu: ${base}${menuPath}`);
  }

  lines.push(
    "",
    "## Structured data",
    "JSON-LD: Organization, WebSite, Bakery (home), per-store Bakery on /lojas, FAQ on selected pages.",
    "",
    "## Sitemap",
    `${base}/sitemap.xml`,
    "",
    "## Official profiles",
    ...Object.values(SITE_CONFIG.social).map((url) => `- ${url}`),
  );

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}