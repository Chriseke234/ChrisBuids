"use client";

import React from "react";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";

export interface ProcessStage {
  step: string;
  name: string;
  tagline: string;
  description: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    name: "Discover",
    tagline: "Understand the real problem before touching a single screen.",
    description:
      "Aligning on core business goals, target user workflows, key metrics, and functional MVP scope.",
  },
  {
    step: "02",
    name: "Design",
    tagline: "Map the product in Figma — structure first, polish second.",
    description:
      "Creating wireframes, user flow diagrams, high-contrast UI design systems, and responsive layout primitives.",
  },
  {
    step: "03",
    name: "Build",
    tagline: "Ship in Next.js/Supabase with clean, scalable architecture.",
    description:
      "Engineering production code: type-safe APIs, database schema RLS, serverless functions, and AI integrations.",
  },
  {
    step: "04",
    name: "Launch",
    tagline: "Deploy, test, and get it in front of real users.",
    description:
      "Configuring global Vercel edge deployment, security rules, domain SSL, and automated CI/CD pipelines.",
  },
  {
    step: "05",
    name: "Scale",
    tagline: "Iterate based on what the product actually needs next.",
    description:
      "Monitoring telemetry, gathering real user feedback, optimizing database queries, and shipping feature upgrades.",
  },
];

export const HowIWork: React.FC = () => {
  return (
    <div className="w-full space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-white/[0.08]">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-wider">
            <AsteriskIcon size={12} color="#39FF6A" />
            <span>Execution Methodology</span>
          </div>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
            How I Work
          </h2>
        </div>
        <p className="font-sans text-sm text-zinc-400 max-w-[42ch] leading-relaxed">
          A disciplined 5-stage engineering pipeline from concept to production.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 relative">
        {PROCESS_STAGES.map((stage) => (
          <div
            key={stage.step}
            className="glass-panel glass-panel-hover p-6 flex flex-col justify-between relative group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-2xl font-semibold text-zinc-500 tabular-nums group-hover:text-[#39FF6A] transition-colors duration-200">
                  {stage.step}
                </span>
                <AsteriskIcon
                  size={12}
                  color="#39FF6A"
                  className="opacity-40 group-hover:opacity-100 transition-opacity duration-200"
                />
              </div>

              <h3 className="font-display font-semibold text-lg text-white tracking-[-0.02em] mb-2">
                {stage.name}
              </h3>

              <p className="font-sans text-sm font-medium text-zinc-200 mb-4 leading-snug">
                {stage.tagline}
              </p>
            </div>

            <p className="font-sans text-xs text-zinc-400 leading-relaxed pt-3 border-t border-white/[0.07]">
              {stage.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
