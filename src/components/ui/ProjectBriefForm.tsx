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

  const inputClasses =
    "w-full rounded-lg bg-white/[0.03] border border-white/[0.1] px-4 py-3 font-sans text-base text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#39FF6A]/70 focus:bg-white/[0.05] transition-[border-color,background-color] duration-150";

  return (
    <div id="start-project" className="w-full max-w-4xl mx-auto space-y-10">
      {/* Header */}
      <div className="text-center space-y-3.5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel">
          <AsteriskIcon size={12} color="#39FF6A" spin />
          <span className="font-mono text-xs text-zinc-300 uppercase tracking-wider">
            Project Briefing
          </span>
        </div>

        <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-5xl text-white tracking-[-0.03em]">
          Have an idea? Let&apos;s build it.
        </h2>

        <p className="font-sans text-base text-zinc-400 max-w-[54ch] mx-auto leading-relaxed">
          Tell me a bit about what you&apos;re trying to build — I&apos;ll get back to you with architectural next steps and delivery estimates.
        </p>
      </div>

      {/* Glass Brief Form */}
      <div className="glass-panel p-7 sm:p-10 relative">
        {submitted ? (
          <div className="text-center py-10 space-y-5">
            <div className="w-14 h-14 rounded-full bg-[#39FF6A]/15 border border-[#39FF6A]/40 flex items-center justify-center mx-auto">
              <AsteriskIcon size={22} color="#39FF6A" spin />
            </div>
            <h3 className="font-display font-semibold text-2xl text-white tracking-[-0.02em]">
              Project Brief Received
            </h3>
            <p className="font-sans text-sm text-zinc-400 max-w-[46ch] mx-auto leading-relaxed">
              Thank you for sharing your product vision. I&apos;ll review your requirements and reach out via email or WhatsApp shortly.
            </p>
            <div className="pt-2">
              <a
                href={`https://api.whatsapp.com/send?phone=2349030375493&text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#39FF6A] text-[#0A0A0A] font-sans text-sm font-semibold hover:bg-[#52FF7E] active:scale-[0.97] transition-[background-color,transform] duration-150"
              >
                <span>Continue on WhatsApp</span>
                <AsteriskIcon size={13} color="#0A0A0A" />
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="block font-sans text-xs font-medium text-zinc-300">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Alex Rivera"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={inputClasses}
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="block font-sans text-xs font-medium text-zinc-300">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={inputClasses}
                />
              </div>
            </div>

            {/* What are you trying to build */}
            <div className="space-y-1.5">
              <label className="block font-sans text-xs font-medium text-zinc-300">
                What are you trying to build? *
              </label>
              <textarea
                required
                rows={4}
                placeholder="Briefly describe the product concept, key features, target users, or workflow bottlenecks..."
                value={formData.projectDescription}
                onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
                className={`${inputClasses} resize-none`}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Timeline Dropdown */}
              <div className="space-y-1.5">
                <label className="block font-sans text-xs font-medium text-zinc-300">
                  Target Timeline
                </label>
                <select
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  className={`${inputClasses} bg-[#111113]`}
                >
                  <option value="ASAP (Urgent MVP)">ASAP (Urgent MVP)</option>
                  <option value="1-3 months">1–3 months</option>
                  <option value="Just exploring concept">Just exploring</option>
                </select>
              </div>

              {/* Budget Range (Optional) */}
              <div className="space-y-1.5">
                <label className="block font-sans text-xs font-medium text-zinc-300">
                  Budget Range (Optional)
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className={`${inputClasses} bg-[#111113]`}
                >
                  <option value="Exploring options">Exploring options</option>
                  <option value="<$3,000">&lt; $3,000</option>
                  <option value="$3,000 - $7,000">$3,000 – $7,000</option>
                  <option value="$7,000+">$7,000+</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <MagneticButton type="submit" variant="primary" className="w-full sm:w-auto">
                <span className="flex items-center gap-2">
                  <span>Submit Project Brief</span>
                  <AsteriskIcon size={13} color="currentColor" />
                </span>
              </MagneticButton>

              <span className="font-sans text-xs text-zinc-500">
                Or reach out directly via WhatsApp or email below
              </span>
            </div>
          </form>
        )}

        {/* Secondary Contact Options */}
        <div className="mt-8 pt-7 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-sans">
          <a
            href="https://api.whatsapp.com/send?phone=2349030375493&text=Hey%2C%20I%20got%20here%20from%20your%20website"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-zinc-300 hover:text-[#39FF6A] transition-colors duration-150"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>WhatsApp</span>
          </a>

          <a
            href="mailto:ekechristopher56@gmail.com"
            className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors duration-150 truncate"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <span className="truncate">ekechristopher56@gmail.com</span>
          </a>

          <a
            href="https://www.linkedin.com/in/christopher-eke-70373027b"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-zinc-300 hover:text-[#39FF6A] transition-colors duration-150"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            <span>LinkedIn</span>
          </a>

          <a
            href="https://instagram.com/chri_sbuilds"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors duration-150"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            <span>@chri_sbuilds</span>
          </a>
        </div>
      </div>
    </div>
  );
};
