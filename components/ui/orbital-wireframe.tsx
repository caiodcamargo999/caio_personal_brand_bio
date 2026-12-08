"use client";

import React, { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

interface OrbitalWireframeProps {
  activeIndex: number;
  services: Array<{ title: string; id: string }>;
}

export function OrbitalWireframe({ activeIndex, services }: OrbitalWireframeProps) {
  const activeService = services[activeIndex] || services[0];

  // Cohesive Rarity Obsidian + Purple + Mint orbit configs
  const stepConfigs = [
    { rotateX: 62, rotateY: 18, rotateZ: 15, badgeX: 180, badgeY: 100, color: "#9E3FFD" },
    { rotateX: 45, rotateY: 55, rotateZ: -25, badgeX: 170, badgeY: 150, color: "#1EE6B4" },
    { rotateX: 70, rotateY: -35, rotateZ: 40, badgeX: 190, badgeY: 180, color: "#C084FC" },
    { rotateX: 30, rotateY: 70, rotateZ: 60, badgeX: 175, badgeY: 220, color: "#7B46FF" },
  ];

  const currentConfig = stepConfigs[activeIndex % stepConfigs.length];

  return (
    <div className="relative w-full flex flex-col items-center justify-center gap-6 pointer-events-none select-none">
      {/* Deep ambient sphere glow */}
      <div
        className="absolute w-[220px] h-[220px] rounded-full blur-[80px] opacity-25 transition-all duration-700 pointer-events-none"
        style={{ backgroundColor: currentConfig.color }}
      />

      {/* SVG 3D Wireframe Sphere */}
      <div className="relative w-[250px] h-[250px] xl:w-[280px] xl:h-[280px] flex items-center justify-center">
        {/* Outer Circular Boundary */}
        <div className="absolute inset-0 rounded-full border border-white/[0.08] shadow-inner" />

        {/* Ring 1 (Horizontal tilted orbit) */}
        <motion.div
          animate={{
            rotateX: currentConfig.rotateX,
            rotateY: currentConfig.rotateY,
            rotateZ: [0, 360],
          }}
          transition={{
            rotateZ: { duration: 24, repeat: Infinity, ease: "linear" },
            rotateX: { duration: 0.8, ease: "easeInOut" },
            rotateY: { duration: 0.8, ease: "easeInOut" },
          }}
          style={{ transformStyle: "preserve-3d" }}
          className="absolute w-full h-full rounded-full border border-white/20"
        />

        {/* Ring 2 (Vertical tilted orbit) */}
        <motion.div
          animate={{
            rotateX: currentConfig.rotateX + 45,
            rotateY: currentConfig.rotateY - 40,
            rotateZ: [360, 0],
          }}
          transition={{
            rotateZ: { duration: 32, repeat: Infinity, ease: "linear" },
            rotateX: { duration: 0.8, ease: "easeInOut" },
            rotateY: { duration: 0.8, ease: "easeInOut" },
          }}
          style={{ transformStyle: "preserve-3d" }}
          className="absolute w-[92%] h-[92%] rounded-full border border-white/15"
        />

        {/* Ring 3 (Diagonal active highlight orbit) */}
        <motion.div
          animate={{
            rotateX: -currentConfig.rotateX + 20,
            rotateY: currentConfig.rotateY + 60,
            rotateZ: [0, 360],
          }}
          transition={{
            rotateZ: { duration: 20, repeat: Infinity, ease: "linear" },
            rotateX: { duration: 0.8, ease: "easeInOut" },
            rotateY: { duration: 0.8, ease: "easeInOut" },
          }}
          style={{
            transformStyle: "preserve-3d",
            borderColor: `${currentConfig.color}95`,
            boxShadow: `0 0 18px ${currentConfig.color}45`,
          }}
          className="absolute w-[80%] h-[80%] rounded-full border-2 transition-colors duration-500"
        />

        {/* Center Nucleus / Core */}
        <div
          className="absolute w-3 h-3 rounded-full bg-white shadow-[0_0_16px_rgba(255,255,255,0.9)]"
        />
      </div>

      {/* Centered Active Lever Pill — Zero Edge Clipping */}
      <motion.div
        key={activeIndex}
        initial={{ opacity: 0, y: 8, scale: 0.94, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center gap-2.5 bg-[#0a0914]/95 border border-white/15 rounded-full py-1.5 px-4 shadow-2xl backdrop-blur-xl"
      >
        <span
          className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold text-[#0b0b10]"
          style={{ backgroundColor: currentConfig.color }}
        >
          0{activeIndex + 1}
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-white whitespace-nowrap">
          {activeService?.title}
        </span>
      </motion.div>
    </div>
  );
}
