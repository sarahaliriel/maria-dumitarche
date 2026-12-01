import type { MetadataRoute } from "next";
import { siteUrl } from "../content/site";

export default function robots(): MetadataRoute.Robots {
  const index = siteUrl && process.env.SITE_INDEXING === "true";
  return {
    rules: { userAgent: "*", ...(index ? { allow: "/" } : { disallow: "/" }) },
    sitemap: index ? new URL("/sitemap.xml", siteUrl).href : undefined,
  };
}
