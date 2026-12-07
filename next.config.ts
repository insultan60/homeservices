import type { NextConfig } from "next";

/* GitHub Pages serves the site from a sub-path (username.github.io/homeservices).
   The deploy workflow sets NEXT_PUBLIC_BASE_PATH and STATIC_EXPORT=1; both are
   empty locally and on a normal host. */
const isExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Short or older paths go to the original homephysiopro.com URLs (301). Server hosts only. */
const redirects: Record<string, string> = {
  "/about": "/about-us/",
  "/contact": "/contact-us/",
  "/blog": "/blogs/",
  "/shop": "/product/soothex-pain-relief-oil/",
  "/product-category/liquid": "/product/soothex-pain-relief-oil/",
  // Old service pages, replaced by the 15 home-care conditions
  "/physiotherapy-home-services-in-rawalpindi-and-islamabad": "/services/",
  "/pre-and-post-operative-physiotherapy": "/knee-hip-replacement-physiotherapy-at-home/",
  "/women-health-physiotherapy": "/services/",
  "/pediatric-physiotherapy-in-rawalpindi-and-islamabad": "/pediatric-physiotherapy-cerebral-palsy-at-home/",
  "/neurological-rehabilitation-in-rawalpindi-and-islamabad": "/stroke-paralysis-physiotherapy-at-home/",
  "/hijama-cupping-center-in-rawalpindi-and-islamabad": "/services/",
};

const nextConfig: NextConfig = {
  output: isExport ? "export" : undefined,
  basePath,
  trailingSlash: true,
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts" },
  ...(!isExport && {
    async redirects() {
      return Object.entries(redirects).map(([source, destination]) => ({ source, destination, permanent: true }));
    },
  }),
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
