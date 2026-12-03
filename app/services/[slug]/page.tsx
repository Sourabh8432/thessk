import type { Metadata } from "next";
import { servicesContent } from "@/src/constants/content";
import { notFound } from "next/navigation";
import ServiceDetailClient from "@/src/components/ServiceDetailClient";
import StructuredData from "@/src/components/StructuredData";
import { pageMetadata, siteUrl } from "@/src/lib/seo";

type ServiceParams = { params: Promise<{ slug: string }> };

async function getService(params: ServiceParams["params"]) {
  const { slug } = await params;
  const service = servicesContent.find((item) => item.slug === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: ServiceParams): Promise<Metadata> {
  const service = await getService(params);
  return pageMetadata(`/services/${service.slug}`, `${service.titleFull} in Jaipur`, service.desc);
}

export async function generateStaticParams() {
  return servicesContent.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServicePage({ params }: ServiceParams) {
  const service = await getService(params);
  const url = `${siteUrl}/services/${service.slug}`;
  const breadcrumb = [
    { name: "Home", item: `${siteUrl}/` },
    { name: "Services", item: `${siteUrl}/services` },
    { name: service.titleFull, item: url },
  ];

  return (
    <>
      <StructuredData data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            "@id": `${url}#service`,
            name: `${service.titleFull} in Jaipur`,
            serviceType: service.titleFull,
            url,
            description: service.desc,
            provider: { "@id": `${siteUrl}/#organization` },
            areaServed: { "@type": "City", name: "Jaipur" },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: breadcrumb.map((entry, index) => ({
              "@type": "ListItem",
              position: index + 1,
              ...entry,
            })),
          },
        ],
      }} />
      <ServiceDetailClient service={service} />
    </>
  );
}
