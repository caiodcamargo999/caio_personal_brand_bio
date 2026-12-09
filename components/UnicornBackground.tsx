import React from "react";

/**
 * Zero-JS, GPU-composited volumetric aurora backdrop.
 * Replaces Three.js + Vanta WebGL (~500 KB JS + shader compile lag) with
 * instant Frame-0 paint for near-100% paid-traffic connect rate and 60fps mobile.
 */
export function UnicornBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#06030d]"
    >
      {/* Primary deep violet volumetric glow */}
      <div
        className="absolute -top-[18%] -left-[12%] w-[78vw] h-[78vw] max-w-[960px] max-h-[960px] rounded-full opacity-55 blur-[110px] animate-blob will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 45% 45%, rgba(122, 24, 214, 0.58) 0%, rgba(58, 0, 122, 0.28) 48%, transparent 74%)",
        }}
      />

      {/* Secondary dark magenta / plum volumetric sweep */}
      <div
        className="absolute top-[18%] -right-[14%] w-[72vw] h-[72vw] max-w-[880px] max-h-[880px] rounded-full opacity-50 blur-[120px] animate-blob-reverse animation-delay-2000 will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(138, 11, 80, 0.55) 0%, rgba(76, 8, 92, 0.24) 50%, transparent 75%)",
        }}
      />

      {/* Deep indigo / emerald-mint bottom anchor */}
      <div
        className="absolute -bottom-[20%] left-[20%] w-[68vw] h-[68vw] max-w-[820px] max-h-[820px] rounded-full opacity-40 blur-[130px] animate-blob animation-delay-4000 will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(58, 0, 122, 0.52) 0%, rgba(30, 230, 180, 0.08) 52%, transparent 76%)",
        }}
      />

      {/* Subtle vignette to preserve deep obsidian edge contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 75% at 50% 35%, transparent 35%, rgba(5, 2, 12, 0.72) 100%)",
        }}
      />
    </div>
  );
}
