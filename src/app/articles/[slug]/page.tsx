import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES } from "@/data/articles";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";

interface ArticleDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export default async function ArticleDetailPage({ params }: ArticleDetailProps) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      {/* Back link */}
      <div>
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-[#39FF6A] transition-colors"
        >
          ← Back to Articles
        </Link>
      </div>

      {/* Header */}
      <div className="space-y-6 border-b border-[#27272A] pb-8">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-[#1E3AFF] font-bold uppercase tracking-widest px-3 py-1 bg-[#1E3AFF]/10 border border-[#1E3AFF]/30">
            {article.category}
          </span>
          <span className="text-zinc-500">{article.date} · {article.readTime}</span>
        </div>

        <h1 className="font-display font-black text-3xl sm:text-5xl text-white leading-tight uppercase">
          {article.title}
        </h1>

        <p className="font-mono text-base text-zinc-300 italic border-l-2 border-[#39FF6A] pl-4 py-1">
          {article.excerpt}
        </p>

        <div className="flex items-center gap-3 pt-2 text-xs font-mono text-zinc-400">
          <span>Written by <strong className="text-white">{article.author}</strong></span>
          <AsteriskIcon size={12} color="#39FF6A" />
          <span>AI Web &amp; Digital Product Builder</span>
        </div>
      </div>

      {/* Article Body Content */}
      <div className="prose prose-invert max-w-none font-mono text-zinc-300 space-y-6 leading-relaxed">
        {article.content.split("\n\n").map((paragraph, i) => {
          if (paragraph.startsWith("### ")) {
            return (
              <h3 key={i} className="font-display text-2xl font-black text-white uppercase pt-6 mb-2">
                {paragraph.replace("### ", "")}
              </h3>
            );
          }
          return <p key={i}>{paragraph}</p>;
        })}
      </div>

      {/* Footer Callout */}
      <div className="p-8 border border-[#27272A] bg-[#0A0A0A] space-y-4 hover:border-[#39FF6A] transition-colors mt-12">
        <div className="flex items-center gap-2 text-xs font-mono text-[#39FF6A] uppercase tracking-widest">
          <AsteriskIcon size={14} color="#39FF6A" spin />
          <span>Want to build something based on these principles?</span>
        </div>
        <h4 className="font-display font-black text-xl text-white uppercase">
          Let&apos;s collaborate on your next venture
        </h4>
        <p className="font-mono text-xs text-zinc-400">
          Have an idea or need an engineering review of your current stack? Reach out directly via WhatsApp.
        </p>
        <a
          href="https://wa.me/2349053896589?text=Hi%20Chris,%20I%20read%20your%20article%20and%20wanted%20to%20connect!"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#39FF6A] text-[#0A0A0A] font-display text-xs font-bold uppercase tracking-wider hover:bg-[#1E3AFF] hover:text-white transition-colors"
        >
          <span>Chat on WhatsApp</span>
          <AsteriskIcon size={14} color="currentColor" />
        </a>
      </div>
    </article>
  );
}
