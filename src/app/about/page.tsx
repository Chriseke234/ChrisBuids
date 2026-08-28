import React from "react";
import Metadata from "next";
import { TechArsenal } from "@/components/ui/TechArsenal";
import { WhyChrisBuilds } from "@/components/ui/WhyChrisBuilds";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const metadata = {
  title: "About | ChrisBuilds Portfolio",
  description: "Learn more about Chris — AI Web & Digital Product Builder bridging the gap between product vision and scalable code.",
};

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">
      {/* Header & Bio Pullquote */}
      <div className="space-y-8 border-b border-[#27272A] pb-16">
        <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-widest">
          <AsteriskIcon size={14} color="#39FF6A" spin />
          <span>Full Bio &amp; Positioning</span>
        </div>

        <h1 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight max-w-4xl">
          I bridge the gap between an idea and a working product.
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4">
          <div className="lg:col-span-8 space-y-6 font-mono text-zinc-300 text-sm sm:text-base leading-relaxed">
            <p className="border-l-2 border-[#1E3AFF] pl-4 text-white font-bold">
              &ldquo;I don&apos;t just design interfaces — I build things that are fast, functional, and built to make money for the people who hire me.&rdquo;
            </p>

            <p>
              My focus is delivering end-to-end digital experiences for ambitious founders and growth teams. Whether it&apos;s architecting a complex B2B export marketplace with multi-currency escrow, building a geospatial vehicle routing solver, or embedding conversational AI analytics into business dashboards, I turn technical complexity into clean, intuitive products.
            </p>

            <p>
              I work with a modern stack centered around Next.js, TypeScript, Tailwind CSS, Supabase, Python, and AI Agent workflows via Google Antigravity and OpenAI.
            </p>
          </div>

          {/* Quick Info Card */}
          <div className="lg:col-span-4 p-8 border border-[#27272A] bg-[#0A0A0A] space-y-6 self-start hover:border-[#39FF6A] transition-colors">
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase text-[#1E3AFF] tracking-widest font-bold">
                Location &amp; Status
              </span>
              <p className="font-display font-bold text-white text-lg">
                Based in Nigeria · Available Globally
              </p>
            </div>

            <div className="space-y-2 border-t border-[#27272A] pt-4">
              <span className="text-[10px] font-mono uppercase text-[#1E3AFF] tracking-widest font-bold">
                Specializations
              </span>
              <p className="font-mono text-xs text-zinc-300">
                AI Web Products · Escrow Fintech · Flutter Mobile · UX Architecture
              </p>
            </div>

            <div className="pt-4 border-t border-[#27272A]">
              <MagneticButton
                href="https://wa.me/2349030375493?text=Hi%20Chris,%20I%20read%20your%20About%20page%20and%20want%20to%20talk!"
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                className="w-full"
              >
                <span>Connect on WhatsApp</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      {/* "What I Do" Breakdown */}
      <div className="space-y-12">
        <div className="pb-4 border-b border-[#27272A]">
          <div className="flex items-center gap-2 text-xs font-mono text-[#1E3AFF] uppercase tracking-widest mb-1">
            <AsteriskIcon size={14} color="#1E3AFF" />
            <span>Core Pillars</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase">
            What I Do
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <div className="p-8 border border-[#27272A] bg-[#0A0A0A] space-y-4 hover:border-[#1E3AFF] transition-colors">
            <div className="flex items-center justify-between">
              <span className="text-sm font-mono text-[#1E3AFF] font-bold">01.</span>
              <AsteriskIcon size={16} color="#1E3AFF" />
            </div>
            <h3 className="font-display font-black text-2xl text-white uppercase">
              AI Product Design
            </h3>
            <p className="font-mono text-xs text-zinc-400 leading-relaxed">
              Designing and embedding conversational AI interfaces, Text-to-SQL data engines, RAG pipelines, and automated prompt flows tailored for real business metrics.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-8 border border-[#27272A] bg-[#0A0A0A] space-y-4 hover:border-[#39FF6A] transition-colors">
            <div className="flex items-center justify-between">
              <span className="text-sm font-mono text-[#39FF6A] font-bold">02.</span>
              <AsteriskIcon size={16} color="#39FF6A" spin />
            </div>
            <h3 className="font-display font-black text-2xl text-white uppercase">
              Full-Stack Web Development
            </h3>
            <p className="font-mono text-xs text-zinc-400 leading-relaxed">
              Building ultra-fast, SEO-optimized web applications with Next.js App Router, TypeScript, Supabase PostgreSQL, and serverless Vercel edge infrastructure.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-8 border border-[#27272A] bg-[#0A0A0A] space-y-4 hover:border-[#39FF6A] transition-colors">
            <div className="flex items-center justify-between">
              <span className="text-sm font-mono text-[#39FF6A] font-bold">03.</span>
              <AsteriskIcon size={16} color="#39FF6A" />
            </div>
            <h3 className="font-display font-black text-2xl text-white uppercase">
              UI/UX Systems &amp; Motion
            </h3>
            <p className="font-mono text-xs text-zinc-400 leading-relaxed">
              Creating brutalist, high-contrast visual identities with fluid Framer Motion animations, GSAP scroll dynamics, and interactive 3D WebGL experiences.
            </p>
          </div>

          {/* Card 4 */}
          <div className="p-8 border border-[#27272A] bg-[#0A0A0A] space-y-4 hover:border-[#1E3AFF] transition-colors">
            <div className="flex items-center justify-between">
              <span className="text-sm font-mono text-[#1E3AFF] font-bold">04.</span>
              <AsteriskIcon size={16} color="#1E3AFF" />
            </div>
            <h3 className="font-display font-black text-2xl text-white uppercase">
              Automation &amp; Prompt Systems
            </h3>
            <p className="font-mono text-xs text-zinc-400 leading-relaxed">
              Engineering autonomous coding skills, system prompts, and multi-agent coordination frameworks using Google Antigravity to accelerate developer workflows.
            </p>
          </div>
        </div>
      </div>

      {/* Why ChrisBuilds Section */}
      <div className="space-y-12 pt-8 border-t border-[#27272A]">
        <WhyChrisBuilds />
      </div>

      {/* Tech Arsenal Component */}
      <div className="space-y-12 pt-8 border-t border-[#27272A]">
        <div className="pb-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-widest mb-1">
            <AsteriskIcon size={14} color="#39FF6A" spin />
            <span>Complete Arsenal</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase">
            Tech &amp; Tooling Stack
          </h2>
        </div>

        <TechArsenal />
      </div>

      {/* Contact Block */}
      <div className="p-8 sm:p-12 border border-[#27272A] bg-[#0A0A0A] hover:border-[#1E3AFF] transition-colors flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-widest">
            <AsteriskIcon size={14} color="#39FF6A" />
            <span>Ready to work together?</span>
          </div>
          <h3 className="font-display font-black text-2xl sm:text-3xl text-[#FFFFFF] uppercase">
            Let&apos;s build your product MVP or scale your web app
          </h3>
          <p className="font-mono text-xs text-zinc-400">
            Send an email to ekechristopher56@gmail.com or hit me on WhatsApp.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 w-full md:w-auto">
          <MagneticButton
            href="https://api.whatsapp.com/send?phone=2349030375493&text=Hey%2C%20I%20got%20here%20from%20your%20website"
            target="_blank"
            rel="noopener noreferrer"
            variant="whatsapp"
          >
            <span>WhatsApp</span>
          </MagneticButton>

          <MagneticButton href="mailto:ekechristopher56@gmail.com" variant="outline">
            <span>Email</span>
          </MagneticButton>

          <MagneticButton
            href="https://www.linkedin.com/in/christopher-eke-70373027b"
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
          >
            <span>LinkedIn</span>
          </MagneticButton>

          <MagneticButton
            href="https://instagram.com/chri_sbuilds"
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
          >
            <span>Instagram</span>
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
