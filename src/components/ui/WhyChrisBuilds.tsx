"use client";

import React from "react";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";

export interface Pillar {
  title: string;
  tagline: string;
  description: string;
}

export const PILLARS: Pillar[] = [
  {
    title: "Business-First Engineering",
    tagline: "Technical decisions tied directly to product metrics",
    description:
      "Every architectural choice starts with what the product needs to achieve for users and business conversion, not what happens to be trendy.",
  },
  {
    title: "Modern Architecture",
    tagline: "Scalable foundations built to handle real traffic",
    description:
      "Engineered on the exact same stack and patterns used by fast-scaling tech companies — Next.js App Router, Supabase RLS, and Vercel edge runtime.",
  },
  {
    title: "AI Where It Matters",
    tagline: "Practical workflow integration, zero fluff",
    description:
      "AI integrated to solve real manual friction — Text-to-SQL AST generation, automated trade RAG sourcing, and prompt system pipelines.",
  },
  {
    title: "Built to Scale",
    tagline: "No disposable prototypes or hacky rewrites",
    description:
      "Clean TypeScript interfaces, modular component abstractions, and production database modeling that don't break the moment you get real traction.",
  },
];

export const WhyChrisBuilds: React.FC = () => {
  return (
    <div className="w-full space-y-10 px-2 sm:px-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-white/[0.08]">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-wider">
            <AsteriskIcon size={12} color="#39FF6A" spin />
            <span>Engineering Philosophy</span>
          </div>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
            Why ChrisBuilds?
          </h2>
        </div>
        <p className="font-sans text-sm text-zinc-400 max-w-[42ch] leading-relaxed">
          Four core pillars framed around business impact and technical excellence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PILLARS.map((pillar, idx) => (
          <div
            key={pillar.title}
            className="glass-panel glass-panel-hover p-7 sm:p-8 space-y-3.5 relative overflow-hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-zinc-500 tabular-nums uppercase tracking-wider">
                Pillar 0{idx + 1}
              </span>
              <AsteriskIcon size={14} color="#39FF6A" />
            </div>

            <h3 className="font-display font-semibold text-xl sm:text-2xl text-white tracking-[-0.02em]">
              {pillar.title}
            </h3>

            <p className="font-sans text-sm font-medium text-[#39FF6A]">
              {pillar.tagline}
            </p>

            <p className="font-sans text-sm text-zinc-400 leading-relaxed pt-3 border-t border-white/[0.07] max-w-[60ch]">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
