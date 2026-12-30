import type { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";
import WorkArchiveClient from "@/components/work/WorkArchiveClient";

export const metadata: Metadata = {
  title: "Work",
  description:
    "A small, honest index of things I've shipped, tested, and measured.",
};

export default function WorkPage() {
  return (
    <PageTransition className="mx-auto max-w-5xl bg-[#FFFFFF] px-6 pt-36 pb-20 transition-colors duration-200 dark:bg-black sm:pt-44">
      <div className="border-b border-[#E5E5E5] pb-10 dark:border-[#262626]">
        <h1 className="text-4xl font-semibold tracking-[-0.04em] text-[#0A0A0A] dark:text-[#FAFAFA] sm:text-5xl">
          Proof, not promises.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#666666] dark:text-[#A8A8A8]">
          A small, honest index of things I&apos;ve shipped, tested, and
          measured. I&apos;d rather show a few real outcomes than twenty
          inflated slides.
        </p>
      </div>

      <WorkArchiveClient />
    </PageTransition>
  );
}
