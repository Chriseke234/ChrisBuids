"use client";

import React, { useState } from "react";
import { TECH_STACK } from "@/data/techStack";
import { AsteriskIcon } from "./AsteriskIcon";

const categories = ["All", "Frontend", "Backend & Data", "AI & Integrations", "Infrastructure"] as const;

export const TechArsenal: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredTech =
    activeCategory === "All"
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === activeCategory);

  return (
    <div className="w-full space-y-8">
      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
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

      {/* Grid of Tech Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTech.map((tech) => (
          <div
            key={tech.name}
            className="p-5 border border-[#27272A] bg-[#0A0A0A] hover:border-[#39FF6A] transition-all duration-300 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-display font-bold text-lg text-white group-hover:text-[#39FF6A] transition-colors">
                  {tech.name}
                </span>
                <AsteriskIcon size={14} color="#1E3AFF" className="group-hover:text-[#39FF6A]" />
              </div>
              <p className="text-xs font-mono text-zinc-400 leading-relaxed">
                {tech.description}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#27272A]/40 flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#1E3AFF]">
                {tech.category}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#39FF6A] opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
