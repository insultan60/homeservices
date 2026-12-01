import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { posts } from "@/lib/blogs";
import { SERVICES, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/services/", ...SERVICES.map((s) => s.path), "/about-us/", "/contact-us/", "/product/soothex-pain-relief-oil/", "/blogs/", ...posts.map((p) => `/blogs/${p.slug}/`)];
  return paths.map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.8 }));
}
