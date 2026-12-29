"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import HeroDotCanvas from "@/components/home/HeroDotCanvas";
import { SITE_CONFIG } from "@/data/site";

export default function HeroSection() {
  return (
    <section className="relative pt-36 pb-20 border-b border-neutral-200 overflow-hidden">
      <HeroDotCanvas />
      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2.5 border border-neutral-300 bg-white/90 px-3.5 py-1.5 rounded-full text-xs font-medium text-neutral-700 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-40" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-black" />
          </span>
          <span>{SITE_CONFIG.availabilityText}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-6xl md:text-[68px] font-semibold tracking-[-0.04em] leading-[1.03] text-black max-w-4xl"
        >
          {SITE_CONFIG.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="text-base sm:text-lg text-neutral-600 max-w-2xl mt-7 leading-relaxed"
        >
          I&apos;m <span className="text-black font-medium">{SITE_CONFIG.brandName}</span>.{" "}
          {SITE_CONFIG.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center gap-3 mt-10"
        >
          <Link
            href="/work"
            className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-neutral-800 transition-colors"
          >
            <span>View Proof of Work</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={SITE_CONFIG.introVideoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-black border border-black px-6 py-3 rounded-lg text-sm font-medium hover:bg-neutral-100 transition-colors"
          >
            <Play className="w-3.5 h-3.5" />
            <span>60-Sec Intro Video</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-neutral-600 hover:text-black px-4 py-3 text-sm font-medium transition-colors"
          >
            <span>Get in touch</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
