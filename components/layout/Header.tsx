"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useI18n } from "@/lib/i18n";
import { ActionPillButton, EXPO_EASE } from "@/components/motion/rarity-motion-suite";

export function Header() {
  const { locale } = useI18n();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const availabilityText =
    {
      en: "OPEN FOR CLIENTS",
      pt: "VAGAS ABERTAS",
      es: "CUPOS ABIERTOS",
    }[locale] || "OPEN FOR CLIENTS";

  const quickCtaText =
    {
      en: "Book Call",
      pt: "Agendar",
      es: "Agendar",
    }[locale] || "Book Call";

  const scrollToCalendar = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    document.getElementById("book-call")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <header className="fixed top-3 sm:top-5 inset-x-0 z-50 pointer-events-none flex items-center justify-center px-3 safe-area-top">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EXPO_EASE }}
        className={`flex items-center justify-center gap-2.5 sm:gap-3 backdrop-blur-2xl rounded-full py-1.5 px-3.5 sm:pl-4 sm:pr-1.5 max-w-full pointer-events-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? "bg-[#0e0d18]/[0.92] border border-[#9E3FFD]/30 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.95),0_0_24px_rgba(158,63,253,0.18)]"
            : "bg-[#0d0c15]/80 border border-white/[0.12] shadow-2xl shadow-black/90 hover:border-white/25"
        }`}
      >
        {/* Availability Badge */}
        <div className="flex items-center gap-2 py-0.5">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1EE6B4] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1EE6B4] shadow-[0_0_8px_#1EE6B4]"></span>
          </span>
          <span className="font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.14em] sm:tracking-[0.16em] uppercase text-zinc-200 whitespace-nowrap">
            {availabilityText}
          </span>
        </div>

        {/* Separator */}
        <div className="w-[1px] h-3.5 bg-white/[0.12] shrink-0" />

        {/* Language Switcher */}
        <div className="flex shrink-0 items-center">
          <LanguageSwitcher />
        </div>

        {/* Quick Conversion CTA */}
        <ActionPillButton
          href="#book-call"
          onClick={scrollToCalendar}
          size="sm"
          className="hidden sm:inline-flex"
        >
          {quickCtaText}
        </ActionPillButton>
      </motion.div>
    </header>
  );
}

