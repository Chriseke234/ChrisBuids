"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TECH_STACK } from "@/data/techStack";
import { AsteriskIcon } from "./AsteriskIcon";
import { MagneticButton } from "./MagneticButton";

const categories = ["Frontend", "Backend & Data", "AI & Integrations", "Infrastructure"] as const;

// Emil Kowalski iOS-like drawer curve & snappy ease-out
const EASE_DRAWER: [number, number, number, number] = [0.32, 0.72, 0, 1];
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export const TechArsenal: React.FC = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  // Allow closing drawer with Escape key
  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsDrawerOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDrawerOpen]);

  const filteredCategories = categories.filter(
    (cat) => activeCategory === "All" || activeCategory === cat
  );

  return (
    <div className="w-full space-y-8">
      {/* Compact Teaser Cards Grid (Page Preview) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {categories.map((category, idx) => {
          const items = TECH_STACK.filter((item) => item.category === category);
          const topTools = items.slice(0, 3).map((i) => i.name).join(" · ");

          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category);
                setIsDrawerOpen(true);
              }}
              className="text-left glass-panel glass-panel-hover p-6 cursor-pointer group flex flex-col justify-between space-y-4 active:scale-[0.98]"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    0{idx + 1}
                  </span>
                  <AsteriskIcon
                    size={13}
                    color="#39FF6A"
                    className="opacity-70 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:rotate-45 group-hover:opacity-100"
                  />
                </div>

                <h3 className="font-display font-semibold text-lg text-white tracking-[-0.02em] group-hover:text-[#39FF6A] transition-colors duration-200 mb-1.5">
                  {category}
                </h3>

                <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                  {topTools} &amp; more
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between font-mono text-xs tabular-nums">
                <span className="text-zinc-400">{items.length} tools</span>
                <span className="text-[#39FF6A] font-medium">Open →</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Drawer Trigger CTA Button */}
      <div className="text-center pt-1">
        <MagneticButton
          onClick={() => {
            setActiveCategory("All");
            setIsDrawerOpen(true);
          }}
          variant="whatsapp"
        >
          <span className="flex items-center gap-2">
            <span>Explore Full Tech Arsenal</span>
            <AsteriskIcon size={14} color="#0A0A0A" spin />
          </span>
        </MagneticButton>
      </div>

      {/* Slide-Over Animated Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-[#0A0A0A]/75 backdrop-blur-sm"
            />

            {/* Slide-out Panel (Emil's iOS drawer curve) */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: EASE_DRAWER }}
              className="relative w-full max-w-2xl bg-[#0D0D0F] border-l border-white/[0.08] h-[100dvh] overflow-y-auto p-6 sm:p-9 shadow-2xl z-10 space-y-7 bg-grid-pattern"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-5 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <AsteriskIcon size={20} color="#39FF6A" spin />
                  <div>
                    <h2 className="font-display font-semibold text-xl sm:text-2xl text-white tracking-[-0.025em]">
                      Tech &amp; Tooling Arsenal
                    </h2>
                    <p className="font-sans text-xs text-zinc-400">
                      Production stack &amp; engineering tooling breakdown
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-2 rounded-lg border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.08] text-zinc-300 hover:text-white active:scale-[0.95] transition-[background-color,color,transform] duration-150"
                  aria-label="Close Drawer"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveCategory("All")}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-sans font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] border ${
                    activeCategory === "All"
                      ? "bg-[#1E3AFF] text-white border-[#1E3AFF]"
                      : "bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:border-white/[0.2] hover:text-white"
                  }`}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-sans font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] border ${
                      activeCategory === cat
                        ? "bg-[#1E3AFF] text-white border-[#1E3AFF]"
                        : "bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:border-white/[0.2] hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Animated Category List (short 35-50ms staggers, scale >= 0.96) */}
              <div className="space-y-6">
                {filteredCategories.map((category, catIdx) => {
                  const items = TECH_STACK.filter((item) => item.category === category);
                  return (
                    <motion.div
                      key={category}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: catIdx * 0.05, ease: EASE_OUT }}
                      className="glass-panel p-5 sm:p-6 space-y-4"
                    >
                      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                        <h3 className="font-display font-semibold text-base text-white tracking-[-0.02em] flex items-center gap-2">
                          <AsteriskIcon size={13} color="#39FF6A" />
                          <span>{category}</span>
                        </h3>
                        <span className="font-mono text-xs text-zinc-500 tabular-nums">
                          {items.length} tools
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {items.map((tech, itemIdx) => (
                          <motion.div
                            key={tech.name}
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.2, delay: itemIdx * 0.03, ease: EASE_OUT }}
                            className="p-3.5 rounded-lg bg-white/[0.02] border border-white/[0.07] hover:border-white/[0.18] hover:bg-white/[0.04] transition-[background-color,border-color,transform] duration-150 group flex flex-col justify-between"
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-display font-medium text-sm text-white group-hover:text-[#39FF6A] transition-colors duration-150">
                                {tech.name}
                              </span>
                            </div>
                            <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                              {tech.description}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
