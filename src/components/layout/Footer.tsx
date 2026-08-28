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

          {/* Column 3: Connect & Status */}
          <div className="space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#1E3AFF]">
              Connect
            </h4>
            <div className="font-mono text-xs text-zinc-400 space-y-2.5">
              <a
                href="https://api.whatsapp.com/send?phone=2349030375493&text=Hey%2C%20I%20got%20here%20from%20your%20website"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#39FF6A] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <span>WhatsApp</span>
              </a>

              <a
                href="mailto:ekechristopher56@gmail.com"
                className="flex items-center gap-2 hover:text-[#39FF6A] transition-colors truncate"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                <span>Email</span>
              </a>

              <a
                href="https://www.linkedin.com/in/christopher-eke-70373027b"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#39FF6A] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect width="4" height="12" x="2" y="9"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
                <span>LinkedIn</span>
              </a>

              <a
                href="https://instagram.com/chri_sbuilds"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#39FF6A] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
                <span>Instagram (@chri_sbuilds)</span>
              </a>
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
