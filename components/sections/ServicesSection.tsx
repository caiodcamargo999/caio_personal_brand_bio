"use client";

import React, { useState, useEffect, useRef } from "react";
import { useI18n } from "@/lib/i18n";
import { OrbitalWireframe } from "@/components/ui/orbital-wireframe";
import {
  KineticStatement,
  WaveDriftBackdrop,
  RaritySpotlightCard,
  SectionReveal,
} from "@/components/motion/rarity-motion-suite";

export function ServicesSection() {
  const { t, locale } = useI18n();
  const [activeIndex, setActiveIndex] = useState(0);

  const services =
    (t("services.items") as Array<{ title: string; description: string }>) || [];

  const formattedServices = services.map((s, idx) => ({
    id: `service-${idx}`,
    title: s.title,
    description: s.description,
  }));

  const statementConfig = {
    en: {
      text: "We built our strategy around the biggest growth levers for today's brands.",
      accentWords: ["growth", "levers"],
      ringWord: "biggest",
    },
    pt: {
      text: "Construímos nossa estratégia em torno das maiores alavancas de crescimento para marcas modernas.",
      accentWords: ["alavancas", "crescimento"],
      ringWord: "maiores",
    },
    es: {
      text: "Construimos nuestra estrategia en torno a las mayores palancas de crecimiento para marcas modernas.",
      accentWords: ["palancas", "crecimiento"],
      ringWord: "mayores",
    },
  }[locale] || {
    text: "We built our strategy around the biggest growth levers for today's brands.",
    accentWords: ["growth", "levers"],
    ringWord: "biggest",
  };

  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Zero-jank IntersectionObserver centered on viewport
  useEffect(() => {
    const els = itemRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-step-index"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [formattedServices.length]);

  const jumpToLever = (index: number) => {
    setActiveIndex(index);
    itemRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const totalSteps = Math.max(1, formattedServices.length);
  const ringProgress = (activeIndex + 1) / totalSteps;

  return (
    <section
      className="relative w-full overflow-x-clip mt-14 sm:mt-20 lg:mt-24"
      id="services"
    >
      {/* ---------------------------------------------------- */}
      {/* 1. DRIFTING WAVE + KINETIC SCROLL STATEMENT BANNER   */}
      {/* ---------------------------------------------------- */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-10 sm:mb-14">
        <SectionReveal>
          <div className="relative w-full py-12 sm:py-20 lg:py-24 px-5 sm:px-10 rounded-3xl border border-white/[0.09] bg-[#0d0c16]/90 backdrop-blur-2xl overflow-hidden flex flex-col items-center justify-center text-center shadow-2xl shadow-black/90">
            {/* Ambient Rarity Purple/Mint Glow */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[320px] bg-[radial-gradient(ellipse_75%_60%_at_50%_0%,rgba(158,63,253,0.34)_0%,rgba(123,70,255,0.12)_45%,transparent_78%)] pointer-events-none blur-xl"
            />

            {/* Looping 200%-width Dual-Stroke Sine Wave */}
            <WaveDriftBackdrop />

            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-5 sm:gap-6">
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#1EE6B4] bg-[#1EE6B4]/[0.08] border border-[#1EE6B4]/25 px-3.5 py-1 rounded-full backdrop-blur-md">
                [ 02 // CORE GROWTH LEVERS ]
              </span>

              <KineticStatement
                text={statementConfig.text}
                accentWords={statementConfig.accentWords}
                ringWord={statementConfig.ringWord}
                className="text-[24px] sm:text-3xl md:text-4xl lg:text-[44px] leading-[1.16]"
              />

              <p className="text-zinc-400 text-sm sm:text-base max-w-xl font-light leading-relaxed text-balance">
                {t("services.subtitle")}
              </p>
            </div>
          </div>
        </SectionReveal>
      </div>

      {/* ---------------------------------------------------- */}
      {/* 2. INTERACTIVE SCROLL LEVERS & STICKY 3D ORBIT STAGE */}
      {/* ---------------------------------------------------- */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-8 sm:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left Column: Scrollable Illuminated Lever Cards */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-7">
            {formattedServices.map((service, index) => {
              const isActive = activeIndex === index;
              const numLabel = String(index + 1).padStart(2, "0");

              return (
                <div
                  key={service.id}
                  data-step-index={index}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  onClick={() => setActiveIndex(index)}
                  className="cursor-pointer"
                >
                  <RaritySpotlightCard
                    withGrid
                    active={isActive}
                    className={`p-7 sm:p-8 lg:p-9 transition-all duration-500 ${
                      isActive
                        ? "opacity-100"
                        : "opacity-75 lg:opacity-65 hover:opacity-95"
                    }`}
                  >
                    {/* Animated Active Gradient Bar (Centered top bar on mobile, left edge bar on desktop) */}
                    <div
                      aria-hidden="true"
                      className={`absolute top-0 left-1/2 -translate-x-1/2 h-[3px] w-20 rounded-b-full lg:left-0 lg:translate-x-0 lg:top-6 lg:bottom-6 lg:h-auto lg:w-[3px] lg:rounded-b-none lg:rounded-r-full transition-all duration-500 ${
                        isActive
                          ? "bg-gradient-to-r lg:bg-gradient-to-b from-[#9E3FFD] via-[#7B46FF] to-[#1EE6B4] opacity-100 shadow-[0_0_16px_rgba(158,63,253,0.85)]"
                          : "bg-white/10 opacity-0"
                      }`}
                    />

                    {/* Giant Architectural Watermark Counter */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none select-none absolute -bottom-3 right-5 font-mono text-[68px] sm:text-[96px] font-bold leading-none tracking-tighter transition-colors duration-500 ${
                        isActive
                          ? "bg-gradient-to-b from-[#9E3FFD]/25 to-transparent bg-clip-text text-transparent"
                          : "text-white/[0.03]"
                      }`}
                    >
                      {numLabel}
                    </span>

                    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                      {/* Number Badge */}
                      <div className="flex items-center justify-center lg:justify-start gap-3 mb-5">
                        <span
                          className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono text-xs font-semibold transition-all duration-500 ${
                            isActive
                              ? "border-[#9E3FFD] bg-[#9E3FFD]/20 text-[#1EE6B4] shadow-[0_0_18px_rgba(158,63,253,0.45)]"
                              : "border-white/15 bg-white/[0.03] text-zinc-400"
                          }`}
                        >
                          {numLabel}
                        </span>
                        <span
                          className={`font-mono text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                            isActive ? "text-[#1EE6B4]" : "text-zinc-500"
                          }`}
                        >
                          LEVER {numLabel}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-[-0.025em] leading-tight">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="mt-4 sm:mt-5 text-zinc-300/90 text-[15px] sm:text-base lg:text-[17px] font-light leading-[1.7] max-w-[320px] sm:max-w-xl text-balance lg:text-wrap">
                        {service.description}
                      </p>
                    </div>
                  </RaritySpotlightCard>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky 3D Orbital Geometry + Live Circular Progress Ring */}
          <div className="hidden lg:flex lg:col-span-5 sticky top-28 h-[510px] items-center justify-center">
            <RaritySpotlightCard
              withGrid
              className="w-full h-full p-6 backdrop-blur-2xl"
            >
              <div className="relative w-full h-full flex flex-col items-center justify-between">
                {/* Top HUD: Circular Progress Ring + Step Readout */}
                <div className="w-full flex items-center justify-between px-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                    SYSTEM ARCHITECTURE
                  </span>

                  <div className="flex items-center gap-2.5">
                    <div className="relative w-9 h-9 flex items-center justify-center">
                      <svg className="w-9 h-9 -rotate-90" viewBox="0 0 36 36">
                        <circle
                          cx="18"
                          cy="18"
                          r="15"
                          fill="none"
                          stroke="rgba(255,255,255,0.1)"
                          strokeWidth="2.2"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="15"
                          fill="none"
                          stroke="url(#rarityRingGrad)"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          pathLength={100}
                          style={{
                            strokeDasharray: 100,
                            strokeDashoffset: 100 - ringProgress * 100,
                            transition:
                              "stroke-dashoffset 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                          }}
                        />
                        <defs>
                          <linearGradient
                            id="rarityRingGrad"
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="100%"
                          >
                            <stop offset="0%" stopColor="#9E3FFD" />
                            <stop offset="100%" stopColor="#1EE6B4" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <span className="absolute font-mono text-[10px] font-bold text-white">
                        0{activeIndex + 1}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500">
                      / 0{totalSteps}
                    </span>
                  </div>
                </div>

                {/* Center: 3D Orbital Wireframe */}
                <div className="flex-1 w-full flex items-center justify-center">
                  <OrbitalWireframe
                    activeIndex={activeIndex}
                    services={formattedServices}
                  />
                </div>

                {/* Bottom Clickable Step Dot Rail */}
                <div className="w-full flex items-center justify-center gap-2.5 pt-2">
                  {formattedServices.map((service, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => jumpToLever(idx)}
                        aria-label={`Jump to ${service.title}`}
                        className={`h-2 rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          active
                            ? "w-8 bg-gradient-to-r from-[#9E3FFD] to-[#1EE6B4] shadow-[0_0_12px_rgba(158,63,253,0.7)]"
                            : "w-2 bg-white/20 hover:bg-white/45"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </RaritySpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}


