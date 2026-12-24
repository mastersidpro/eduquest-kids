import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/nunito";
import "../globals.css";
import { GoogleAnalytics } from "@next/third-parties/google";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fil" }];
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const languages = { en: "/en", fil: "/fil" };
  const title =
    locale === "fil"
      ? "EduQuest Kids – Masayang Pag-aaral sa Dalawang Wika"
      : "EduQuest Kids – Fun Bilingual Learning for Kids";
  return {
    metadataBase: new URL("https://eduquest-kids-weld.vercel.app"),
    title,
    description:
      locale === "fil"
        ? "Tuklasin ang 148 aralin sa pitong paksa para sa mga batang edad 3–5. Matuto sa Ingles at Filipino kahit offline at subaybayan ang pag-unlad."
        : "Explore 148 lessons across seven subjects for ages 3–5. Learn offline in English and Filipino, try quizzes, earn badges and track progress together.",
    alternates: {
      canonical: "/" + locale,
      languages,
    },
    openGraph: { title, images: ["/brand/logo-tagline.png"] },
  };
}

export default async function Layout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "fil") notFound();
  return (
    <html lang={locale}>
      <body>{children}</body>
      {/* <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID!} /> */}
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID!} />
      <GoogleAnalytics gaId="GTM-KNDP6R2N" />
    </html>
  );
}
