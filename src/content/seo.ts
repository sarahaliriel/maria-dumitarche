import type { Metadata } from "next";
import { siteUrl } from "./site";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image = "/images/hero.webp",
): Metadata {
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: siteUrl ? { canonical: path } : undefined,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "pt_BR",
      siteName: "GT Projeto",
      ...(siteUrl ? { url: path, images: [image] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(siteUrl ? { images: [image] } : {}),
    },
  };
}
