import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { getAllBlogPosts } from "@/lib/blog";
import { getAllDocs } from "@/lib/docs";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/download/",
    "/features/",
    "/docs/",
    "/blog/",
    "/faq/",
    "/about/",
  ];

  const docRoutes = getAllDocs().map((doc) => `/docs/${doc.slug}/`);
  const blogRoutes = getAllBlogPosts().map((post) => `/blog/${post.slug}/`);
  const lastModified = new Date().toISOString().split("T")[0];

  return [...staticRoutes, ...docRoutes, ...blogRoutes].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency:
      route === "/" || route === "/download/" || route === "/blog/"
        ? "weekly"
        : "monthly",
    priority: route === "/" ? 1.0 : route === "/download/" ? 0.9 : 0.7,
  }));
}
