"use client";

import React, { useState } from "react";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "whatsapp";
  className?: string;
  target?: string;
  rel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  target,
  rel,
}) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles =
    "relative inline-flex items-center justify-center font-display uppercase tracking-wider text-sm font-bold px-6 py-3.5 transition-all duration-300 transform active:scale-95 cursor-pointer border border-transparent shadow-lg";

  const variants = {
    primary:
      "bg-[#1E3AFF] text-white hover:bg-[#39FF6A] hover:text-[#0A0A0A] border-[#1E3AFF] hover:border-[#39FF6A]",
    secondary:
      "bg-[#0A0A0A] text-white hover:bg-[#1E3AFF] border-[#27272A] hover:border-[#1E3AFF]",
    outline:
      "bg-transparent text-white border-[#27272A] hover:border-[#39FF6A] hover:text-[#39FF6A]",
    whatsapp:
      "bg-[#39FF6A] text-[#0A0A0A] hover:bg-[#1E3AFF] hover:text-white border-[#39FF6A] hover:border-[#1E3AFF]",
  };

  const content = (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
      className={`transition-transform duration-200 ease-out ${baseStyles} ${variants[variant]} ${className}`}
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
    <button type="button" onClick={onClick} className="inline-block bg-transparent border-0 p-0">
      {content}
    </button>
  );
};
