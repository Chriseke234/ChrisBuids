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

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0A0A0A]/90 backdrop-blur-md border-b border-[#27272A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Mark Link */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="p-2 border border-[#27272A] bg-[#0A0A0A] group-hover:border-[#39FF6A] transition-colors">
            <AsteriskIcon size={20} color="#39FF6A" spin />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-xl tracking-tight text-white group-hover:text-[#39FF6A] transition-colors">
              CHRISBUILDS
            </span>
            <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase">
              AI & Digital Product Builder
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-1 border border-[#27272A] p-1 bg-[#0A0A0A]">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`px-5 py-2 text-xs font-mono font-bold tracking-widest uppercase transition-all ${
                  isActive
                    ? "bg-[#1E3AFF] text-white shadow-[0_0_10px_rgba(30,58,255,0.5)]"
                    : "text-zinc-400 hover:text-white hover:bg-[#27272A]/50"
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
            href="https://wa.me/2349053896589?text=Hi%20Chris,%20I'm%20interested%20in%20building%20a%20project%20with%20you!"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#39FF6A] text-[#0A0A0A] font-display text-xs font-bold uppercase tracking-wider hover:bg-[#1E3AFF] hover:text-white transition-colors"
          >
            <span>Let&apos;s Build</span>
            <AsteriskIcon size={14} color="currentColor" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2.5 border border-[#27272A] bg-[#0A0A0A] text-white hover:border-[#39FF6A] transition-colors focus:outline-none"
          aria-label="Toggle Menu"
        >
          <div className="w-6 h-5 flex flex-col justify-between">
            <span className={`h-0.5 w-full bg-[#39FF6A] transition-transform ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`h-0.5 w-full bg-white transition-opacity ${isOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-full bg-[#1E3AFF] transition-transform ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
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
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden border-t border-[#27272A] bg-[#0A0A0A] px-6 py-8 space-y-6"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-lg font-display font-black tracking-wider uppercase flex items-center justify-between py-2 border-b border-[#27272A]/50 ${
                      isActive ? "text-[#39FF6A]" : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    <span>{link.name}</span>
                    <AsteriskIcon size={16} color={isActive ? "#39FF6A" : "#1E3AFF"} />
                  </Link>
                );
              })}
            </div>

            <div className="pt-4">
              <a
                href="https://wa.me/2349053896589?text=Hi%20Chris,%20I'm%20interested%20in%20building%20a%20project%20with%20you!"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full py-4 bg-[#39FF6A] text-[#0A0A0A] font-display text-center font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>WhatsApp Inquiry</span>
                <AsteriskIcon size={16} color="#0A0A0A" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
