"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="border-b border-[#E5E5E5] bg-[#FFFFFF] pt-36 pb-20 sm:pt-44 sm:pb-24">
      <div className="mx-auto max-w-5xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs font-medium uppercase tracking-[0.16em] text-[#666666]"
        >
          Strategy · Short-Form · Full-Stack
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.06] tracking-[-0.04em] text-[#0A0A0A] sm:text-6xl md:text-[64px]"
        >
          People treat social media as time-pass. I treat it like attention and
          psychology.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-2xl text-base leading-relaxed text-[#666666] sm:text-lg"
        >
          I&apos;m Suraj — a content strategist and short-form marketer with a
          full-stack background. Having worked on Instagram profiles for 5–6
          brands, I script for retention, understand human attention, and build
          content strategies that actually hold people.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-85"
          >
            <span>See the proof</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full border border-[#E5E5E5] bg-[#FFFFFF] px-6 py-3 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-[#0A0A0A]"
          >
            Get in touch
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
