import React from "react";
import type { Metadata } from "next";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";

export const metadata: Metadata = {
  title: "Projects | ChrisBuilds",
  description:
    "Explore digital products built by Chris — from family healthcare records and smart customer messaging to browser music games, hotel booking, and delivery planning.",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-14">
      {/* Header */}
      <div className="space-y-4 border-b border-white/[0.08] pb-8">
        <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-wider">
          <AsteriskIcon size={12} color="#39FF6A" spin />
          <span>Selected Work</span>
        </div>
        <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-[-0.03em]">
          Projects &amp; Case Studies
        </h1>
        <p className="font-sans text-base sm:text-lg text-zinc-400 max-w-[60ch] leading-relaxed">
          Real products built to solve everyday problems — explained clearly, without the buzzwords. Click any project to see what it does, how it works, and what&apos;s inside.
        </p>
      </div>

      {/* Grid of All Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
