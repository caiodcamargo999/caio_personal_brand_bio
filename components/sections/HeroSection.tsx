"use client";

import { useI18n } from "@/lib/i18n";
import React, { useEffect } from "react";
import { Typewriter } from "@/components/ui/typewriter";
import { InteractiveMarquee } from "@/components/ui/interactive-marquee";
import { BackgroundImageTexture } from "@/components/ui/bg-image-texture";
import {
  ActionPillButton,
  GhostPillButton,
  HeroBlurReveal,
} from "@/components/motion/rarity-motion-suite";
import { SiTiktok, SiMeta } from "react-icons/si";

function GoogleAdsLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 192 192"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path
        d="M12.7 136.6 68.4 40.1a22.5 22.5 0 0 1 38.97 22.5L51.67 159.1a22.5 22.5 0 1 1-38.97-22.5Z"
        fill="#FBBC04"
      />
      <path
        d="M179.3 136.6 123.6 40.1a22.5 22.5 0 0 0-38.97 22.5l55.7 96.5a22.5 22.5 0 1 0 38.97-22.5Z"
        fill="#4285F4"
      />
      <circle cx="32.2" cy="147.8" r="22.5" fill="#34A853" />
    </svg>
  );
}

export function HeroSection() {
  const { t } = useI18n();

  const scrollToCalendar = (e?: React.MouseEvent<HTMLElement>) => {
    e?.preventDefault();
    const calendarEl = document.getElementById("book-call");
    if (calendarEl) {
      calendarEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        scrollToCalendar();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section className="relative w-full overflow-hidden">
      {/* Cohesive Rarity Obsidian Ambient Halos */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[360px] sm:w-[900px] sm:h-[520px] bg-gradient-to-b from-[#9E3FFD]/[0.18] via-[#7B46FF]/[0.07] to-transparent blur-[140px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 w-[380px] h-[380px] bg-[#1EE6B4]/[0.06] blur-[130px] rounded-full pointer-events-none -z-10" />

      <BackgroundImageTexture
        variant="grid-noise"
        opacity={0.3}
        className="relative w-full flex flex-col items-center justify-center pt-24 sm:pt-32 lg:pt-40 pb-12 sm:pb-16 px-0"
      >
        <div className="flex flex-col items-center justify-center gap-7 sm:gap-9 lg:gap-11 w-full max-w-6xl mx-auto px-6 min-w-0">
          {/* Top Monospace Technical Tag */}
          <HeroBlurReveal delay={0.02} className="w-full flex items-center justify-center">
            <span className="font-mono text-[9.5px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.22em] text-zinc-300 bg-[#141320]/80 border border-[#9E3FFD]/25 px-3.5 sm:px-4 py-1.5 rounded-full backdrop-blur-md shadow-[0_0_24px_rgba(158,63,253,0.14)] text-center max-w-full whitespace-nowrap">
              [ GROWTH ARCHITECT // PAID MEDIA // AI ]
            </span>
          </HeroBlurReveal>

          {/* Main Display Headline — Properly Wrapped & Centered */}
          <div className="flex flex-col gap-2 sm:gap-3 items-center text-center w-full max-w-[350px] sm:max-w-4xl mx-auto">
            <HeroBlurReveal delay={0.08} className="w-full">
              <h1 className="text-[30px] sm:text-5xl md:text-6xl lg:text-[72px] font-bold text-center leading-[1.08] tracking-[-0.036em] text-white text-balance">
                {t("hero.helpsBusinesses")}
              </h1>
            </HeroBlurReveal>

            <HeroBlurReveal delay={0.14} className="w-full flex justify-center">
              <div className="w-full min-h-[2.3em] sm:min-h-[1.22em] flex items-center justify-center text-center text-[28px] sm:text-5xl md:text-6xl lg:text-[72px] font-extrabold tracking-[-0.036em] leading-[1.1] text-balance">
                <Typewriter
                  words={t("hero.words") as string[]}
                  speed={75}
                  delayBetweenWords={2400}
                  className="bg-gradient-to-r from-[#F5ECFF] via-[#C084FC] to-[#1EE6B4] bg-clip-text text-transparent"
                />
              </div>
            </HeroBlurReveal>
          </div>

          {/* Subheadline Narrative & CTAs — Generous Mobile Whitespace */}
          <HeroBlurReveal
            delay={0.22}
            className="flex flex-col gap-7 sm:gap-8 items-center justify-center w-full max-w-[340px] sm:max-w-2xl text-center mx-auto"
          >
            <p className="text-[15px] sm:text-[17px] lg:text-[18px] font-normal leading-[1.72] sm:leading-[1.78] text-zinc-400 text-center text-balance">
              {t("hero.subheadline.prefix")}
              <span className="text-white font-medium">
                {t("hero.subheadline.role")}
              </span>
              {t("hero.subheadline.middle")}
              <span className="text-white font-medium">
                {t("hero.subheadline.skill1")}
              </span>
              {t("hero.subheadline.comma1")}
              <span className="text-white font-medium">
                {t("hero.subheadline.skill2")}
              </span>
              {t("hero.subheadline.comma2")}
              <span className="text-[#E9D5FF] font-semibold">
                {t("hero.subheadline.skill3")}
              </span>
              {t("hero.subheadline.suffix")}
            </p>

            {/* Signature Magnetic Action Pills — Centered & Collision-Free */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3.5 sm:gap-4 items-center justify-center w-full pt-1">
              <ActionPillButton
                href="#book-call"
                onClick={scrollToCalendar}
                size="lg"
                shortcut="⌘K"
                className="w-full max-w-[310px] sm:max-w-none sm:w-auto sm:min-w-[230px]"
              >
                {t("hero.bookCall")}
              </ActionPillButton>

              <GhostPillButton
                href="https://rarityagency.io"
                size="lg"
                className="w-full max-w-[310px] sm:max-w-none sm:w-auto sm:min-w-[210px]"
              >
                {t("hero.seeWork")}
              </GhostPillButton>

              {/* The AI Ad Desk offer: full row below the two main buttons */}
              <div className="w-full flex justify-center">
                <GhostPillButton
                  href="https://aiaddesk.caiodcamargo.com"
                  size="lg"
                  className="w-full max-w-[310px] max-[360px]:text-[13px] max-[360px]:pl-4 sm:max-w-none sm:w-auto sm:min-w-[210px]"
                >
                  {t("hero.aiAdDesk")}
                </GhostPillButton>
              </div>
            </div>

            {/* Availability Statement — Clean Centered Inline Dot */}
            <p className="text-zinc-400 font-mono text-[10.5px] sm:text-xs tracking-[0.08em] uppercase leading-[1.65] text-center max-w-[310px] sm:max-w-xl text-balance pt-1">
              <span className="relative inline-flex h-2 w-2 mr-2 align-[1px]">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1EE6B4] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1EE6B4] shadow-[0_0_8px_#1EE6B4]"></span>
              </span>
              {t("hero.openForProjects")}
            </p>
          </HeroBlurReveal>

          {/* Marquee Ticker: Ads Platforms in Obsidian Glass Pills with Edge Fade Mask */}
          <HeroBlurReveal
            delay={0.32}
            className="w-full max-w-4xl min-w-0 overflow-hidden flex flex-col items-center mt-3 sm:mt-5"
          >
            <div className="w-full marquee-mask">
              <InteractiveMarquee speed={65} className="py-2">
                <div className="flex items-center gap-2.5 sm:gap-3 bg-[#12111d]/85 hover:bg-[#191729] border border-white/[0.08] hover:border-[#9E3FFD]/40 transition-all duration-300 hover:-translate-y-0.5 rounded-2xl py-2.5 px-5 sm:py-3 sm:px-6 text-zinc-200 mx-2.5 sm:mx-3 shadow-lg shadow-black/70">
                  <GoogleAdsLogo className="h-[22px] w-[22px] sm:h-[28px] sm:w-[28px] shrink-0" />
                  <span className="text-sm sm:text-base font-semibold tracking-tight whitespace-nowrap text-white">
                    Google Ads
                  </span>
                </div>
                <div className="flex items-center gap-2.5 sm:gap-3 bg-[#12111d]/85 hover:bg-[#191729] border border-white/[0.08] hover:border-[#9E3FFD]/40 transition-all duration-300 hover:-translate-y-0.5 rounded-2xl py-2.5 px-5 sm:py-3 sm:px-6 text-zinc-200 mx-2.5 sm:mx-3 shadow-lg shadow-black/70">
                  <SiMeta size={22} className="text-[#0668E1] shrink-0 sm:w-[26px] sm:h-[26px]" />
                  <span className="text-sm sm:text-base font-semibold tracking-tight whitespace-nowrap text-white">
                    Meta Ads
                  </span>
                </div>
                <div className="flex items-center gap-2.5 sm:gap-3 bg-[#12111d]/85 hover:bg-[#191729] border border-white/[0.08] hover:border-[#9E3FFD]/40 transition-all duration-300 hover:-translate-y-0.5 rounded-2xl py-2.5 px-5 sm:py-3 sm:px-6 text-zinc-200 mx-2.5 sm:mx-3 shadow-lg shadow-black/70">
                  <SiTiktok
                    size={22}
                    className="text-white shrink-0 sm:w-[26px] sm:h-[26px]"
                    style={{
                      filter:
                        "drop-shadow(2px 2px 0 #FE2C55) drop-shadow(-2px -2px 0 #25F4EE)",
                    }}
                  />
                  <span className="text-sm sm:text-base font-semibold tracking-tight whitespace-nowrap text-white">
                    TikTok Ads
                  </span>
                </div>
              </InteractiveMarquee>
            </div>
          </HeroBlurReveal>
        </div>
      </BackgroundImageTexture>
    </section>
  );
}
