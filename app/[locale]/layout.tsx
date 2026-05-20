import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "../globals.css";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "nav" });

  const descriptions: Record<string, string> = {
    fr: "GloriaFab — Atelier de confection textile en Tunisie. Vêtements, lingerie, uniformes, sportswear.",
    en: "GloriaFab — Textile manufacturing workshop in Tunisia. Garments, lingerie, uniforms, sportswear.",
    it: "GloriaFab — Atelier di confezione tessile in Tunisia. Abbigliamento, lingerie, uniformi, sportswear.",
  };

  return {
    title: {
      default: "GloriaFab",
      template: "%s — GloriaFab",
    },
    description: descriptions[locale] || descriptions.fr,
    openGraph: {
      siteName: "GloriaFab",
      locale: locale,
      type: "website",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "fr" | "en" | "it")) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="grain-overlay" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
