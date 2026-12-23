import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/profile";
import { featuredProjects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...featuredProjects.map(({ slug }) => ({ url: `${siteUrl}/proyectos/${slug}` })),
  ];
}
