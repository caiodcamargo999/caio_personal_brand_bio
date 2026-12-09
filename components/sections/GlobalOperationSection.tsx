"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { useI18n } from "@/lib/i18n";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import {
  RaritySpotlightCard,
  SectionReveal,
  ActionPillButton,
} from "@/components/motion/rarity-motion-suite";

export function GlobalOperationSection() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [26, -16]);

  const scrollToCalendar = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    document.getElementById("book-call")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 mt-12 sm:mt-20 lg:mt-24"
    >
      <SectionReveal>
        <RaritySpotlightCard
          withGrid
          className="w-full backdrop-blur-2xl"
        >
          <div className="relative w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Ambient Rarity Purple/Mint Halo Behind Portrait */}
            <div
              aria-hidden="true"
              className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[320px] sm:w-[460px] h-[320px] sm:h-[460px] bg-gradient-to-tr from-[#9E3FFD]/[0.22] via-[#7B46FF]/[0.12] to-[#1EE6B4]/10 blur-[120px] rounded-full pointer-events-none"
            />

            {/* Top hairline sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9E3FFD]/50 to-transparent"
            />

            {/* Left Column: Dossier Content (Centered on mobile, left-aligned on desktop) */}
            <div className="relative lg:col-span-7 px-6 pt-8 pb-6 sm:p-10 lg:p-12 xl:p-14 z-20 flex flex-col justify-between items-center text-center lg:items-start lg:text-left gap-7 sm:gap-8">
              <div className="flex flex-col items-center lg:items-start w-full">
                {/* Top Monospace Tag */}
                <div className="flex items-center justify-center lg:justify-start gap-2 mb-5">
                  <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-zinc-300 bg-white/[0.04] border border-white/[0.09] px-3.5 py-1 rounded-full">
                    [ 01 // OPERATOR & ARCHITECT ]
                  </span>
                </div>

                <h2 className="text-[28px] sm:text-4xl lg:text-[48px] font-bold tracking-[-0.035em] text-white mb-4 leading-[1.08] text-balance">
                  {t("about.title")}
                </h2>

                <p className="text-base sm:text-xl text-zinc-200 font-medium mb-6 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 leading-snug">
                  <span className="text-zinc-400">{t("about.subtitle")}</span>
                  <span className="bg-gradient-to-r from-[#9E3FFD] to-[#7B46FF] text-white font-semibold text-xs sm:text-base px-3 py-1 rounded-lg shadow-[0_0_24px_rgba(158,63,253,0.4)] border border-white/15">
                    {t("about.highlight")}
                  </span>
                </p>

                <div className="space-y-4 text-zinc-300 text-[15px] sm:text-base lg:text-[17px] leading-[1.7] font-light mt-2 max-w-[340px] sm:max-w-xl">
                  <p className="text-zinc-400 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em]">
                    {t("about.text1")}
                  </p>
                  <p>{t("about.text2")}</p>
                  <p className="text-white font-medium pt-3 lg:pt-1 text-[15px] sm:text-lg leading-snug border-t border-[#1EE6B4]/30 lg:border-t-0 lg:border-l-2 lg:border-[#1EE6B4] lg:pl-4">
                    {t("about.text3")}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex justify-center lg:justify-start w-full">
                <ActionPillButton
                  href="#book-call"
                  onClick={scrollToCalendar}
                  size="default"
                  className="w-full max-w-[300px] sm:max-w-none sm:w-auto"
                >
                  {t("hero.bookCall")}
                </ActionPillButton>
              </div>
            </div>

            {/* Right Column: Caio's Portrait Cutout (5 cols on desktop, clean bottom anchor) */}
            <motion.div
              style={{ y: portraitY }}
              className="relative lg:col-span-5 min-h-[320px] sm:min-h-[400px] lg:min-h-[540px] z-10 pointer-events-none flex justify-center lg:justify-end items-end self-end"
            >
              <div className="relative w-full h-[320px] sm:h-[400px] lg:h-[540px]">
                <Image
                  src="/images/caio-arms-crossed-nobg.png"
                  alt="Caio de Camargo — Growth Architect and Founder of Rarity Agency"
                  fill
                  className="object-contain object-bottom lg:object-right-bottom drop-shadow-[0_24px_60px_rgba(0,0,0,0.95)]"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  loading="lazy"
                  quality={75}
                />
              </div>
              {/* Subtle bottom vignette to blend portrait cleanly into card edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0e0d16] via-[#0e0d16]/40 to-transparent"
              />
            </motion.div>
          </div>
        </RaritySpotlightCard>
      </SectionReveal>
    </section>
  );
}

