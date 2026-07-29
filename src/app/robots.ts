import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: ["/", "/rooms", "/book", "/events/request", "/location", "/virtual-tour"], disallow: ["/api/", "/dashboard/", "/login", "/register"] },
    sitemap: "https://hotelleconfidentiel.com/sitemap.xml",
    host: "https://hotelleconfidentiel.com",
  };
}
