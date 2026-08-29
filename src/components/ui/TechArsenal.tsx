"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TECH_STACK, TechItem } from "@/data/techStack";
import { AsteriskIcon } from "./AsteriskIcon";
import { MagneticButton } from "./MagneticButton";

const categories = ["Frontend", "Backend & Data", "AI & Integrations", "Infrastructure"] as const;

export const TechArsenal: React.FC = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredCategories = categories.filter(
    (cat) => activeCategory === "All" || activeCategory === cat
  );

  return (
    <div className="w-full space-y-8">
      {/* Compact Teaser Cards Grid (Page Preview) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category, idx) => {
          const items = TECH_STACK.filter((item) => item.category === category);
          const topTools = items.slice(0, 3).map((i) => i.name).join(" · ");

          return (
            <div
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setIsDrawerOpen(true);
              }}
              className="glass-panel glass-panel-hover p-6 border border-[#27272A] hover:border-[#1E3AFF] cursor-pointer group flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-[#1E3AFF] font-bold tracking-widest">
                    0{idx + 1}.
                  </span>
                  <AsteriskIcon size={14} color="#39FF6A" className="group-hover:rotate-45 transition-transform" />
                </div>

                <h3 className="font-display font-black text-xl text-white uppercase group-hover:text-[#39FF6A] transition-colors mb-2">
                  {category}
                </h3>

                <p className="font-mono text-xs text-zinc-400 leading-relaxed">
                  {topTools} + more
                </p>
              </div>

              <div className="pt-4 border-t border-[#27272A]/50 flex items-center justify-between font-mono text-xs text-[#39FF6A] font-bold">
                <span>{items.length} Production Tools</span>
                <span>Open Drawer →</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Drawer Trigger CTA Button */}
      <div className="text-center pt-2">
        <MagneticButton
          onClick={() => {
            setActiveCategory("All");
            setIsDrawerOpen(true);
          }}
          variant="whatsapp"
        >
          <span className="flex items-center gap-2">
            <span>Explore Full Animated Tech Arsenal Drawer</span>
            <AsteriskIcon size={16} color="#0A0A0A" spin />
          </span>
        </MagneticButton>
      </div>

      {/* Slide-Over Animated Drawer (Framer Motion Staggered Reveal) */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-[#0A0A0A]/80 backdrop-blur-md"
            />

            {/* Slide-out Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-3xl bg-[#0A0A0A] border-l border-[#27272A] h-full overflow-y-auto p-6 sm:p-10 shadow-2xl z-10 space-y-8 bg-grid-pattern"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-6 border-b border-[#27272A]">
                <div className="flex items-center gap-3">
                  <AsteriskIcon size={24} color="#39FF6A" spin />
                  <div>
                    <h2 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight">
                      Tech &amp; Tooling Arsenal
                    </h2>
                    <p className="font-mono text-xs text-zinc-400">
                      Production stack &amp; engineering tooling breakdown
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-2 border border-[#27272A] hover:border-[#39FF6A] text-white transition-colors"
                  aria-label="Close Drawer"
                >
                  ✕
                </button>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveCategory("All")}
                  className={`px-4 py-2 text-xs font-mono font-bold tracking-widest uppercase transition-all border ${
                    activeCategory === "All"
                      ? "bg-[#1E3AFF] text-white border-[#1E3AFF] shadow-[0_0_15px_rgba(30,58,255,0.4)]"
                      : "bg-[#0A0A0A] text-zinc-400 border-[#27272A] hover:border-[#39FF6A] hover:text-white"
                  }`}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 text-xs font-mono font-bold tracking-widest uppercase transition-all border ${
                      activeCategory === cat
                        ? "bg-[#1E3AFF] text-white border-[#1E3AFF] shadow-[0_0_15px_rgba(30,58,255,0.4)]"
                        : "bg-[#0A0A0A] text-zinc-400 border-[#27272A] hover:border-[#39FF6A] hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Animated Category List */}
              <div className="space-y-8">
                {filteredCategories.map((category, catIdx) => {
                  const items = TECH_STACK.filter((item) => item.category === category);
                  return (
                    <motion.div
                      key={category}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: catIdx * 0.1 }}
                      className="glass-panel p-6 border border-[#27272A] hover:border-[#1E3AFF] transition-colors space-y-4"
                    >
                      <div className="flex items-center justify-between pb-3 border-b border-[#27272A]">
                        <h3 className="font-display font-black text-xl text-white uppercase tracking-wider flex items-center gap-2">
                          <AsteriskIcon size={16} color="#39FF6A" />
                          {category}
                        </h3>
                        <span className="font-mono text-xs text-[#1E3AFF] font-bold">
                          {items.length} TOOLS
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {items.map((tech, itemIdx) => (
                          <motion.div
                            key={tech.name}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: itemIdx * 0.05 }}
                            className="p-3.5 bg-[#0A0A0A]/90 border border-[#27272A] hover:border-[#39FF6A] hover:-translate-y-1 transition-all duration-200 group flex flex-col justify-between"
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-display font-bold text-sm text-white group-hover:text-[#39FF6A] transition-colors">
                                {tech.name}
                              </span>
                              <AsteriskIcon size={10} color="#1E3AFF" className="opacity-0 group-hover:opacity-100" />
                            </div>
                            <p className="font-mono text-[11px] text-zinc-400 leading-tight">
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
