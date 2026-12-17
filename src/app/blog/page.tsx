import type { Metadata } from "next";
import { BlogListClient } from "@/components/BlogListClient";

export const metadata: Metadata = {
  title: "Blog & Astrology Articles",
  description:
    "Educational Vedic astrology articles, zodiac guides, Kundli education, and spiritual wisdom from Rameshbhai Shastri.",
};

export default function BlogPage() {
  return <BlogListClient />;
}
