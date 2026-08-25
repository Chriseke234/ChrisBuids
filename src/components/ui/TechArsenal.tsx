"use client";

import React, { useState } from "react";
import { TECH_STACK, TechItem } from "@/data/techStack";
import { AsteriskIcon } from "./AsteriskIcon";

const categories = ["Frontend", "Backend & Data", "AI & Integrations", "Infrastructure"] as const;

export const TechArsenal: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  return (
    <div className="w-full space-y-8">
      {/* Category Pills Filter */}
      <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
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

      {/* Categorized Glass-Panel Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories
          .filter((cat) => activeCategory === "All" || activeCategory === cat)
          .map((category) => {
            const items = TECH_STACK.filter((item) => item.category === category);
            return (
              <div
                key={category}
                className="glass-panel p-6 sm:p-8 bg-grid-pattern border border-[#27272A] hover:border-[#1E3AFF] transition-all duration-300 relative group overflow-hidden"
              >
                {/* Header */}
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#27272A]/60">
                  <div className="flex items-center gap-3">
                    <AsteriskIcon size={18} color="#39FF6A" spin />
                    <h3 className="font-display font-black text-xl text-white uppercase tracking-wider">
                      {category}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#1E3AFF] font-bold">
                    {items.length} TOOLS
                  </span>
                </div>

                {/* Items Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {items.map((tech) => (
                    <div
                      key={tech.name}
                      className="p-3.5 bg-[#0A0A0A]/80 border border-[#27272A] hover:border-[#39FF6A] hover:-translate-y-1 transition-all duration-200 group/item flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-display font-bold text-sm text-white group-hover/item:text-[#39FF6A] transition-colors">
                          {tech.name}
                        </span>
                        <AsteriskIcon size={10} color="#1E3AFF" className="opacity-0 group-hover/item:opacity-100" />
                      </div>
                      <p className="font-mono text-[11px] text-zinc-400 leading-tight">
                        {tech.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};
