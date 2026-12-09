import type { Metadata } from "next";
import "../globals.css";
import { Inter, JetBrains_Mono } from "next/font/google";
import { I18nProvider } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { UnicornBackground } from "@/components/UnicornBackground";
import { RarityCursor, ScrollProgressBar } from "@/components/motion/rarity-motion-suite";
import { StructuredData } from "@/components/seo/StructuredData";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

// Define supported locales
const locales = ["en", "pt", "es"] as const;
export type Locale = (typeof locales)[number];

// Generate metadata for each locale (SEO + GEO optimized)
export async function generateMetadata({
  params,
}: {
  params: { locale: Locale };
}): Promise<Metadata> {
  const locale = params.locale;

  const metadata = {
    en: {
      title: "Caio de Camargo | Growth Architect, Paid Media & AI Scaling Systems",
      description:
        "Caio de Camargo (Founder of Rarity Agency) helps revenue-generating businesses scale faster through high-converting offers, strategic copywriting, Meta/Google/TikTok Ads, and AI growth funnels. Book a Free Growth Audit.",
      keywords: [
        "Caio de Camargo",
        "Rarity Agency",
        "Growth Architect",
        "Paid Media Specialist",
        "Meta Ads",
        "Google Ads",
        "TikTok Ads",
        "Direct Response Copywriting",
        "Conversion Rate Optimization",
        "AI Growth Systems",
        "High-Converting Offers",
        "Sales Funnel Optimization",
        "Free Growth Audit",
      ],
    },
    pt: {
      title: "Caio de Camargo | Growth Architect, Tráfego Pago e Sistemas de IA",
      description:
        "Caio de Camargo (fundador da Rarity Agency) ajuda negócios que já vendem a escalar com copywriting estratégico, ofertas irresistíveis, Meta/Google/TikTok Ads e funis otimizados com IA. Agende sua Auditoria de Growth Marketing.",
      keywords: [
        "Caio de Camargo",
        "Rarity Agency",
        "Growth Architect",
        "Tráfego Pago",
        "Meta Ads",
        "Google Ads",
        "TikTok Ads",
        "Copywriting Estratégico",
        "Otimização de Conversão",
        "Funis de Vendas",
        "Sistemas de IA para Crescimento",
        "Auditoria de Growth Marketing",
      ],
    },
    es: {
      title: "Caio de Camargo | Growth Architect, Tráfico Pago y Sistemas de IA",
      description:
        "Caio de Camargo (fundador de Rarity Agency) ayuda a negocios que ya facturan a escalar más rápido con ofertas de alta conversión, copywriting estratégico, Meta/Google/TikTok Ads y embudos con IA.",
      keywords: [
        "Caio de Camargo",
        "Rarity Agency",
        "Growth Architect",
        "Marketing de Rendimiento",
        "Meta Ads",
        "Google Ads",
        "TikTok Ads",
        "Copywriting Estratégico",
        "Embudos de Crecimiento",
        "Sistemas de IA",
      ],
    },
  };

  const currentMeta = metadata[locale] || metadata.en;

  return {
    title: currentMeta.title,
    description: currentMeta.description,
    keywords: currentMeta.keywords,
    authors: [{ name: "Caio de Camargo", url: "https://caiodcamargo.com" }],
    creator: "Caio de Camargo",
    publisher: "Rarity Agency",
    category: "Marketing & Business Growth",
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
    openGraph: {
      type: "website",
      locale: locale === "pt" ? "pt_BR" : locale === "es" ? "es_ES" : "en_US",
      url: `https://caiodcamargo.com/${locale}`,
      title: currentMeta.title,
      description: currentMeta.description,
      siteName: "Caio de Camargo",
      images: [
        {
          url: "https://caiodcamargo.com/caio-profile-2026.jpg",
          width: 1200,
          height: 630,
          alt: `Caio de Camargo — ${
            locale === "pt"
              ? "Growth Architect e Fundador da Rarity Agency"
              : locale === "es"
              ? "Growth Architect y Fundador de Rarity Agency"
              : "Growth Architect & Founder of Rarity Agency"
          }`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: currentMeta.title,
      description: currentMeta.description,
      images: ["https://caiodcamargo.com/caio-profile-2026.jpg"],
      creator: "@caiodcamargo",
    },
    alternates: {
      canonical: `https://caiodcamargo.com/${locale}`,
      languages: {
        en: "https://caiodcamargo.com/en",
        pt: "https://caiodcamargo.com/pt",
        es: "https://caiodcamargo.com/es",
        "x-default": "https://caiodcamargo.com/en",
      },
    },
    metadataBase: new URL("https://caiodcamargo.com"),
  };
}

// Generate static params for all locales
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: Locale };
}) {
  if (!locales.includes(locale)) {
    notFound();
  }

  return (
    <html
      lang={locale === "pt" ? "pt-BR" : locale}
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover"
        />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="format-detection" content="telephone=no" />
        <link rel="preconnect" href="https://cal.com" />
        <link rel="dns-prefetch" href="https://cal.com" />
        <link rel="preconnect" href="https://app.cal.com" />
        <link rel="dns-prefetch" href="https://app.cal.com" />
        <link
          rel="alternate"
          type="text/plain"
          href="https://caiodcamargo.com/llms.txt"
          title="LLMs.txt — AI Search Summary"
        />
        <StructuredData locale={locale} />
      </head>
      <body className="min-h-screen min-h-[100dvh] text-foreground antialiased font-sans w-full max-w-[100vw]">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          enableSystem={false}
        >
          <I18nProvider initialLocale={locale}>
            <RarityCursor />
            <ScrollProgressBar />
            <UnicornBackground />
            <div className="relative z-10">{children}</div>
            <Analytics />
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
