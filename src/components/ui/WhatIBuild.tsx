"use client";

import React from "react";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";

export interface WhatIBuildItem {
  icon: string;
  label: string;
  tagline: string;
  description: string;
}

export const WHAT_I_BUILD_ITEMS: WhatIBuildItem[] = [
  {
    icon: "saas",
    label: "SaaS Products",
    tagline: "Multi-tenant platforms built to scale, from MVP to production.",
    description:
      "Architecting serverless auth, multi-tenant databases, payment gates, and robust dashboard UIs designed for growth.",
  },
  {
    icon: "ai",
    label: "AI-Powered Products",
    tagline: "Tools that use AI meaningfully — built into the core workflow.",
    description:
      "Integrating Text-to-SQL, RAG vector search, dynamic AST compilers, and automated prompt flows into everyday products.",
  },
  {
    icon: "apps",
    label: "Web & Mobile Apps",
    tagline: "Fast, modern interfaces across Next.js and Flutter.",
    description:
      "Building responsive, sub-second web applications and cross-platform native mobile apps with shared logic.",
  },
  {
    icon: "systems",
    label: "Business Systems",
    tagline: "Internal tools and automations that remove manual bottlenecks.",
    description:
      "Developing custom admin portals, geospatial logistics dispatchers, and automated API workflows that save hours.",
  },
];

export const WhatIBuild: React.FC = () => {
  return (
    <div className="w-full space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-white/[0.08]">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-wider">
            <AsteriskIcon size={12} color="#39FF6A" spin />
            <span>Product Capabilities</span>
          </div>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
            What I Build
          </h2>
        </div>
        <p className="font-sans text-sm text-zinc-400 max-w-[42ch] leading-relaxed">
          Scannable, high-impact digital systems engineered for real business utility.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {WHAT_I_BUILD_ITEMS.map((item, idx) => (
          <div
            key={item.label}
            className="glass-panel glass-panel-hover p-6 sm:p-7 flex flex-col justify-between relative group overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  0{idx + 1}
                </span>
                <AsteriskIcon
                  size={14}
                  color="#39FF6A"
                  className="opacity-70 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:rotate-45 group-hover:opacity-100"
                />
              </div>

              <h3 className="font-display font-semibold text-xl text-white tracking-[-0.02em] mb-2 group-hover:text-[#39FF6A] transition-colors duration-200">
                {item.label}
              </h3>

              <p className="font-sans text-sm font-medium text-zinc-200 mb-4 leading-snug">
                {item.tagline}
              </p>
            </div>

            <p className="font-sans text-sm text-zinc-400 leading-relaxed pt-4 border-t border-white/[0.07]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
