"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useI18n } from "@/lib/i18n";
import {
  RaritySpotlightCard,
  SectionReveal,
} from "@/components/motion/rarity-motion-suite";

const Cal = dynamic(() => import("@calcom/embed-react"), {
  ssr: false,
  loading: () => (
    <div className="w-full min-h-[540px] sm:min-h-[620px] flex flex-col items-center justify-center gap-3 p-8 text-center">
      <div className="w-8 h-8 rounded-full border-2 border-[#9E3FFD]/30 border-t-[#1EE6B4] animate-spin" />
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
        Loading calendar...
      </span>
    </div>
  ),
});

export function ContactFooter() {
  const { t, locale } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldLoadCal, setShouldLoadCal] = useState(false);

  const isPortuguese = locale === "pt";
  const calNamespace = isPortuguese
    ? "auditoria-de-growth-marketing"
    : "free-growth-audit";
  const calLink = isPortuguese
    ? "caiodecamargo/auditoria-de-growth-marketing"
    : "caiodecamargo/free-growth-audit";

  // Pre-mount Cal.com cleanly when user approaches #book-call (700px margin) or arrives via hash
  useEffect(() => {
    if (shouldLoadCal) return;

    if (typeof window !== "undefined" && window.location.hash === "#book-call") {
      setShouldLoadCal(true);
      return;
    }

    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoadCal(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadCal(true);
          observer.disconnect();
        }
      },
      { rootMargin: "700px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadCal]);

  // Configure Cal.com UI only once the embed is mounted
  useEffect(() => {
    if (!shouldLoadCal) return;
    let isMounted = true;
    (async function () {
      const { getCalApi } = await import("@calcom/embed-react");
      const cal = await getCalApi({ namespace: calNamespace });
      if (!isMounted) return;
      cal("ui", {
        theme: "dark",
        cssVarsPerTheme: {
          light: { "cal-brand": "#5f0f65" },
          dark: { "cal-brand": "#9316c0" },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
    return () => {
      isMounted = false;
    };
  }, [shouldLoadCal, calNamespace]);

  return (
    <section
      ref={sectionRef}
      id="book-call"
      className="relative flex w-full items-center justify-center px-4 sm:px-6 mt-14 sm:mt-20 lg:mt-24 mb-12 sm:mb-20 scroll-mt-24"
    >
      {/* Ambient Rarity Purple/Mint Aura */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[820px] h-[360px] sm:h-[480px] bg-gradient-to-r from-[#9E3FFD]/20 via-[#7B46FF]/[0.12] to-[#1EE6B4]/[0.12] blur-[140px] rounded-full pointer-events-none -z-10"
      />

      <div className="mx-auto max-w-6xl w-full text-center">
        <SectionReveal>
          <RaritySpotlightCard
            withGrid
            className="w-full px-5 py-8 sm:p-10 lg:p-14 backdrop-blur-2xl"
          >
            {/* Top hairline sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9E3FFD]/70 to-transparent"
            />

            <div className="relative flex flex-col items-center text-center">
              {/* Top Tag */}
              <div className="flex items-center justify-center gap-2 mb-5 sm:mb-6">
                <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#1EE6B4] bg-[#1EE6B4]/[0.08] border border-[#1EE6B4]/25 px-3.5 py-1 rounded-full">
                  [ 04 // INITIATE PARTNERSHIP ]
                </span>
              </div>

              <h2 className="text-[26px] font-bold sm:text-4xl lg:text-[50px] tracking-[-0.035em] text-white mb-5 max-w-[330px] sm:max-w-3xl leading-[1.1] text-balance">
                {t("finalCta.title")}
              </h2>

              <p className="text-zinc-400 text-[15px] sm:text-lg max-w-[330px] sm:max-w-2xl leading-[1.7] mb-8 sm:mb-10 font-light text-balance">
                {t("finalCta.description")}
              </p>

              {/* Inline Cal.com Calendar (Deferred until near viewport for 100% hero connect rate) */}
              <div
                data-cal-embed="true"
                className="w-full min-h-[540px] sm:min-h-[620px] rounded-2xl border border-white/[0.08] bg-[#0a0912]/90 overflow-hidden text-left shadow-inner"
              >
                {shouldLoadCal ? (
                  <Cal
                    key={calNamespace}
                    namespace={calNamespace}
                    calLink={calLink}
                    style={{ width: "100%", height: "100%", overflow: "scroll" }}
                    config={{
                      layout: "month_view",
                      useSlotsViewOnSmallScreen: "true",
                    }}
                  />
                ) : (
                  <div className="w-full min-h-[540px] sm:min-h-[620px] flex flex-col items-center justify-center gap-3 p-8 text-center">
                    <div className="w-7 h-7 rounded-full border-2 border-[#9E3FFD]/30 border-t-[#1EE6B4] animate-spin" />
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
                      {isPortuguese ? "Preparando agenda..." : "Preparing calendar..."}
                    </span>
                  </div>
                )}
              </div>

              <p className="mt-8 text-[11px] sm:text-xs font-mono tracking-[0.16em] uppercase text-zinc-400 leading-relaxed max-w-[300px] sm:max-w-none">
                {t("finalCta.footer")}
              </p>
            </div>
          </RaritySpotlightCard>
        </SectionReveal>
      </div>
    </section>
  );
}
