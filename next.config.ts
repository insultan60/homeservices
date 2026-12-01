import type { NextConfig } from "next";

/** Short or older paths go to the original homephysiopro.com URLs (301). */
const redirects: Record<string, string> = {
  "/about": "/about-us/",
  "/contact": "/contact-us/",
  "/blog": "/blogs/",
  "/shop": "/product/soothex-pain-relief-oil/",
  "/product-category/liquid": "/product/soothex-pain-relief-oil/",
};

const nextConfig: NextConfig = {
  trailingSlash: true,
  async redirects() {
    return Object.entries(redirects).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
