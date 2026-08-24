"use client";

import React, { useEffect, useState, useRef } from "react";

interface StatCounterProps {
  value: string; // e.g. "2,400+", "99.9%", "28%"
  label: string;
  className?: string;
}

export const StatCounter: React.FC<StatCounterProps> = ({ value, label, className = "" }) => {
  const [displayValue, setDisplayValue] = useState("0");
  const counterRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const numericMatch = value.match(/\d+[\d,]*/);
    if (!numericMatch) {
      setDisplayValue(value);
      return;
    }

    const rawNumStr = numericMatch[0].replace(/,/g, "");
    const targetNum = parseInt(rawNumStr, 10);
    const suffix = value.replace(numericMatch[0], "");
    const prefix = value.split(numericMatch[0])[0];

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let current = 0;
          const duration = 1500; // ms
          const stepTime = 30;
          const steps = duration / stepTime;
          const increment = Math.ceil(targetNum / steps);

          const timer = setInterval(() => {
            current += increment;
            if (current >= targetNum) {
              current = targetNum;
              clearInterval(timer);
            }
            setDisplayValue(`${prefix}${current.toLocaleString()}${suffix}`);
          }, stepTime);
        }
      },
      { threshold: 0.2 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={counterRef} className={`flex flex-col ${className}`}>
      <span className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#39FF6A] tracking-tight">
        {displayValue}
      </span>
      <span className="text-xs uppercase tracking-widest text-zinc-400 font-mono mt-1">
        {label}
      </span>
    </div>
  );
};
