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
        <div className="mt-8 pt-8 border-t border-[#27272A] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-3 text-zinc-400">
            <span>Direct WhatsApp:</span>
            <a
              href="https://wa.me/2349030375493?text=Hi%20Chris,%20I'm%20interested%20in%20building%20a%20project!"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#39FF6A] font-bold hover:underline"
            >
              +234 903 037 5493
            </a>
          </div>

          <div className="flex items-center gap-3 text-zinc-400">
            <span>Direct Email:</span>
            <a
              href="mailto:ekechristopher56@gmail.com"
              className="text-[#1E3AFF] font-bold hover:underline"
            >
              ekechristopher56@gmail.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
