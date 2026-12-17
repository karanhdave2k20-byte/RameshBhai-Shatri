import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_ARTICLES, getBlogBySlug } from "@/data/blog";
import { BlogDetailClient } from "@/components/BlogDetailClient";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }
  return {
    title: article.title.en,
    description: article.excerpt.en,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) {
    notFound();
  }
  return <BlogDetailClient article={article} />;
}
