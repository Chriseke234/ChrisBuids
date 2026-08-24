"use client";

import React from "react";
import { MARQUEE_ITEMS } from "@/data/techStack";
import { AsteriskIcon } from "./AsteriskIcon";

export const MarqueeStrip: React.FC = () => {
  // Duplicate array 3 times for continuous marquee effect
  const marqueeList = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="w-full bg-[#1E3AFF]/10 border-y border-[#1E3AFF]/30 py-4 overflow-hidden relative group backdrop-blur-sm">
      <div className="flex w-max animate-marquee space-x-8 group-hover:[animation-play-state:paused] pointer-events-auto cursor-pointer">
        {marqueeList.map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center space-x-6 shrink-0">
            <span className="font-display font-black text-lg sm:text-2xl uppercase tracking-wider text-white hover:text-[#39FF6A] transition-colors">
              {item}
            </span>
            <AsteriskIcon size={14} color="#39FF6A" spin />
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </div>
  );
};
