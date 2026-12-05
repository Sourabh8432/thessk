import type { Metadata } from "next";
import { servicesContent } from "@/src/constants/content";
import { addedPages } from "@/src/constants/studio";

export const siteUrl = "https://thessk.in";

export const pages = {
  "/": {
    title: "WordPress Fixes, Technical SEO & Flutter",
    description: "Get scoped WordPress fixes, technical SEO and Flutter support from THESSK, an independent studio based in Jaipur working remotely.",
  },
  "/about": {
    title: "About Our Jaipur Digital Agency",
    description: "Meet THESSK, a freelance digital agency based in Jaipur, Rajasthan. Learn how we plan, design and build websites and apps for growing businesses.",
  },
  "/contact": {
    title: "Contact Our Jaipur Digital Agency",
    description: "Prepare an enquiry about an existing website, a WordPress fix or a Flutter project. Send your brief to THESSK by email or WhatsApp.",
  },
  "/services": {
    title: "Web, App, Design & Marketing Services",
    description: "Explore THESSK services in Jaipur, including website development, mobile apps, UI/UX design, technical SEO and digital marketing.",
  },
  "/guides/website-development-cost-jaipur": {
    title: "Website Development Cost in Jaipur",
    description: "Compare website quotes in Jaipur by page count, design, ecommerce requirements and ongoing costs. Includes an example brief for a local business.",
  },
  "/services/wordpress-maintenance": {
    title: "WordPress Fixes & Technical SEO for Existing Websites",
    description: "Get a scoped fix for an existing WordPress site: mobile layout, broken enquiry flows, theme updates and technical SEO cleanup. Remote support from THESSK.",
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    description: "Learn how THESSK handles the information you share when you visit the website or contact us about a project.",
  },
  "/terms-and-conditions": {
    title: "Terms and Conditions",
    description: "Read the terms that apply to the THESSK website and digital services.",
  },
  "/refund-and-cancellation": {
    title: "Refund and Cancellation Policy",
    description: "Read the THESSK policy on cancellations, refunds and digital service projects.",
  },
  ...addedPages,
} as const;

export function serviceTitle(service: (typeof servicesContent)[number]) {
  return `${service.titleFull} in Jaipur`;
}

export const indexedPaths = [
  ...Object.keys(pages),
  ...servicesContent.map(({ slug }) => `/services/${slug}`),
];

export function socialPreviewKey(path: string) {
  return path.slice(1).replaceAll("/", "--");
}

export function pageMetadata(path: string, title: string, description: string, type: "website" | "article" = "website"): Metadata {
  const brandedTitle = `${title} | THESSK`;
  const image = {
    url: path === "/" ? "/social-preview" : `/social-preview/${socialPreviewKey(path)}`,
    width: 1200,
    height: 630,
    alt: brandedTitle,
  };

  return {
    title: brandedTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: "THESSK",
      locale: "en_IN",
      title: brandedTitle,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: [image],
    },
  };
}

export function staticPageMetadata(path: keyof typeof pages): Metadata {
  const { title, description } = pages[path];
  return pageMetadata(path, title, description);
}
