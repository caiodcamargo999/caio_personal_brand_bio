"use client";

import * as React from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

/* =========================================================================
   1. PRECISION CUSTOM BRAND CURSOR (Desktop fine-pointer mouse only)
   ========================================================================= */
export function RarityCursor() {
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const html = document.documentElement;
    const el = document.createElement("div");
    el.className = "rarity-cursor";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML =
      '<svg viewBox="0 0 30 30"><path d="M5 5 24 12.2 15.4 15.8 11.6 24.6Z"/></svg>';
    document.body.appendChild(el);
    html.classList.add("has-rarity-cursor");

    const LINK_SELECTOR =
      'a, button, [role="button"], select, label, summary, [data-cursor="pointer"]';

    let mx = 0;
    let my = 0;
    let started = false;

    const inspectTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return;
      // Hide custom cursor cleanly over iframes (e.g. Cal.com embed)
      if (target.tagName === "IFRAME" || target.closest("iframe, [data-cal-embed]")) {
        el.classList.remove("is-on");
        return;
      }
      if (started) el.classList.add("is-on");
      el.classList.toggle("is-link", Boolean(target.closest(LINK_SELECTOR)));

      const purpleHost = target.closest(
        '[data-surface="purple"], .rarity-action-pill'
      );
      const lightHost = target.closest('[data-surface="light"]');
      el.classList.toggle("is-on-purple", Boolean(purpleHost));
      el.classList.toggle("is-on-light", !purpleHost && Boolean(lightHost));
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
      if (!started) {
        started = true;
        el.classList.add("is-on");
      }
      el.style.transform = `translate3d(${mx}px,${my}px,0)`;
      inspectTarget(e.target);
    };

    const onScroll = () => {
      if (started) {
        inspectTarget(document.elementFromPoint(mx, my));
      }
    };

    const onDown = () => el.classList.add("is-down");
    const onUp = () => el.classList.remove("is-down");
    const onLeave = () => el.classList.remove("is-on");
    const onEnter = () => {
      if (started) el.classList.add("is-on");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    html.addEventListener("mouseleave", onLeave);
    html.addEventListener("mouseenter", onEnter);

    return () => {
      html.classList.remove("has-rarity-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      html.removeEventListener("mouseleave", onLeave);
      html.removeEventListener("mouseenter", onEnter);
      el.remove();
    };
  }, []);

  return null;
}

/* =========================================================================
   2. TOP EDGE SCROLL PROGRESS HAIRLINE BAR
   ========================================================================= */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left pointer-events-none bg-gradient-to-r from-[#9E3FFD] via-[#7B46FF] to-[#1EE6B4] shadow-[0_0_12px_rgba(158,63,253,0.85)]"
    />
  );
}

/* =========================================================================
   3. MAGNETIC ACTION PILL WITH ROTATING ARROW (-45deg on hover)
   ========================================================================= */
