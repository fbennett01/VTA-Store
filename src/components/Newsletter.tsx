"use client";

import React, { useState } from "react";
import { useToast } from "./Toast";

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Regex check
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      toast("Please enter a valid email address.");
      return;
    }

    // Success flow
    toast("Subscribed! We will notify you of Drop 02.");
    setEmail("");
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24 border-t border-zinc-200">
      <div className="relative bg-white border border-zinc-200/80 p-8 md:p-12 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-8 overflow-hidden shadow-xs">
        {/* Glow decoration (very subtle) */}
        <div className="absolute top-0 right-0 w-[30%] aspect-square rounded-full bg-radial from-tide-600/5 to-transparent blur-2xl pointer-events-none" />

        <div className="max-w-md">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-tide-600 font-semibold mb-2 block">
            Stay Updated
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink-900 mb-3">
            Get the next drop first.
          </h2>
          <p className="text-ink-900/75 text-sm font-sans leading-relaxed">
            Drop 01 is extremely limited. Leave your email to receive early access to the next supply drop and civic reports.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full md:max-w-md flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              type="email"
              placeholder="YOUR EMAIL"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-200 focus:border-sun-500 hover:border-zinc-300 text-ink-900 px-4 py-3 rounded text-xs font-mono tracking-widest placeholder-ink-900/30 focus:outline-none transition-all uppercase"
              aria-label="Email address for newsletter subscription"
              required
            />
          </div>
          <button
            type="submit"
            className="bg-sun-500 hover:bg-sun-400 text-ink-900 px-6 py-3 rounded font-mono text-xs font-bold uppercase tracking-widest transition-all duration-200 focus:outline-none flex-shrink-0 flex items-center justify-center gap-1 group hover:-translate-y-0.5 hover:translate-x-0.5"
          >
            <span>Subscribe</span>
            <span className="font-bold text-ink-900 group-hover:translate-x-1 transition-transform">»</span>
          </button>
        </form>
      </div>
    </section>
  );
};
