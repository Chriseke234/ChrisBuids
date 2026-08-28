"use client";

import React, { useState } from "react";
import { AsteriskIcon } from "@/components/ui/AsteriskIcon";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const ProjectBriefForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectDescription: "",
    timeline: "1-3 months",
    budget: "Exploring options",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hi Chris, my name is ${formData.name || "a founder"}. I'm looking to build: ${
      formData.projectDescription || "a new digital product"
    }. Timeline: ${formData.timeline}.`
  );

  return (
    <div id="start-project" className="w-full max-w-4xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#27272A] bg-[#0A0A0A] backdrop-blur-md">
          <AsteriskIcon size={14} color="#39FF6A" spin />
          <span className="font-mono text-xs text-[#39FF6A] uppercase tracking-widest font-bold">
            Project Briefing
          </span>
        </div>

        <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase tracking-tight">
          Have an idea? Let&apos;s build it.
        </h2>

        <p className="font-mono text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
          Tell me a bit about what you&apos;re trying to build — I&apos;ll get back to you with architectural next steps and delivery estimates.
        </p>
      </div>

      {/* Glass Brief Form */}
      <div className="glass-panel p-8 sm:p-12 relative border border-[#27272A] hover:border-[#1E3AFF] transition-colors">
        {submitted ? (
          <div className="text-center py-12 space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#39FF6A]/20 border-2 border-[#39FF6A] flex items-center justify-center mx-auto">
              <AsteriskIcon size={24} color="#39FF6A" spin />
            </div>
            <h3 className="font-display font-black text-2xl text-white uppercase">
              Project Brief Received!
            </h3>
            <p className="font-mono text-xs text-zinc-300 max-w-md mx-auto">
              Thank you for sharing your product vision. I&apos;ll review your requirements and reach out via email/WhatsApp shortly.
            </p>
            <div className="pt-4">
              <a
                href={`https://wa.me/2349030375493?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#39FF6A] text-[#0A0A0A] font-display text-xs font-bold uppercase tracking-wider hover:bg-[#1E3AFF] hover:text-white transition-colors"
              >
                <span>Continue on WhatsApp Immediately</span>
                <AsteriskIcon size={14} color="currentColor" />
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="block font-mono text-xs text-zinc-300 uppercase font-bold">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Rivera"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-[#27272A] p-4 font-mono text-sm text-white focus:outline-none focus:border-[#39FF6A] transition-colors"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="block font-mono text-xs text-zinc-300 uppercase font-bold">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-[#27272A] p-4 font-mono text-sm text-white focus:outline-none focus:border-[#39FF6A] transition-colors"
                />
              </div>
            </div>

            {/* What are you trying to build */}
            <div className="space-y-2">
              <label className="block font-mono text-xs text-zinc-300 uppercase font-bold">
                What are you trying to build? *
              </label>
              <textarea
                required
                rows={4}
                placeholder="Briefly describe the product concept, key features, target users, or workflow bottlenecks..."
                value={formData.projectDescription}
                onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
                className="w-full bg-[#0A0A0A] border border-[#27272A] p-4 font-mono text-sm text-white focus:outline-none focus:border-[#39FF6A] transition-colors resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Timeline Dropdown */}
              <div className="space-y-2">
                <label className="block font-mono text-xs text-zinc-300 uppercase font-bold">
                  Target Timeline
                </label>
                <select
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-[#27272A] p-4 font-mono text-sm text-white focus:outline-none focus:border-[#39FF6A] transition-colors"
                >
                  <option value="ASAP (Urgent MVP)">ASAP (Urgent MVP)</option>
                  <option value="1-3 months">1-3 months</option>
                  <option value="Just exploring concept">Just exploring concept</option>
                </select>
              </div>

              {/* Budget Range (Optional) */}
              <div className="space-y-2">
                <label className="block font-mono text-xs text-zinc-300 uppercase font-bold">
                  Budget Range (Optional)
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-[#27272A] p-4 font-mono text-sm text-white focus:outline-none focus:border-[#39FF6A] transition-colors"
                >
                  <option value="Exploring options">Exploring options</option>
                  <option value="<$3,000">&lt; $3,000</option>
                  <option value="$3,000 - $7,000">$3,000 - $7,000</option>
                  <option value="$7,000+">$7,000+</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <MagneticButton variant="primary" className="w-full sm:w-auto">
                <span className="flex items-center gap-2">
                  Submit Project Brief
                  <AsteriskIcon size={14} color="currentColor" />
                </span>
              </MagneticButton>

              <span className="font-mono text-xs text-zinc-500">
                Or reach out instantly via WhatsApp / Email below
              </span>
            </div>
          </form>
        )}

        {/* Secondary Contact Options */}
        <div className="mt-8 pt-8 border-t border-[#27272A] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
          <div className="flex items-center gap-2 text-zinc-400">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#39FF6A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <a
              href="https://api.whatsapp.com/send?phone=2349030375493&text=Hey%2C%20I%20got%20here%20from%20your%20website"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#39FF6A] transition-colors"
            >
              WhatsApp
            </a>
          </div>

          <div className="flex items-center gap-2 text-zinc-400">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E3AFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2"/>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
            <a
              href="mailto:ekechristopher56@gmail.com"
              className="text-white hover:text-[#1E3AFF] transition-colors truncate"
            >
              ekechristopher56@gmail.com
            </a>
          </div>

          <div className="flex items-center gap-2 text-zinc-400">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#39FF6A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect width="4" height="12" x="2" y="9"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
            <a
              href="https://www.linkedin.com/in/christopher-eke-70373027b"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#39FF6A] transition-colors"
            >
              LinkedIn Profile
            </a>
          </div>

          <div className="flex items-center gap-2 text-zinc-400">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1E3AFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
            </svg>
            <a
              href="https://instagram.com/chri_sbuilds"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#1E3AFF] transition-colors"
            >
              @chri_sbuilds
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
