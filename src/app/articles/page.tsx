"use client";

import React from "react";
import dynamic from "next/dynamic";
import { ARTICLES } from "@/data/articles";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";

const RotatingArticleCarousel = dynamic(
  () => import("@/components/3d/RotatingArticleCarousel").then((mod) => mod.RotatingArticleCarousel),
  { ssr: false }
);

export default function ArticlesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      {/* Header */}
      <div className="space-y-4 border-b border-[#27272A] pb-8">
        <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-widest">
          <AsteriskIcon size={14} color="#39FF6A" spin />
          <span>Technical Thoughts &amp; Guides</span>
        </div>
        <h1 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
          Articles &amp; Writings
        </h1>
        <p className="font-mono text-base text-zinc-400 max-w-2xl">
          Observations on shipping products, AI product engineering, Next.js architecture, and modern full-stack workflows.
        </p>
      </div>

      {/* 3D Rotating Carousel Section */}
      <div className="space-y-6">
        <h2 className="font-display font-black text-2xl text-white uppercase flex items-center gap-3">
          <AsteriskIcon size={18} color="#1E3AFF" />
          <span>Interactive 3D Carousel</span>
        </h2>
        <RotatingArticleCarousel />
      </div>

      {/* Grid of Articles */}
      <div className="space-y-8 pt-8 border-t border-[#27272A]">
        <h2 className="font-display font-black text-2xl text-white uppercase flex items-center gap-3">
          <AsteriskIcon size={18} color="#39FF6A" />
          <span>All Articles Index</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTICLES.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </div>
    </div>
  );
}