export function ActionPillButton({
  href,
  onClick,
  children,
  shortcut,
  size = "default",
  className,
}: {
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  children: React.ReactNode;
  shortcut?: string;
  size?: "sm" | "default" | "lg";
  className?: string;
}) {
  const sizeClasses =
    size === "sm"
      ? "text-[12px] py-1 pr-1 pl-3.5 gap-2.5"
      : size === "lg"
      ? "text-[14.5px] sm:text-[16px] h-[52px] sm:h-[54px] py-1.5 pr-1.5 pl-6 sm:pl-7 gap-3 sm:gap-5"
      : "text-[14px] sm:text-[15px] h-[46px] sm:h-[48px] py-1.5 pr-1.5 pl-5 sm:pl-6 gap-3 sm:gap-4";

  const iconSizeClasses =
    size === "sm" ? "w-7 h-7" : size === "lg" ? "w-10 h-10" : "w-9 h-9";

  const content = (
    <>
      <span className="flex-1 flex items-center justify-center sm:justify-start gap-2 whitespace-nowrap text-center">
        <span>{children}</span>
        {shortcut && (
          <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono rounded bg-black/25 border border-white/15 text-white/80">
            {shortcut}
          </span>
        )}
      </span>
      <span className={cn("rarity-action-pill__ico", iconSizeClasses)}>
        <ArrowRight className={cn(size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4", "stroke-[2.4]")} />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={cn("rarity-action-pill", sizeClasses, className)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("rarity-action-pill", sizeClasses, className)}
    >
      {content}
    </button>
  );
}

/* =========================================================================
   4. SECONDARY OBSIDIAN GLASS PILL (External / Secondary Action)
   ========================================================================= */
export function GhostPillButton({
  href,
  target,
  rel,
  onClick,
  children,
  size = "lg",
  className,
}: {
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  children: React.ReactNode;
  size?: "default" | "lg";
  className?: string;
}) {
  const sizeClasses =
    size === "lg"
      ? "text-[14.5px] sm:text-[16px] h-[52px] sm:h-[54px] py-1.5 pr-1.5 pl-6 sm:pl-7 gap-3 sm:gap-5"
      : "text-[14px] sm:text-[15px] h-[46px] sm:h-[48px] py-1.5 pr-1.5 pl-5 sm:pl-6 gap-3 sm:gap-4";

  const iconSizeClasses = size === "lg" ? "w-10 h-10" : "w-9 h-9";

  const content = (
    <>
      <span className="flex-1 text-center sm:text-left whitespace-nowrap">
        {children}
      </span>
      <span className={cn("rarity-ghost-pill__ico", iconSizeClasses)}>
        <ArrowUpRight className="h-4 w-4 stroke-[2.2]" />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={cn("rarity-ghost-pill", sizeClasses, className)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("rarity-ghost-pill", sizeClasses, className)}
    >
      {content}
    </button>
  );
}

/* =========================================================================
   5. HERO BLUR-SCALE REVEAL (Apple/Rarity blur -> crisp reveal)
   ========================================================================= */
export function HeroBlurReveal({
  children,
  className,
  delay = 0.05,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.975, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.85, delay, ease: EXPO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* =========================================================================
   6. VIEWPORT SECTION REVEAL (Smooth blur-lift on scroll entry)
   ========================================================================= */
export function SectionReveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.985, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.8, delay, ease: EXPO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* =========================================================================
   7. WORD-BY-WORD SCROLL-SCRUBBED KINETIC STATEMENT + HAND-DRAWN RING
   ========================================================================= */
export function KineticStatement({
  text,
  accentWords = [],
  ringWord,
  className,
}: {
  text: string;
  accentWords?: string[];
  ringWord?: string;
  className?: string;
}) {
  const ref = React.useRef<HTMLParagraphElement>(null);
  const words = React.useMemo(() => text.trim().split(/\s+/), [text]);
  const [litCount, setLitCount] = React.useState(0);

  React.useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setLitCount(words.length);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -vh || r.top > vh * 2) return;
      const p = Math.min(
        1,
        Math.max(0, (vh * 0.86 - r.top) / (vh * 0.44 + r.height * 0.52))
      );
      setLitCount(Math.max(1, Math.round(p * words.length)));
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
  }, [words.length]);

  const normalize = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[.,!?;:()—–"'“”’]/g, "");

  const accentSet = React.useMemo(
    () => new Set(accentWords.map(normalize)),
    [accentWords]
  );
  const ringNorm = ringWord ? normalize(ringWord) : "";

  return (
    <p
      ref={ref}
      aria-label={text}
      className={cn(
        "mx-auto max-w-[18em] text-center text-2xl sm:text-3xl md:text-4xl lg:text-[46px] font-semibold leading-[1.14] tracking-[-0.03em] text-balance",
        className
      )}
    >
      {words.map((word, idx) => {
        const isLit = idx < litCount;
        const norm = normalize(word);
        const isAccent = accentSet.has(norm);
        const isRing = Boolean(ringNorm && norm === ringNorm);

        return (
          <React.Fragment key={`${word}-${idx}`}>
            <span
              aria-hidden="true"
              className={cn(
                "relative inline-block transition-colors duration-500 ease-out",
                isRing && "mx-[0.1em]",
                !isLit && "text-white/[0.18]",
                isLit && !isAccent && !isRing && "text-white",
                isLit && isAccent && "text-[#1EE6B4]",
                isLit && isRing && "text-[#C084FC]"
              )}
            >
              {word}
              {isRing && (
                <svg
                  viewBox="0 0 200 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[12%] -top-[14%] h-[128%] w-[124%] overflow-visible"
                >
                  <path
                    pathLength={1}
                    d="M108 9C60 4 14 18 9 47c-5 31 44 47 98 45 52-2 87-21 84-47-3-27-44-38-92-35-31 2-58 10-71 20"
                    fill="none"
                    stroke="#9E3FFD"
                    strokeWidth={3.5}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    style={{
                      strokeDasharray: 1,
                      strokeDashoffset: isLit ? 0 : 1,
                      transition:
                        "stroke-dashoffset 1.1s cubic-bezier(0.65,0,0.35,1) 0.15s",
                    }}
                  />
                </svg>
              )}
            </span>
            {idx < words.length - 1 ? " " : null}
          </React.Fragment>
        );
      })}
    </p>
  );
}

/* =========================================================================
   8. DRIFTING WAVE STATEMENT BANNER BACKGROUND (200% Looping Sine Wave)
   ========================================================================= */
export function WaveDriftBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-45"
    >
      <div className="flex w-[200%] h-full items-center animate-rarity-drift">
        {[0, 1].map((idx) => (
          <svg
            key={idx}
            viewBox="0 0 1200 220"
            preserveAspectRatio="none"
            className="w-1/2 h-full shrink-0"
          >
            <path
              d="M0 110 C 150 30, 300 190, 450 110 C 600 30, 750 190, 900 110 C 1050 30, 1125 150, 1200 110"
              fill="none"
              stroke="rgba(158, 63, 253, 0.35)"
              strokeWidth="1.5"
            />
            <path
              d="M0 128 C 180 195, 340 40, 520 128 C 700 210, 860 55, 1020 128 C 1100 165, 1160 110, 1200 128"
              fill="none"
              stroke="rgba(30, 230, 180, 0.22)"
              strokeWidth="1.25"
            />
          </svg>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   9. INTERACTIVE SPOTLIGHT CARD (Cursor-following purple/mint radial border)
   ========================================================================= */
export function RaritySpotlightCard({
  children,
  className,
  withGrid = false,
  active = false,
}: {
  children: React.ReactNode;
  className?: string;
  withGrid?: boolean;
  active?: boolean;
}) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState({ x: 50, y: 50, hovered: false });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    setPos({
      x: e.clientX - r.left,
      y: e.clientY - r.top,
      hovered: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={() => setPos((p) => ({ ...p, hovered: false }))}
      className={cn(
        "relative overflow-hidden rounded-3xl border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        withGrid && "rarity-grid-card",
        active
          ? "bg-[#12111d]/95 border-[#9E3FFD]/45 shadow-[0_24px_70px_-20px_rgba(158,63,253,0.28)]"
          : "bg-[#0e0d16]/[0.88] border-white/[0.09] hover:border-[#9E3FFD]/35 shadow-2xl shadow-black/80",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
        style={{
          opacity: pos.hovered ? 1 : 0,
          background: `radial-gradient(400px circle at ${pos.x}px ${pos.y}px, rgba(158, 63, 253, 0.18), rgba(30, 230, 180, 0.06) 45%, transparent 72%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
