import type { MetadataRoute } from "next";

const BASE_ADDRESS = process.env.BASE_ADDRESS ?? "https://tylervarzeas.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/private/",
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
      },
      {
        userAgent: "ChatGPT-User",
        allow: "/",
      },
    ],
    sitemap: `${BASE_ADDRESS}/sitemap.xml`,
    host: BASE_ADDRESS,
  };
}
