"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { VERIFIED_METRICS } from "@/data/site";
import type { MetricItem } from "@/types/portfolio";

function AnimatedNumber({ item }: { item: MetricItem }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(`0${item.suffix}`);

  useEffect(() => {
    if (!isInView) return;
    const duration = 850;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = item.value * eased;
      setDisplay(
        (item.decimals ? val.toFixed(item.decimals) : Math.round(val).toString()) +
          item.suffix
      );
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, item]);

  return (
    <div
      ref={ref}
      className="text-4xl font-semibold tracking-[-0.04em] tabular-nums text-black"
    >
      {display}
    </div>
  );
}

export default function MetricsBand() {
  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="max-w-5xl mx-auto px-6 py-14">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
          Verified Numbers
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {VERIFIED_METRICS.map((m, idx) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="border border-neutral-200 rounded-xl p-6 bg-white hover:border-black transition-colors"
            >
              <AnimatedNumber item={m} />
              <div className="text-sm font-semibold text-black mt-3">
                {m.label}
              </div>
              <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed">
                {m.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
