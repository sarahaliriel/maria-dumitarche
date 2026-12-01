import type { MetadataRoute } from "next";
import { articles, navigation, projects, siteUrl } from "../content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return [
    ...navigation.map(([, path]) => path),
    ...projects.map((item) => "/projetos/" + item.slug),
    ...articles.map((item) => "/conteudos/" + item.slug),
  ].map((path) => ({ url: new URL(path, siteUrl).href }));
}
