"use client";

import React, { useState } from "react";
import { FAQ_ITEMS } from "@/data/faq";
import { motion, AnimatePresence } from "framer-motion";
import { AsteriskIcon } from "./AsteriskIcon";

export const FAQAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      {FAQ_ITEMS.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="border border-[#27272A] bg-[#0A0A0A] transition-colors duration-300 hover:border-[#1E3AFF]"
          >
            <button
              type="button"
              onClick={() => toggleAccordion(index)}
              className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus:ring-1 focus:ring-[#39FF6A]"
            >
              <span className="font-display text-lg sm:text-xl font-bold text-white flex items-center gap-3">
                <span className="text-[#1E3AFF] font-mono text-sm">0{index + 1}.</span>
                {item.question}
              </span>
              <span className={`transform transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                <AsteriskIcon size={18} color={isOpen ? "#39FF6A" : "#1E3AFF"} />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-2 text-zinc-400 font-mono text-sm leading-relaxed border-t border-[#27272A]/50">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
