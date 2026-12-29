import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Film } from "lucide-react";
import PageTransition from "@/components/layout/PageTransition";
import { getProjectBySlug, PROJECTS } from "@/data/projects";

interface CaseStudyPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: CaseStudyPageProps): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: "Case Study Not Found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <PageTransition className="pt-36 pb-16 max-w-4xl mx-auto px-6">
      <Link
        href="/work"
        className="inline-flex items-center gap-2 text-xs font-medium text-neutral-500 hover:text-black transition-colors mb-10"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Work Archive</span>
      </Link>

      <div className="border-b border-neutral-200 pb-10">
        <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
          <span className="uppercase tracking-widest font-semibold">
            {project.category}
          </span>
          <span>·</span>
          <span className="font-mono">{project.year}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.04em] leading-[1.06] text-black mt-4">
          {project.title}
        </h1>

        <div className="mt-6 inline-block text-xs font-semibold bg-black text-white px-3.5 py-1.5 rounded-lg">
          {project.metric}
        </div>

        <p className="text-base text-neutral-600 mt-6 leading-relaxed">
          {project.summary}
        </p>
      </div>

      {/* Reserved Media Proof Slot */}
      <div className="my-10 border border-dashed border-neutral-300 rounded-2xl bg-neutral-50 p-10 text-center">
        <Film className="w-6 h-6 text-neutral-400 mx-auto mb-3" />
        <div className="text-sm font-semibold text-black">
          Case Study Media / Screenshot Slot
        </div>
        <p className="text-xs text-neutral-500 mt-1.5 max-w-md mx-auto">
          Add <code className="bg-neutral-200/70 px-1.5 py-0.5 rounded">mediaUrl</code> to{" "}
          <code className="bg-neutral-200/70 px-1.5 py-0.5 rounded">{project.slug}</code> in{" "}
          <code className="bg-neutral-200/70 px-1.5 py-0.5 rounded">src/data/projects.ts</code> to render Reels, embeds, or analytics screenshots here.
        </p>
      </div>

      {/* Structured Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-b border-neutral-200">
        <div className="border border-neutral-200 rounded-xl p-6 bg-white">
          <div className="text-[11px] font-semibold uppercase tracking-widest text-neutral-500 mb-3">
            01 / Challenge
          </div>
          <p className="text-sm text-neutral-700 leading-relaxed">
            {project.challenge}
          </p>
        </div>
        <div className="border border-neutral-200 rounded-xl p-6 bg-white">
          <div className="text-[11px] font-semibold uppercase tracking-widest text-neutral-500 mb-3">
            02 / Approach
          </div>
          <p className="text-sm text-neutral-700 leading-relaxed">
            {project.approach}
          </p>
        </div>
        <div className="border border-black rounded-xl p-6 bg-white">
          <div className="text-[11px] font-semibold uppercase tracking-widest text-neutral-500 mb-3">
            03 / Outcome
          </div>
          <p className="text-sm text-black font-medium leading-relaxed">
            {project.outcome}
          </p>
        </div>
      </div>

      {/* Deliverables */}
      <div className="py-10 border-b border-neutral-200">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-4">
          Key Deliverables
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {project.deliverables.map((d) => (
            <span
              key={d}
              className="text-xs font-medium px-3 py-1.5 rounded-lg border border-neutral-200 bg-neutral-50 text-black"
            >
              {d}
            </span>
          ))}
        </div>
      </div>

      {/* Next Case Study */}
      <div className="pt-10 flex items-center justify-between gap-4">
        <span className="text-xs text-neutral-500 uppercase tracking-widest">
          Next Case Study
        </span>
        <Link
          href={`/work/${nextProject.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:underline"
        >
          <span>{nextProject.title}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </PageTransition>
  );
}
