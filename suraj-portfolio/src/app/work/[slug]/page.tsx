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
  if (!project) return { title: "Proof Not Found" };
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
    <PageTransition className="mx-auto max-w-4xl bg-[#FFFFFF] px-6 pt-36 pb-20 transition-colors duration-200 dark:bg-black sm:pt-44">
      <Link
        href="/work"
        className="mb-10 inline-flex items-center gap-2 text-xs font-medium text-[#666666] transition-colors hover:text-accent dark:text-[#A8A8A8] dark:hover:text-accent"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Work</span>
      </Link>

      <div className="border-b border-[#E5E5E5] pb-10 dark:border-[#262626]">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#666666] dark:text-[#A8A8A8]">
          <span className="rounded-full bg-accent-tint px-2.5 py-0.5 font-medium uppercase tracking-[0.12em] text-accent">
            {project.category}
          </span>
          <span>·</span>
          <span className="font-mono">{project.year}</span>
        </div>

        <h1 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.04em] text-[#0A0A0A] dark:text-[#FAFAFA] sm:text-5xl">
          {project.title}
        </h1>

        <div className="mt-5 inline-block rounded-full bg-accent px-3.5 py-1.5 text-xs font-medium text-accent-fg">
          {project.metric}
        </div>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#666666] dark:text-[#A8A8A8]">
          {project.summary}
        </p>
      </div>

      {/* Problem -> What I did -> Outcome */}
      <div className="divide-y divide-[#E5E5E5] border-b border-[#E5E5E5] dark:divide-[#262626] dark:border-[#262626]">
        <div className="grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:gap-8">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[#666666] dark:text-[#A8A8A8] sm:col-span-3">
            Problem
          </h2>
          <p className="text-sm leading-relaxed text-[#0A0A0A] dark:text-[#FAFAFA] sm:col-span-9 sm:text-base">
            {project.challenge}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:gap-8">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[#666666] dark:text-[#A8A8A8] sm:col-span-3">
            What I did
          </h2>
          <p className="text-sm leading-relaxed text-[#0A0A0A] dark:text-[#FAFAFA] sm:col-span-9 sm:text-base">
            {project.approach}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:gap-8">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[#666666] dark:text-[#A8A8A8] sm:col-span-3">
            Outcome
          </h2>
          <p className="text-sm font-medium leading-relaxed text-[#0A0A0A] dark:text-[#FAFAFA] sm:col-span-9 sm:text-base">
            {project.outcome}
          </p>
        </div>
      </div>

      {/* Media Placeholder Slot */}
      <div className="my-10 rounded-2xl border border-dashed border-[#E5E5E5] bg-[#FFFFFF] px-6 py-12 text-center dark:border-[#262626] dark:bg-[#121212]">
        <Film className="mx-auto mb-3 h-5 w-5 text-[#666666] dark:text-[#A8A8A8]" />
        <div className="text-sm font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">
          Media Placeholder Slot
        </div>
        <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[#666666] dark:text-[#A8A8A8]">
          Add <code className="rounded border border-[#E5E5E5] px-1.5 py-0.5 dark:border-[#262626]">mediaUrl</code> to{" "}
          <code className="rounded border border-[#E5E5E5] px-1.5 py-0.5 dark:border-[#262626]">{project.slug}</code> in{" "}
          <code className="rounded border border-[#E5E5E5] px-1.5 py-0.5 dark:border-[#262626]">src/data/projects.ts</code> to drop in GitHub links, project screenshots, or reels here.
        </p>
      </div>

      {/* Next Proof */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E5E5] pt-8 dark:border-[#262626]">
        <span className="text-xs uppercase tracking-[0.14em] text-[#666666] dark:text-[#A8A8A8]">
          Next
        </span>
        <Link
          href={`/work/${nextProject.slug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#0A0A0A] transition-colors hover:text-accent dark:text-[#FAFAFA] dark:hover:text-accent"
        >
          <span>{nextProject.title}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </PageTransition>
  );
}
