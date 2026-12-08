"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { AsteriskIcon } from "../ui/AsteriskIcon";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Articles", href: "/articles" },
  { name: "About", href: "/about" },
];

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0A0A0A]/85 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Mark Link */}
        <Link href="/" className="flex items-center gap-3 group active:scale-[0.98] transition-transform duration-150">
          <div className="p-2 rounded-lg border border-white/[0.08] bg-white/[0.03] group-hover:border-[#39FF6A]/50 transition-colors duration-200">
            <AsteriskIcon size={18} color="#39FF6A" spin />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-semibold text-base tracking-[-0.02em] text-white group-hover:text-[#39FF6A] transition-colors duration-200">
              ChrisBuilds
            </span>
            <span className="text-[11px] font-mono text-zinc-400">
              AI &amp; Digital Product Builder
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 rounded-lg border border-white/[0.08] p-1 bg-white/[0.02]">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`px-4 py-1.5 rounded-md text-sm font-sans font-medium transition-[background-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] ${
                  isActive
                    ? "bg-white/[0.1] text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]"
                    : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a
            href="https://api.whatsapp.com/send?phone=2349030375493&text=Hey%2C%20I%20got%20here%20from%20your%20website"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#39FF6A] text-[#0A0A0A] font-sans text-sm font-semibold hover:bg-[#52FF7E] active:scale-[0.97] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]"
          >
            <span>Let&apos;s Build</span>
            <AsteriskIcon size={13} color="#0A0A0A" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2.5 rounded-lg border border-white/[0.1] bg-white/[0.03] text-white active:scale-[0.95] transition-[transform,border-color] duration-150 focus:outline-none"
          aria-label="Toggle Menu"
          aria-expanded={isOpen}
        >
          <div className="w-5 h-4 flex flex-col justify-between">
            <span
              className={`h-0.5 w-full bg-[#39FF6A] rounded-full transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                isOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-white rounded-full transition-opacity duration-150 ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-zinc-400 rounded-full transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                isOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="md:hidden overflow-hidden border-t border-white/[0.08] bg-[#0A0A0A]/95 backdrop-blur-xl px-5 py-6 space-y-5"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-base font-display font-medium flex items-center justify-between py-3 px-3 rounded-lg transition-colors duration-150 ${
                      isActive
                        ? "bg-white/[0.08] text-[#39FF6A]"
                        : "text-zinc-300 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <span>{link.name}</span>
                    <AsteriskIcon size={14} color={isActive ? "#39FF6A" : "#71717A"} />
                  </Link>
                );
              })}
            </div>

            <div className="pt-2">
              <a
                href="https://api.whatsapp.com/send?phone=2349030375493&text=Hey%2C%20I%20got%20here%20from%20your%20website"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full py-3.5 rounded-lg bg-[#39FF6A] text-[#0A0A0A] font-sans text-sm font-semibold active:scale-[0.97] transition-transform duration-150 flex items-center justify-center gap-2"
              >
                <span>WhatsApp Inquiry</span>
                <AsteriskIcon size={14} color="#0A0A0A" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
