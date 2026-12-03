import type { Metadata } from "next";

export const siteUrl = "https://thessk.in";

export const pages = {
  "/": {
    title: "Digital Agency in Jaipur | Web, Apps & Marketing",
    description: "THESSK is a freelance digital agency in Jaipur for custom websites, mobile apps, UI/UX design and digital marketing. Tell us about your project.",
  },
  "/about": {
    title: "About Our Jaipur Digital Agency",
    description: "Meet THESSK, a freelance digital agency based in Jaipur, Rajasthan. Learn how we plan, design and build websites and apps for growing businesses.",
  },
  "/contact": {
    title: "Contact Our Jaipur Digital Agency",
    description: "Contact THESSK by email or WhatsApp for a free consultation about your website, mobile app, design or digital marketing project.",
  },
  "/services": {
    title: "Web, App, Design & Marketing Services",
    description: "Explore THESSK services in Jaipur, including website development, mobile apps, UI/UX design, technical SEO and digital marketing.",
  },
  "/guides/website-development-cost-jaipur": {
    title: "Website Development Cost in Jaipur",
    description: "Compare website quotes in Jaipur by page count, design, ecommerce requirements and ongoing costs. Includes an example brief for a local business.",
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
} as const;

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const brandedTitle = `${title} | THESSK`;
  const image = {
    url: "/social-preview",
    width: 1200,
    height: 630,
    alt: "THESSK digital agency in Jaipur",
  };

  return {
    title: brandedTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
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
