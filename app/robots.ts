import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/dashboard",
        "/subjects",
        "/practice",
        "/flashcards",
        "/progress",
        "/groups",
        "/settings",
        "/api",
      ],
    },
    sitemap: `${process.env.NEXT_PUBLIC_APP_URL || "https://examoapp.vercel.app"}/sitemap.xml`,
  };
}
