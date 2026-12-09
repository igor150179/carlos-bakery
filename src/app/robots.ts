import type { MetadataRoute } from "next";

import { allowSearchIndexing, getSiteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const base = getSiteUrl();
  const disallowPaths = ["/api/", "/admin/", "/_next/"];

  if (!allowSearchIndexing()) {
    return {
      rules: [
        { userAgent: "*", disallow: "/" },
        { userAgent: "OAI-SearchBot", allow: "/" },
        { userAgent: "GPTBot", disallow: "/" },
        { userAgent: "Google-Extended", disallow: "/" },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: disallowPaths,
      },
      { userAgent: "GPTBot", disallow: "/" },
      { userAgent: "Google-Extended", disallow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}