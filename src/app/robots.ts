import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://prasanth-raji.vercel.app/sitemap.xml", // ← update with your deployed URL
  };
}
