import React, { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Cairo, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { ClientAuthProvider } from "@/lib/client-auth";
import { CompareProvider } from "@/lib/compare-context";
import { InquiriesProvider } from "@/lib/inquiries-context";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CompareDock } from "@/components/compare/compare-dock";
import { ClientChatWidget } from "@/components/chat/client-chat-widget";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://eshraqatalmustaqbal.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#09090B",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "إشراقة المستقبل للتسويق العقاري | منصة عقارات للبيع بالسعودية والرياض",
    template: "%s | إشراقة المستقبل للتسويق العقاري",
  },
  description:
    "منصة إشراقة المستقبل للتسويق العقاري: وجهتك المعتمدة الأولى لتسويق وشراء وتملك أرقى العقارات والفلل والقصور والشقق والأراضي في السعودية والرياض برخصة فال المعتمدة.",
  keywords: [
    "إشراقة المستقبل للتسويق العقاري",
    "منصة إشراقة المستقبل للتسويق العقاري",
    "إشراقة المستقبل",
    "تسويق عقاري السعودية",
    "تسويق عقاري الرياض",
    "منصة تسويق عقاري معتمدة",
    "وساطة عقارية معتمدة",
    "عقارات للبيع بالسعودية",
    "عقارات للبيع في الرياض",
    "عقارات الرياض",
    "فلل للبيع بالرياض",
    "فلل فاخرة للبيع بالسعودية",
    "قصور للبيع شمال الرياض",
    "شقق تمليك بالرياض",
    "شقق للبيع بالرياض",
    "أراضي للبيع في الرياض",
    "استثمار عقاري الرياض",
  ],
  authors: [{ name: "منصة إشراقة المستقبل للتسويق العقاري", url: siteUrl }],
  creator: "منصة إشراقة المستقبل للتسويق العقاري",
  publisher: "منصة إشراقة المستقبل للتسويق العقاري",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "إشراقة المستقبل للتسويق العقاري | منصة عقارات للبيع بالسعودية والرياض",
    description:
      "تصفح أحدث عقارات للبيع في السعودية والرياض مع منصة إشراقة المستقبل للتسويق العقاري. فلل مودرن، قصور فاخرة، شقق تمليك، وأراضٍ سكنية وتجارية موثقة.",
    url: siteUrl,
    siteName: "إشراقة المستقبل للتسويق العقاري",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "منصة إشراقة المستقبل للتسويق العقاري بالسعودية",
      },
    ],
    locale: "ar_SA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "إشراقة المستقبل للتسويق العقاري | منصة عقارات السعودية والرياض",
    description:
      "منصة إشراقة المستقبل للتسويق العقاري: اكتشف أفضل الفلل والقصور والشقق والأراضي المعتمدة في الرياض وكافة مناطق المملكة.",
    images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"],
  },
  icons: {
    icon: [
      { url: "/logo.png" },
      { url: "/favicon.ico" },
    ],
    apple: "/logo.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google16e4ad975b9994c5",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const companyJsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "إشراقة المستقبل للتسويق العقاري",
    "alternateName": [
      "منصة إشراقة المستقبل للتسويق العقاري",
      "إشراقة المستقبل",
      "Eshraqat Al-Mustaqbal Real Estate Marketing"
    ],
    "url": siteUrl,
    "logo": `${siteUrl}/logo.png`,
    "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    "description": "منصة رقمية معتمدة متخصصة في التسويق العقاري والوساطة المرخصة لبيع وشراء وتأجير الفلل، القصور، الشقق، والأراضي في مدينة الرياض وكافة مناطق المملكة العربية السعودية.",
    "telephone": "+966500000000",
    "priceRange": "$$$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "طريق الملك فهد",
      "addressLocality": "الرياض",
      "addressRegion": "منطقة الرياض",
      "addressCountry": "SA",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 24.7136,
      "longitude": 46.6753,
    },
    "areaServed": [
      {
        "@type": "Country",
        "name": "المملكة العربية السعودية",
      },
      {
        "@type": "City",
        "name": "الرياض",
      },
    ],
    "sameAs": [
      "https://twitter.com",
      "https://instagram.com",
      "https://linkedin.com",
    ],
  };

  return (
    <html
      lang="ar"
      dir="rtl"
      data-scroll-behavior="smooth"
      className={`${cairo.variable} ${plusJakartaSans.variable} dark scroll-smooth overflow-x-hidden max-w-[100vw]`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(companyJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#09090B] text-[#EDEDED] font-arabic antialiased selection:bg-[#C5A059] selection:text-black overflow-x-hidden max-w-[100vw] w-full">
        <LanguageProvider>
          <ClientAuthProvider>
            <CompareProvider>
              <InquiriesProvider>
                <Suspense fallback={<div className="h-20 bg-[#09090B]" />}>
                  <Navbar />
                </Suspense>
                <div className="flex-1 w-full max-w-[100vw] overflow-x-hidden">{children}</div>
                <CompareDock />
                <ClientChatWidget />
                <Footer />
              </InquiriesProvider>
            </CompareProvider>
          </ClientAuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
