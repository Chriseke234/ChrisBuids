import React from "react";
import Metadata from "next";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";

export const metadata = {
  title: "Projects | ChrisBuilds Portfolio",
  description: "Explore selected B2B export marketplaces, geospatial fleet routing engines, and AI analytics tools built by Chris.",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      {/* Header */}
      <div className="space-y-4 border-b border-[#27272A] pb-8">
        <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-widest">
          <AsteriskIcon size={14} color="#39FF6A" spin />
          <span>Case Studies &amp; Product Portfolio</span>
        </div>
        <h1 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
          Selected Projects
        </h1>
        <p className="font-mono text-base text-zinc-400 max-w-2xl">
          Real-world products engineered for high performance, conversion, and business impact. From escrow marketplaces to AI analytical engines.
        </p>
      </div>

      {/* Grid of All Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
