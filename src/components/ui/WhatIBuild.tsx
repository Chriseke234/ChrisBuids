"use client";

import React from "react";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";

export interface WhatIBuildItem {
  icon: string; // SVG icon identifier
  label: string;
  tagline: string;
  description: string;
}

export const WHAT_I_BUILD_ITEMS: WhatIBuildItem[] = [
  {
    icon: "saas",
    label: "SaaS Products",
    tagline: "Multi-tenant platforms built to scale, from MVP to production",
    description: "Architecting serverless auth, multi-tenant databases, payment gates, and robust dashboard UIs designed for growth.",
  },
  {
    icon: "ai",
    label: "AI-Powered Products",
    tagline: "Tools that use AI meaningfully — not bolted on, built into the core workflow",
    description: "Integrating Text-to-SQL, RAG vector search, dynamic AST compilers, and automated prompt flows into everyday products.",
  },
  {
    icon: "apps",
    label: "Web & Mobile Apps",
    tagline: "Fast, modern interfaces across Next.js and Flutter",
    description: "Building responsive, sub-second web applications and cross-platform native mobile apps with shared logic.",
  },
  {
    icon: "systems",
    label: "Business Systems",
    tagline: "Internal tools and automations that remove manual bottlenecks",
    description: "Developing custom admin portals, geospatial logistics dispatchers, and automated API workflows that save hours.",
  },
];

export const WhatIBuild: React.FC = () => {
  return (
    <div className="w-full space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#27272A]">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-widest mb-1">
            <AsteriskIcon size={14} color="#39FF6A" spin />
            <span>Product Capabilities</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase tracking-tight">
            What I Build
          </h2>
        </div>
        <p className="font-mono text-xs text-zinc-400 max-w-sm">
          Scannable, high-impact digital systems engineered for business utility.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {WHAT_I_BUILD_ITEMS.map((item, idx) => (
          <div
            key={item.label}
            className="glass-panel glass-panel-hover p-6 sm:p-8 flex flex-col justify-between relative group overflow-hidden"
          >
            {/* Ambient Corner Glow */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#1E3AFF]/10 rounded-full blur-xl group-hover:bg-[#39FF6A]/20 transition-all duration-500 pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[#1E3AFF] font-bold tracking-widest">
                  0{idx + 1}.
                </span>
                <AsteriskIcon size={16} color="#39FF6A" className="group-hover:rotate-45 transition-transform" />
              </div>

              <h3 className="font-display font-black text-xl sm:text-2xl text-white mb-2 uppercase group-hover:text-[#39FF6A] transition-colors">
                {item.label}
              </h3>

              <p className="font-mono text-xs font-bold text-[#1E3AFF] mb-4 leading-snug">
                &ldquo;{item.tagline}&rdquo;
              </p>
            </div>

            <p className="font-mono text-xs text-zinc-400 leading-relaxed pt-4 border-t border-[#27272A]/60">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
