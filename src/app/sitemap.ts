import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { CONFIRMED_SERVICES } from "@/data/services";
import { ZODIAC_SIGNS } from "@/data/horoscopes";
import { BLOG_ARTICLES } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/book",
    "/horoscope",
    "/blog",
    "/contact",
    "/faq",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = CONFIRMED_SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const horoscopeRoutes = ZODIAC_SIGNS.map((sign) => ({
    url: `${baseUrl}/horoscope/${sign.slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.7,
  }));

  const blogRoutes = BLOG_ARTICLES.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticRoutes, ...serviceRoutes, ...horoscopeRoutes, ...blogRoutes];
}
