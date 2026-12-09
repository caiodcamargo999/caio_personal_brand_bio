import React from "react";
import { Header } from "@/components/layout/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { GlobalOperationSection } from "@/components/sections/GlobalOperationSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactFooter } from "@/components/sections/ContactFooter";
import type { Locale } from "./layout";

const FOOTER_RIGHTS: Record<Locale, string> = {
  en: "All rights reserved.",
  pt: "Todos os direitos reservados.",
  es: "Todos los derechos reservados.",
};

export default function HomePage({
  params: { locale },
}: {
  params: { locale: Locale };
}) {
  const rights = FOOTER_RIGHTS[locale] || FOOTER_RIGHTS.en;

  return (
    <div className="flex flex-col min-h-screen relative">
      <Header />

      <main className="flex-1 w-full flex flex-col items-center">
        <HeroSection />
        <GlobalOperationSection />
        <ServicesSection />
        <ProcessSection />
        <FaqSection />
        <ContactFooter />
      </main>

      <footer className="w-full py-8 text-center text-zinc-500 font-mono text-[11px] sm:text-xs tracking-wider uppercase border-t border-white/[0.07] mt-0 px-4">
        © {new Date().getFullYear()} Caio de Camargo. {rights}
      </footer>
    </div>
  );
}
