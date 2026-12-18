import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { navigation, siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...navigation.map(({ href }) => href), ...projects.map(({ slug }) => `/projects/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
