import type { MetadataRoute } from "next";
import { site, tools } from "@/lib/site";

/** Guide article paths under /guides (index page handled separately). */
const GUIDE_PATHS = [
  "/guides/how-much-space-do-chickens-really-need",
  "/guides/cost-to-keep-6-hens-for-a-year",
  "/guides/duck-coop-mistakes-beginners-make",
  "/guides/brooder-setup-week-by-week-checklist",
  "/guides/chicken-feed-per-month",
  "/guides/nesting-box-size-guide",
  "/guides/chicken-roost-bar-guide",
  "/guides/when-do-chickens-start-laying-eggs",
  "/guides/quail-feed-per-month",
  "/guides/how-many-chickens-fit-in-a-4x8-coop",
  "/guides/chicken-coop-size-for-10-hens",
  "/guides/duck-house-size-guide",
  "/guides/duck-run-size-guide",
  "/guides/coop-size-in-square-metres",
  "/guides/quail-cage-size-guide",
  "/guides/bantam-vs-standard-chickens",
] as const;

/** Blog post paths under /blog (index page handled separately). */
const BLOG_PATHS = [
  "/blog/what-a-dozen-backyard-eggs-really-costs",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: MetadataRoute.Sitemap = [
    {
      url: site.url,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...tools.map((t) => ({
      url: `${site.url}${t.path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    {
      url: `${site.url}/guides`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...GUIDE_PATHS.map((p) => ({
      url: `${site.url}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${site.url}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...BLOG_PATHS.map((p) => ({
      url: `${site.url}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${site.url}/free-printable-coop-chart`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${site.url}/embed`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${site.url}/about`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${site.url}/contact`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${site.url}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${site.url}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
  return routes;
}
