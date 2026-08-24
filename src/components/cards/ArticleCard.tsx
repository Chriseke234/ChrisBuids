"use client";

import React from "react";
import Link from "next/link";
import { Article } from "@/data/articles";
import { AsteriskIcon } from "../ui/AsteriskIcon";

interface ArticleCardProps {
  article: Article;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  return (
    <div className="group bg-[#0A0A0A] border border-[#27272A] hover:border-[#39FF6A] transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#27272A]">
          <span className="text-xs font-mono text-[#1E3AFF] font-bold tracking-widest uppercase">
            {article.category}
          </span>
          <span className="text-xs font-mono text-zinc-500">{article.date}</span>
        </div>

        <h3 className="font-display font-black text-xl sm:text-2xl text-white mb-3 group-hover:text-[#39FF6A] transition-colors leading-tight">
          {article.title}
        </h3>

        <p className="text-xs sm:text-sm font-mono text-zinc-400 mb-6 leading-relaxed">
          {article.excerpt}
        </p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-[#27272A]">
        <span className="text-xs font-mono text-zinc-500">{article.readTime}</span>
        <Link
          href={`/articles/${article.slug}`}
          className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-wider text-[#39FF6A] hover:text-white transition-colors"
        >
          <span>Read Full</span>
          <AsteriskIcon size={12} color="currentColor" />
        </Link>
      </div>
    </div>
  );
};
