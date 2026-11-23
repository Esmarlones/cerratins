import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const routes = ["", "/servicos", "/cursos", "/sobre", "/contato", "/blog"];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: "2026-11-19",
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
