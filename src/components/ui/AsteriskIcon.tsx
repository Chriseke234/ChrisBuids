"use client";

import React from "react";

interface AsteriskIconProps {
  className?: string;
  size?: number;
  color?: string;
  spin?: boolean;
}

export const AsteriskIcon: React.FC<AsteriskIconProps> = ({
  className = "",
  size = 20,
  color = "currentColor",
  spin = false,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 ${spin ? "animate-spin-slow" : ""} ${className}`}
      style={{ color }}
    >
      <path
        d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M19.07 4.93L4.93 19.07"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
};
