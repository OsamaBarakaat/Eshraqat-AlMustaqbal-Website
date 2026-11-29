import React from "react";
import type { Metadata } from "next";
import { HeroSection } from "@/components/home/hero-section";
import { HomePropertiesSection } from "@/components/home/home-properties-section";
import { VisionPillars } from "@/components/home/vision-pillars";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { FaqSection } from "@/components/home/faq-section";
import { ApiService } from "@/lib/api-service";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://eshraqatalmustaqbal.com";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "إشراقة المستقبل للتسويق العقاري | منصة عقارات للبيع بالسعودية والرياض",
  description:
    "تصفح أحدث عقارات للبيع في السعودية والرياض مع منصة إشراقة المستقبل للتسويق العقاري. فلل مودرن، قصور فاخرة، شقق تمليك، وأراضٍ سكنية وتجارية موثقة برخصة فال المعتمدة.",
  keywords: [
    "إشراقة المستقبل للتسويق العقاري",
    "منصة إشراقة المستقبل للتسويق العقاري",
    "إشراقة المستقبل",
    "تسويق عقاري السعودية",
    "تسويق عقاري الرياض",
    "عقارات للبيع بالسعودية",
    "عقارات للبيع في الرياض",
    "عقارات الرياض للبيع",
    "فلل للبيع بالرياض",
    "فلل فاخرة شمال الرياض",
    "قصور للبيع بالرياض",
    "شقق تمليك الرياض",
    "شقق فاخرة بالسعودية",
    "وساطة عقارية معتمدة",
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "إشراقة المستقبل للتسويق العقاري | عقارات للبيع بالسعودية والرياض",
    description:
      "تصفح أحدث عقارات للبيع في السعودية والرياض مع منصة إشراقة المستقبل للتسويق العقاري. فلل مودرن، قصور فاخرة، شقق تمليك، وأراضٍ سكنية وتجارية موثقة.",
    url: siteUrl,
    type: "website",
    locale: "ar_SA",
    siteName: "إشراقة المستقبل للتسويق العقاري",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "إشراقة المستقبل للتسويق العقاري - عقارات للبيع بالسعودية",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "إشراقة المستقبل للتسويق العقاري | عقارات للبيع بالسعودية والرياض",
    description:
      "منصة إشراقة المستقبل للتسويق العقاري: اكتشف أفضل الفلل والقصور والشقق المعتمدة في أرقى أحياء الرياض والمملكة.",
    images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"],
  },
};

export default async function HomePage() {
  const [properties, cmsConfig] = await Promise.all([
    ApiService.getProperties(),
    ApiService.getWebsiteConfig(),
  ]);

  const websiteSearchJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "إشراقة المستقبل للتسويق العقاري",
    "alternateName": "منصة إشراقة المستقبل للتسويق العقاري",
    "url": siteUrl,
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${siteUrl}/properties?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSearchJsonLd) }}
      />
      <main className="min-h-screen bg-[#09090B] text-foreground">
        {/* 1. The Grand Luxury Hero Section */}
        <HeroSection homepageContent={cmsConfig?.homepage} />

        {/* 2. Interactive Search Engine & Live Properties Showcase */}
        <HomePropertiesSection initialProperties={properties} />

        {/* 3. Four Pillars of Excellence */}
        <VisionPillars homepageContent={cmsConfig?.homepage} />

        {/* 4. Testimonials & Client Trust */}
        <TestimonialsSection homepageContent={cmsConfig?.homepage} />

        {/* 5. Frequently Asked Questions (FAQ) Section linked to Dashboard CMS */}
        <FaqSection initialFaqs={cmsConfig?.faqs} />
      </main>
    </>
  );
}
