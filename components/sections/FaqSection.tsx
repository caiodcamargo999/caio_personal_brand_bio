"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { GEO_FAQ_COPY, GeoLocale } from "@/lib/geo-faq";
import {
  RaritySpotlightCard,
  SectionReveal,
  EXPO_EASE,
} from "@/components/motion/rarity-motion-suite";

/**
 * Rarity Hairline FAQ Accordion (Pattern #12)
 * Pairs 1:1 with the server-rendered FAQPage JSON-LD schema for AI search (GEO).
 */
export function FaqSection() {
  const { locale } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const copy = GEO_FAQ_COPY[(locale as GeoLocale) || "en"] || GEO_FAQ_COPY.en;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 mt-14 sm:mt-20 lg:mt-24"
    >
      <SectionReveal>
        <RaritySpotlightCard
          withGrid
          className="w-full px-5 py-8 sm:p-10 lg:p-14 backdrop-blur-2xl"
        >
          {/* Top hairline sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9E3FFD]/45 to-transparent"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Header */}
            <div className="lg:col-span-5 flex flex-col items-center text-center lg:items-start lg:text-left gap-4">
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#1EE6B4] bg-[#1EE6B4]/[0.08] border border-[#1EE6B4]/25 px-3.5 py-1 rounded-full">
                {copy.tag}
              </span>

              <h2
                id="faq-heading"
                className="text-[26px] sm:text-4xl lg:text-[42px] font-bold tracking-[-0.035em] text-white leading-[1.08] text-balance"
              >
                {copy.title}
              </h2>

              <p className="text-zinc-400 text-[15px] sm:text-base font-light leading-relaxed max-w-md text-balance">
                {copy.subtitle}
              </p>
            </div>

            {/* Right Hairline Accordion */}
            <div className="lg:col-span-7 w-full divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {copy.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question} className="py-4 sm:py-5">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
                    >
                      <span
                        className={`text-[15.5px] sm:text-[17px] font-medium tracking-tight leading-snug transition-colors duration-300 ${
                          isOpen
                            ? "text-white"
                            : "text-zinc-200 group-hover:text-white"
                        }`}
                      >
                        {item.question}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen
                            ? "border-[#9E3FFD] bg-[#9E3FFD]/20 text-[#1EE6B4] rotate-45"
                            : "border-white/15 bg-white/[0.03] text-zinc-400 group-hover:border-[#9E3FFD]/50 group-hover:text-white"
                        }`}
                      >
                        <Plus className="w-4 h-4 stroke-[2.2]" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EXPO_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3.5 pr-4 sm:pr-10 text-[14.5px] sm:text-[15.5px] text-zinc-400 font-light leading-[1.72]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </RaritySpotlightCard>
      </SectionReveal>
    </section>
  );
}
