import type { Metadata } from "next";

import { SITE_CONFIG } from "./constants";

/** Domínio canônico de produção quando env não está definido. */
export const CANONICAL_SITE_ORIGIN = SITE_CONFIG.url;

/** URL pública do site (sem barra final). */
export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : CANONICAL_SITE_ORIGIN);
  return raw.replace(/\/$/, "");
}

/**
 * Indexação: prévia Vercel nunca indexa. Em production, mantém o comportamento
 * atual (indexável) até `NEXT_PUBLIC_ALLOW_INDEX=false` explícito.
 */
export function allowSearchIndexing(): boolean {
  if (process.env.VERCEL_ENV === "preview") return false;
  if (process.env.NEXT_PUBLIC_ALLOW_INDEX === "false") return false;
  if (process.env.NEXT_PUBLIC_ALLOW_INDEX === "true") return true;
  return true;
}

export function siteRobots(): NonNullable<Metadata["robots"]> {
  const index = allowSearchIndexing();
  return {
    index,
    follow: index,
    googleBot: { index, follow: index },
  };
}

export function organizationSchemaId(baseUrl = getSiteUrl()): string {
  return `${baseUrl}/#organization`;
}

export function websiteSchemaId(baseUrl = getSiteUrl()): string {
  return `${baseUrl}/#website`;
}

export function bakerySchemaId(baseUrl = getSiteUrl()): string {
  return `${baseUrl}/#bakery`;
}

/** Verificação de propriedade (Google, Bing, Yandex) — só via env. */
export function siteVerification(): Metadata["verification"] {
  const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  const bing = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;
  const yandex = process.env.NEXT_PUBLIC_YANDEX_SITE_VERIFICATION;
  if (!google && !bing && !yandex) return undefined;
  const verification: Metadata["verification"] = {};
  if (google) verification.google = google;
  if (yandex) verification.yandex = yandex;
  if (bing) {
    verification.other = { ...(verification.other ?? {}), "msvalidate.01": bing };
  }
  return verification;
}