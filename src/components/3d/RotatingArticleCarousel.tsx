"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { ARTICLES, Article } from "@/data/articles";
import { AsteriskIcon } from "../ui/AsteriskIcon";

export const RotatingArticleCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);

  const total = ARTICLES.length;

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startXRef.current = e.clientX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const diff = e.clientX - startXRef.current;
    if (diff > 50) {
      handlePrev();
      setIsDragging(false);
    } else if (diff < -50) {
      handleNext();
      setIsDragging(false);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > 30 || Math.abs(e.deltaY) > 30) {
      if (e.deltaX > 0 || e.deltaY > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <div
      className="w-full relative py-12 select-none overflow-hidden"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    >
      {/* Helper Header */}
      <div className="flex items-center justify-between mb-8 px-4">
        <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-widest">
          <AsteriskIcon size={14} color="#39FF6A" spin />
          <span>Drag to rotate / Scroll to spin</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handlePrev}
            className="p-2 border border-[#27272A] hover:border-[#1E3AFF] text-white transition-colors"
            aria-label="Previous Article"
          >
            ←
          </button>
          <button
            onClick={handleNext}
            className="p-2 border border-[#27272A] hover:border-[#1E3AFF] text-white transition-colors"
            aria-label="Next Article"
          >
            →
          </button>
        </div>
      </div>

      {/* 3D Carousel Cards */}
      <div className="relative h-[380px] sm:h-[400px] flex items-center justify-center perspective-[1000px]">
        {ARTICLES.map((article: Article, idx: number) => {
          // Calculate relative position (-1, 0, 1)
          let offset = idx - activeIndex;
          if (offset < -1) offset += total;
          if (offset > 1) offset -= total;

          const isCenter = offset === 0;

          // 3D transforms based on position offset
          let transformStyle = "";
          let opacity = 0.4;
          let zIndex = 10;

          if (isCenter) {
            transformStyle = "translate3d(0, 0, 0) rotateY(0deg) scale(1)";
            opacity = 1;
            zIndex = 30;
          } else if (offset === -1 || (activeIndex === 0 && idx === total - 1)) {
            transformStyle = "translate3d(-60%, 0, -120px) rotateY(25deg) scale(0.85)";
            opacity = 0.5;
            zIndex = 20;
          } else {
            transformStyle = "translate3d(60%, 0, -120px) rotateY(-25deg) scale(0.85)";
            opacity = 0.5;
            zIndex = 20;
          }

          return (
            <div
              key={article.slug}
              style={{
                transform: transformStyle,
                opacity,
                zIndex,
              }}
              className="absolute w-[90%] sm:w-[460px] p-6 sm:p-8 bg-[#0A0A0A] border-2 border-[#27272A] hover:border-[#39FF6A] transition-all duration-500 ease-out shadow-[0_10px_30px_rgba(0,0,0,0.8)] cursor-pointer"
              onClick={() => {
                if (!isCenter) {
                  setActiveIndex(idx);
                }
              }}
            >
              <div className="flex items-center justify-between mb-4 border-b border-[#27272A] pb-3">
                <span className="text-xs font-mono text-[#1E3AFF] tracking-wider uppercase font-bold">
                  {article.category}
                </span>
                <span className="text-xs font-mono text-zinc-500">{article.date}</span>
              </div>

              <h3 className="font-display font-black text-xl sm:text-2xl text-white mb-3 line-clamp-2 leading-tight">
                {article.title}
              </h3>

              <p className="text-xs sm:text-sm font-mono text-zinc-400 mb-6 line-clamp-3 leading-relaxed">
                {article.excerpt}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-[#27272A]/50">
                <span className="text-xs font-mono text-zinc-500">{article.readTime}</span>

                <Link
                  href={`/articles/${article.slug}`}
                  className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[#39FF6A] hover:text-white transition-colors"
                >
                  Read Article
                  <AsteriskIcon size={12} color="#39FF6A" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
