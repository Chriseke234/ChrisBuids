"use client";

import React from "react";
import Link from "next/link";
import { AsteriskIcon } from "../ui/AsteriskIcon";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#0A0A0A] border-t border-[#27272A] pt-16 pb-12 relative overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#1E3AFF]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA Reachout Block */}
        <div className="border border-[#27272A] p-8 sm:p-12 bg-[#0A0A0A] relative z-10 mb-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 hover:border-[#1E3AFF] transition-colors">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-widest">
              <AsteriskIcon size={14} color="#39FF6A" spin />
              <span>Open For Engineering & Consultation</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
              Feel free to reach out for collaborations or inquiries.
            </h2>
            <p className="font-mono text-sm text-zinc-400">
              Let&apos;s build scalable, conversion-focused digital products that empower your users.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
            <a
              href="https://wa.me/2349030375493?text=Hi%20Chris,%20I'm%20interested%20in%20building%20a%20project%20with%20you!"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#39FF6A] text-[#0A0A0A] font-display font-bold uppercase tracking-wider text-center hover:bg-[#1E3AFF] hover:text-white transition-all shadow-[0_0_20px_rgba(57,255,106,0.2)] flex items-center justify-center gap-2"
            >
              <span>WhatsApp CTA</span>
              <AsteriskIcon size={16} color="currentColor" />
            </a>

            <a
              href="mailto:ekechristopher56@gmail.com"
              className="px-8 py-4 bg-[#0A0A0A] text-white border border-[#27272A] font-display font-bold uppercase tracking-wider text-center hover:border-[#1E3AFF] transition-colors flex items-center justify-center gap-2"
            >
              <span>Direct Email</span>
            </a>
          </div>
        </div>

        {/* Directory Links + Status Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-[#27272A] relative z-10">
          {/* Column 1: Brand */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <AsteriskIcon size={22} color="#39FF6A" spin />
              <span className="font-display font-black text-2xl text-white tracking-tight">
                CHRISBUILDS
              </span>
            </div>
            <p className="font-mono text-xs text-zinc-400 leading-relaxed max-w-md">
              AI Web & Digital Product Builder based in Nigeria. Specializing in high-performance web systems, Flutter apps, and automated AI prompt interfaces.
            </p>
          </div>

          {/* Column 2: Navigation Directory */}
          <div className="space-y-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#1E3AFF]">
              Sitemap Directory
            </h4>
            <ul className="space-y-2 font-mono text-xs text-zinc-400">
              <li>
                <Link href="/" className="hover:text-[#39FF6A] transition-colors">Home (/)</Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#39FF6A] transition-colors">Projects (/projects)</Link>
              </li>
              <li>
                <Link href="/articles" className="hover:text-[#39FF6A] transition-colors">Articles (/articles)</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#39FF6A] transition-colors">About (/about)</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Status */}
          <div className="space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#1E3AFF]">
              Connect
            </h4>
            <div className="font-mono text-xs text-zinc-400 space-y-2">
              <p>LinkedIn: <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#39FF6A]">/in/chrisbuilds</a></p>
              <p>GitHub: <a href="https://github.com/Chriseke234" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#39FF6A]">@Chriseke234</a></p>
            </div>

            {/* Status Indicator */}
            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#27272A] bg-[#0A0A0A]">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39FF6A] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#39FF6A]" />
                </span>
                <span className="font-mono text-xs text-white uppercase tracking-wider font-bold">
                  Status: Available
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-zinc-500 gap-4">
          <p>© {new Date().getFullYear()} ChrisBuilds. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span>Designed & Built with Next.js 16</span>
            <AsteriskIcon size={12} color="#1E3AFF" />
          </p>
        </div>
      </div>
    </footer>
  );
};
