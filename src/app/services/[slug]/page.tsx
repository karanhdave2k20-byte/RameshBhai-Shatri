import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CONFIRMED_SERVICES, getServiceBySlug } from "@/data/services";
import { ServiceDetailClient } from "@/components/ServiceDetailClient";

export function generateStaticParams() {
  return CONFIRMED_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title.en,
    description: service.shortDescription.en,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }
  return <ServiceDetailClient service={service} />;
}
