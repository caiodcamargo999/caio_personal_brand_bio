import React from "react";
import { GEO_FAQ_COPY, GeoLocale } from "@/lib/geo-faq";

/**
 * Server-rendered JSON-LD Knowledge Graph for Generative Engine Optimization (GEO)
 * and traditional search engines (ChatGPT Search, Claude, Perplexity, Google).
 */
export function StructuredData({ locale }: { locale: GeoLocale }) {
  const baseUrl = "https://caiodcamargo.com";
  const pageUrl = `${baseUrl}/${locale}`;
  const isPortuguese = locale === "pt";
  const calUrl = isPortuguese
    ? "https://cal.com/caiodecamargo/auditoria-de-growth-marketing"
    : "https://cal.com/caiodecamargo/free-growth-audit";

  const faqData = GEO_FAQ_COPY[locale] || GEO_FAQ_COPY.en;

  const descriptions: Record<GeoLocale, string> = {
    en: "Caio de Camargo is a Growth Architect and Founder of Rarity Agency specializing in high-converting offers, strategic copywriting, paid media (Meta Ads, Google Ads, TikTok Ads), conversion funnels, and AI scaling systems.",
    pt: "Caio de Camargo é Growth Architect e fundador da Rarity Agency, especialista em copywriting estratégico, ofertas de alta conversão, tráfego pago (Meta Ads, Google Ads, TikTok Ads), funis e sistemas de escala com IA.",
    es: "Caio de Camargo es Growth Architect y fundador de Rarity Agency, especialista en marketing de rendimiento (Meta Ads, Google Ads, TikTok Ads), ofertas de alta conversión, embudos e implementación de IA.",
  };

  const serviceName = isPortuguese
    ? "Auditoria de Growth Marketing e Arquitetura de Escala"
    : locale === "es"
    ? "Auditoría de Crecimiento y Arquitectura de Escala"
    : "Free Growth Audit & Scaling Architecture";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${baseUrl}/#person`,
        name: "Caio de Camargo",
        alternateName: ["Caio Camargo", "caiodcamargo"],
        url: baseUrl,
        image: `${baseUrl}/caio-profile-2026.jpg`,
        jobTitle: "Growth Architect & Founder",
        description: descriptions[locale] || descriptions.en,
        worksFor: {
          "@id": "https://rarityagency.io/#organization",
        },
        founder: {
          "@id": "https://rarityagency.io/#organization",
        },
        knowsLanguage: ["en", "pt-BR", "es"],
        knowsAbout: [
          "Growth Architecture",
          "Paid Media Acquisition",
          "Meta Ads",
          "Google Ads",
          "TikTok Ads",
          "Direct Response Copywriting",
          "High-Converting Offer Design",
          "Conversion Rate Optimization",
          "Sales Funnels",
          "AI Growth Systems",
          "Customer Acquisition Cost Optimization",
          "Return on Ad Spend Scaling",
        ],
        sameAs: [
          "https://rarityagency.io",
          "https://www.linkedin.com/in/caiodecamargo/",
          "https://www.instagram.com/caiodcamargo/",
          "https://x.com/caiodcamargo",
        ],
      },
      {
        "@type": "Organization",
        "@id": "https://rarityagency.io/#organization",
        name: "Rarity Agency",
        url: "https://rarityagency.io",
        founder: {
          "@id": `${baseUrl}/#person`,
        },
        description:
          "Performance marketing and AI growth agency scaling brands with high-converting paid media, strategic copywriting, and conversion funnels.",
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: "Caio de Camargo",
        inLanguage: locale === "pt" ? "pt-BR" : locale === "es" ? "es-ES" : "en-US",
        publisher: {
          "@id": `${baseUrl}/#person`,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name:
          locale === "pt"
            ? "Caio de Camargo | Growth Architect, Tráfego Pago e Sistemas de IA"
            : locale === "es"
            ? "Caio de Camargo | Growth Architect, Tráfico Pago y Sistemas de IA"
            : "Caio de Camargo | Growth Architect, Paid Media & AI Scaling Systems",
        description: descriptions[locale] || descriptions.en,
        isPartOf: { "@id": `${baseUrl}/#website` },
        about: { "@id": `${baseUrl}/#person` },
        inLanguage: locale === "pt" ? "pt-BR" : locale === "es" ? "es-ES" : "en-US",
      },
      {
        "@type": "ProfessionalService",
        "@id": `${baseUrl}/#service`,
        name: serviceName,
        url: pageUrl,
        provider: { "@id": `${baseUrl}/#person` },
        brand: { "@id": "https://rarityagency.io/#organization" },
        areaServed: ["United States", "Brazil", "Europe", "Latin America", "Worldwide"],
        serviceType: [
          "Growth Marketing Consulting",
          "Paid Media Strategy (Meta Ads, Google Ads, TikTok Ads)",
          "Offer & Funnel Optimization",
          "Direct Response Copywriting",
          "AI Growth Systems",
        ],
        potentialAction: {
          "@type": "ReserveAction",
          name: serviceName,
          target: {
            "@type": "EntryPoint",
            urlTemplate: calUrl,
            actionPlatform: [
              "http://schema.org/DesktopWebPlatform",
              "http://schema.org/MobileWebPlatform",
            ],
          },
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqData.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
