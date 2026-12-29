"use client";

import { motion } from "framer-motion";

const STATS = [
  {
    value: "45K+",
    label: "YouTube subscribers grown",
  },
  {
    value: "1.5M+",
    label: "Organic Instagram views",
  },
  {
    value: "0 → 600",
    label: "Followers & real sales in 3 weeks (Retail B2C)",
  },
  {
    value: "2×",
    label: "College Hackathon Wins (1st Prize)",
  },
] as const;

export default function MetricsBand() {
  return (
    <section className="border-b border-[#E5E5E5] bg-[#FFFFFF]">
      <div className="mx-auto max-w-5xl px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.value}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="border-t border-[#E5E5E5] pt-5"
            >
              <div className="text-3xl font-semibold tracking-[-0.04em] text-[#0A0A0A] tabular-nums sm:text-[34px]">
                {stat.value}
              </div>
              <p className="mt-2 text-sm leading-snug text-[#666666]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
