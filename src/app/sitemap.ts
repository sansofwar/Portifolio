import type { MetadataRoute } from "next";
import { portfolioConfig } from "@/config/portfolio";
import { getApiProjects } from "@/lib/portfolio-api-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const baseUrl = portfolioConfig.siteUrl;

  const projectRoutes: MetadataRoute.Sitemap = getApiProjects().map((project) => ({
    url: `${baseUrl}/projetos/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/sobre`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/api-docs`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    ...projectRoutes,
  ];
}
