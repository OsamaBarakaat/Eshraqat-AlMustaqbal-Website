import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "اتصل بنا | إشراقة المستقبل للتسويق العقاري - حجز معاينة واستشارات",
  description:
    "تواصل مع فريق مستشاري منصة إشراقة المستقبل للتسويق العقاري بالرياض. احجز موعد معاينة ميدانية فورية أو استفسر عن أحدث عروض الفلل والأراضي والشقق.",
  keywords: [
    "اتصل بنا إشراقة المستقبل",
    "إشراقة المستقبل للتسويق العقاري",
    "حجز معاينة عقار بالرياض",
    "منصة إشراقة المستقبل",
    "استشارات عقارية الرياض",
    "تسويق عقاري معتمد",
  ],
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
