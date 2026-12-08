"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CircuitBoard } from "@/components/ui/circuit-board";
import { MessageSquare, Lightbulb, Target, Rocket, CheckCircle2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import {
  RaritySpotlightCard,
  SectionReveal,
  EXPO_EASE,
} from "@/components/motion/rarity-motion-suite";

export function ProcessSection() {
  const { t } = useI18n();
  const railRef = useRef<HTMLDivElement>(null);
  const [railProgress, setRailProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setRailProgress(1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = railRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(
        1,
        Math.max(0, (vh * 0.78 - rect.top) / (rect.height * 0.85 + vh * 0.18))
      );
      setRailProgress(p);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const steps = [
    {
      num: "01",
      title: t("process.steps.briefing.title"),
      description: t("process.steps.briefing.description"),
      threshold: 0.05,
    },
    {
      num: "02",
      title: t("process.steps.brainstorm.title"),
      description: t("process.steps.brainstorm.description"),
      threshold: 0.45,
    },
    {
      num: "03",
      title: t("process.steps.execute.title"),
      description: t("process.steps.execute.description"),
      threshold: 0.82,
    },
  ];

  return (
    <section
      className="w-full mt-12 sm:mt-20 lg:mt-24 mb-0 max-w-6xl mx-auto px-4 sm:px-6"
      id="process"
    >
      <SectionReveal>
        <RaritySpotlightCard
          withGrid
          className="w-full p-6 sm:p-10 lg:p-12 xl:p-14 backdrop-blur-2xl"
        >
          {/* Top hairline sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9E3FFD]/50 to-transparent"
          />

          {/* Ambient background glow */}
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-0 w-[420px] h-[420px] bg-[#9E3FFD]/[0.09] blur-[120px] rounded-full pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 right-1/4 w-[320px] h-[320px] bg-[#1EE6B4]/[0.06] blur-[120px] rounded-full pointer-events-none"
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-14">
            {/* Text & Scroll-Filling Step Queue (Centered headers on mobile, left-aligned on desktop) */}
            <div className="flex-1 flex flex-col gap-6 w-full lg:max-w-[53%]">
              {/* Header Block */}
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left gap-4">
                <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.22em] text-zinc-300 bg-white/[0.04] border border-white/[0.09] px-3.5 py-1 rounded-full">
                  [ 03 // EXECUTION & RESULTS ]
                </span>

                <div className="flex flex-col items-center lg:items-start">
                  <h2 className="text-[28px] sm:text-4xl lg:text-[46px] font-bold tracking-[-0.035em] text-white leading-[1.08] text-balance">
                    {t("process.title")}
                  </h2>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.85, ease: EXPO_EASE }}
                    className="h-[3px] w-24 mt-3.5 rounded-full origin-center lg:origin-left bg-gradient-to-r from-[#9E3FFD] via-[#7B46FF] to-[#1EE6B4]"
                  />
                </div>

                <p className="text-zinc-400 text-[15px] sm:text-base font-light leading-relaxed max-w-md text-balance">
                  {t("process.subtitle")}
                </p>
              </div>

              {/* 3-Step Scroll-Filling Queue Rail */}
              <div ref={railRef} className="relative flex flex-col gap-4 mt-2 pl-7">
                {/* Background Track */}
                <div
                  aria-hidden="true"
                  className="absolute left-[11px] top-6 bottom-6 w-[2px] bg-white/[0.08] rounded-full overflow-hidden"
                >
                  <div
                    className="w-full h-full origin-top bg-gradient-to-b from-[#9E3FFD] via-[#7B46FF] to-[#1EE6B4] transition-transform duration-150 ease-out"
                    style={{ transform: `scaleY(${railProgress})` }}
                  />
                </div>

                {steps.map((step) => {
                  const isLit = railProgress >= step.threshold;
                  return (
                    <div
                      key={step.num}
                      className={`relative flex items-start gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isLit
                          ? "bg-[#141322]/90 border-[#9E3FFD]/35 shadow-[0_14px_36px_-18px_rgba(158,63,253,0.4)]"
                          : "bg-white/[0.02] border-white/[0.06] opacity-70"
                      }`}
                    >
                      {/* Rail Node Dot — Centered to exact pixel of vertical track */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[23px] top-6 w-3.5 h-3.5 rounded-full border-2 transition-all duration-500 ${
                          isLit
                            ? "bg-[#1EE6B4] border-[#0b0b10] shadow-[0_0_14px_#1EE6B4]"
                            : "bg-[#141320] border-white/25"
                        }`}
                      />

                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 transition-all duration-500 ${
                          isLit
                            ? "bg-[#9E3FFD]/20 border-[#9E3FFD]/50 text-[#1EE6B4]"
                            : "bg-white/[0.04] border-white/[0.1] text-zinc-400"
                        }`}
                      >
                        <span className="font-mono text-xs font-bold">{step.num}</span>
                      </div>

                      <div className="text-left">
                        <h4 className="text-white font-semibold text-base tracking-tight">
                          {step.title}
                        </h4>
                        <p className="text-zinc-400 text-xs sm:text-sm font-light mt-1 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Deliverable Checkpoints */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2 pt-2">
                {(t("process.extraList") as string[]).map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.07,
                      ease: EXPO_EASE,
                    }}
                    className="flex items-center justify-center sm:justify-start gap-2.5 text-zinc-200 text-xs sm:text-sm bg-white/[0.025] border border-white/[0.06] rounded-xl px-4 py-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1EE6B4] shrink-0" />
                    <span className="font-light">{item}</span>
                  </motion.div>
                ))}
              </div>

              <p className="text-xs sm:text-sm font-mono text-zinc-400 uppercase tracking-wider pt-4 border-t border-white/[0.08] text-center lg:text-left leading-relaxed">
                {t("process.conclusion")}
              </p>
            </div>

            {/* Circuit Board Visualization */}
            <div className="relative z-10 w-full lg:w-[47%] flex flex-col items-center justify-center p-4 sm:p-7 rounded-2xl bg-[#090811]/85 border border-white/[0.09] shadow-inner overflow-hidden">
              <div className="w-full flex items-center justify-between mb-4 px-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                  SIGNAL PIPELINE
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#1EE6B4]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1EE6B4] animate-pulse" />
                  LIVE FLOW
                </span>
              </div>
              <div className="w-full flex justify-center items-center">
                <CircuitBoard
                  nodes={[
                    {
                      id: "briefing",
                      x: 70,
                      y: 120,
                      label: t("process.nodes.briefing"),
                      labelPosition: "bottom",
                      icon: <MessageSquare className="w-4 h-4 text-white" />,
                    },
                    {
                      id: "brainstorm",
                      x: 240,
                      y: 55,
                      label: t("process.nodes.brainstorm"),
                      labelPosition: "top",
                      icon: <Lightbulb className="w-4 h-4 text-[#C084FC]" />,
                    },
                    {
                      id: "strategy",
                      x: 240,
                      y: 185,
                      label: t("process.nodes.strategy"),
                      labelPosition: "bottom",
                      icon: <Target className="w-4 h-4 text-[#9E3FFD]" />,
                    },
                    {
                      id: "execute",
                      x: 410,
                      y: 120,
                      label: t("process.nodes.execute"),
                      labelPosition: "bottom",
                      icon: <Rocket className="w-4 h-4 text-[#1EE6B4]" />,
                    },
                  ]}
                  connections={[
                    { from: "briefing", to: "brainstorm", animated: true },
                    { from: "briefing", to: "strategy", animated: true },
                    { from: "brainstorm", to: "execute", animated: true },
                    { from: "strategy", to: "execute", animated: true },
                  ]}
                  width={480}
                  height={240}
                  traceColor="rgba(158, 63, 253, 0.42)"
                  pulseColor="#1EE6B4"
                  nodeColor="rgba(255, 255, 255, 0.9)"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </RaritySpotlightCard>
      </SectionReveal>
    </section>
  );
}

