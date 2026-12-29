import type { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";
import WorkArchiveClient from "@/components/work/WorkArchiveClient";

export const metadata: Metadata = {
  title: "Work & Proof",
  description:
    "Verified case studies, organic social growth numbers, content systems, and AI workflows by Suraj.",
};

export default function WorkPage() {
  return (
    <PageTransition className="pt-36 pb-16 max-w-5xl mx-auto px-6">
      <div className="border-b border-neutral-200 pb-10">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
          Work &amp; Proof Archive
        </span>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] mt-3">
          Results, systems, and experiments.
        </h1>
        <p className="text-base text-neutral-600 max-w-2xl mt-4 leading-relaxed">
          Every project below is grounded in real execution—from scaling organic reach to building content systems and AI editing pipelines.
        </p>
      </div>

      <WorkArchiveClient />
    </PageTransition>
  );
}
