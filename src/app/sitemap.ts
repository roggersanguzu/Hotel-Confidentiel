import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://hotelleconfidentiel.com";
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/rooms`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/book`, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/events/request`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/virtual-tour`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/location`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/stay-blueprint`, changeFrequency: "monthly", priority: 0.85 },
  ];
}
