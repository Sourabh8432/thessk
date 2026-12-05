import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import ContactPanel from "@/src/components/ContactPanel";
import StructuredData from "@/src/components/StructuredData";
import { siteUrl, staticPageMetadata } from "@/src/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  ...staticPageMetadata("/"),
  metadataBase: new URL(siteUrl),
  verification: {
    google: "nU4-_il7DxllQMI235BAfn0FP7uvA8Wau0SVuqP14gQ",
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} antialiased`}>
      <body className="bg-[#faf9f7] text-black">
        <a href="#main-content" className="sr-only z-50 rounded-md bg-white p-3 font-bold focus:not-sr-only focus:fixed focus:left-4 focus:top-3">
          Skip to main content
        </a>
        <StructuredData data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${siteUrl}/#organization`,
              name: "THESSK",
              url: `${siteUrl}/`,
              logo: `${siteUrl}/icon.png`,
              description: "Independent studio based in Jaipur providing remote WordPress repairs, technical SEO, websites and Flutter development.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Jaipur",
                addressRegion: "Rajasthan",
                addressCountry: "IN",
              },
            },
            {
              "@type": "WebSite",
              "@id": `${siteUrl}/#website`,
              name: "THESSK",
              url: `${siteUrl}/`,
              inLanguage: "en-IN",
              publisher: { "@id": `${siteUrl}/#organization` },
            },
          ],
        }} />
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <ContactPanel />
      </body>
    </html>
  );
}
