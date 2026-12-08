"use client";

import React, { useState } from "react";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "outline" | "whatsapp";
  className?: string;
  target?: string;
  rel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  target,
  rel,
}) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only apply subtle magnetic pull on fine-pointer devices
    if (typeof window !== "undefined" && !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles =
    "relative inline-flex items-center justify-center font-sans text-sm font-medium tracking-[-0.01em] px-5 py-3 rounded-lg cursor-pointer border select-none transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]";

  const variants = {
    primary:
      "bg-[#1E3AFF] text-white border-[#1E3AFF] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.18),0_4px_16px_rgba(30,58,255,0.28)] hover:bg-[#2E4AFF] hover:border-[#2E4AFF]",
    secondary:
      "bg-[#141416] text-white border-white/[0.1] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] hover:bg-[#1C1C20] hover:border-white/[0.18]",
    outline:
      "bg-white/[0.02] text-zinc-200 border-white/[0.12] hover:bg-white/[0.06] hover:border-white/[0.24] hover:text-white",
    whatsapp:
      "bg-[#39FF6A] text-[#0A0A0A] font-semibold border-[#39FF6A] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.35),0_4px_18px_rgba(57,255,106,0.22)] hover:bg-[#52FF7E] hover:border-[#52FF7E]",
  };

  const content = (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </div>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} className="inline-block">
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className="inline-block bg-transparent border-0 p-0">
      {content}
    </button>
  );
};
