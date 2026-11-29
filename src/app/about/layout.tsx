import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "من نحن | منصة إشراقة المستقبل للتسويق العقاري بالرياض",
  description:
    "تعرف على منصة إشراقة المستقبل للتسويق العقاري، رؤيتنا في تسويق أفضل الفرص العقارية السكنية والتجارية، وفريق خبرائنا المعتمدين برخصة فال في المملكة العربية السعودية.",
  keywords: [
    "من نحن إشراقة المستقبل",
    "إشراقة المستقبل للتسويق العقاري",
    "منصة إشراقة المستقبل",
    "تسويق عقاري بالرياض",
    "وساطة عقارية معتمدة بالسعودية",
    "تسويق عقاري السعودية",
    "عقارات الرياض",
  ],
  alternates: {
    canonical: "/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
