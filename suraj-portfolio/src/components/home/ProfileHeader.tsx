"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Check,
  Mail,
  MessageCircle,
  Trophy,
  User,
  type LucideIcon,
} from "lucide-react";
import BotFace from "@/components/BotFace";
import MessageDialog from "@/components/home/MessageDialog";

const EMAIL_ADDRESS = "surajthapa7787@gmail.com";
const INTRO_VIDEO_URL = "https://lnkd.in/p/eV8xwx79";

const PROFILE_STATS = [
  { value: "45K+", label: "YouTube" },
  { value: "1.5M+", label: "IG Views" },
  { value: "5–6", label: "Brands" },
] as const;

const HIGHLIGHTS: { label: string; href: string; Icon: LucideIcon }[] = [
  { label: "About", href: "/about", Icon: User },
  { label: "Work", href: "/work", Icon: Briefcase },
  { label: "Wins", href: "/work/full-stack-and-hackathons", Icon: Trophy },
  { label: "Contact", href: "/contact", Icon: Mail },
];

export default function ProfileHeader() {
  const [copied, setCopied] = useState(false);
  const [messageOpen, setMessageOpen] = useState(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = EMAIL_ADDRESS;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = setTimeout(() => {
      setCopied(false);
      resetTimerRef.current = null;
    }, 2000);
  };

  return (
    <section
      aria-label="Profile Header"
      className="mx-auto w-full max-w-4xl border-b border-[#E5E5E5] px-6 pb-10 pt-10 transition-colors duration-200 dark:border-[#262626] sm:pt-14"
    >
      {/* Top profile row */}
      <div className="flex flex-col gap-7 sm:flex-row sm:items-start sm:gap-12">
        {/* Monochrome circular avatar */}
        <div className="shrink-0">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#E5E5E5] p-1 dark:border-[#262626] sm:h-32 sm:w-32">
            <div className="flex h-full w-full items-center justify-center rounded-full border border-[#0A0A0A] bg-[#FFFFFF] dark:border-[#FAFAFA] dark:bg-[#121212]">
              <BotFace className="origin-center scale-[1.8] sm:scale-[2.2]" />
            </div>
          </div>
        </div>

        {/* Identity, stats, bio, actions */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h1 className="inline-flex items-center gap-1.5 text-2xl font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA] sm:text-3xl">
              <span>Suraj</span>
              <BadgeCheck
                className="h-[18px] w-[18px] shrink-0 text-accent-bright sm:h-5 sm:w-5"
                strokeWidth={2.1}
                aria-label="Verified"
              />
            </h1>
            <span className="text-sm font-medium text-[#666666] dark:text-[#A8A8A8]">
              @socialsuraj_me
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#666666] dark:text-[#A8A8A8]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-complement"
              />
              Open to roles
            </span>
          </div>

          {/* Proof stats row */}
          <dl className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3 sm:gap-x-9">
            {PROFILE_STATS.map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-1.5">
                <dt className="tabular-nums text-[15px] font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA]">
                  {stat.value}
                </dt>
                <dd className="text-sm text-[#666666] dark:text-[#A8A8A8]">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>

          {/* Bio */}
          <div className="mt-5 max-w-xl space-y-1 text-sm leading-relaxed">
            <p className="font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">
              People treat social media as time-pass. I treat it like attention
              and psychology.
            </p>
            <p className="text-[#666666] dark:text-[#A8A8A8]">
              Content strategist &amp; short-form marketer · Full-stack roots ·
              Worked across 5–6 brand profiles
            </p>
          </div>

          {/* Action buttons */}
          <div className="mt-6 flex max-w-md flex-col gap-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] px-4 text-[13px] font-medium text-[#0A0A0A] transition-colors duration-150 hover:border-accent-border focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 dark:border-[#262626] dark:bg-[#121212] dark:text-[#FAFAFA] dark:hover:border-accent-border dark:focus-visible:ring-offset-black"
              >
                {copied ? (
                  <>
                    <span>Copied</span>
                    <Check className="h-3.5 w-3.5 text-accent" strokeWidth={2.25} />
                  </>
                ) : (
                  <>
                    <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>Email</span>
                  </>
                )}
              </button>

              <a
                href={INTRO_VIDEO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] px-4 text-[13px] font-medium text-[#0A0A0A] transition-colors duration-150 hover:border-accent-border focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 dark:border-[#262626] dark:bg-[#121212] dark:text-[#FAFAFA] dark:hover:border-accent-border dark:focus-visible:ring-offset-black"
              >
                <span>60s Intro</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#666666] dark:text-[#A8A8A8]" strokeWidth={1.75} />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMessageOpen(true)}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 text-[13px] font-semibold tracking-[0.01em] text-accent-fg transition-colors duration-150 hover:bg-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.9} />
              <span>Message</span>
            </button>
          </div>
        </div>
      </div>

      {/* Monochrome Highlights row */}
      <nav
        aria-label="Profile Highlights"
        className="mt-10 flex items-center gap-6 overflow-x-auto pb-1 sm:gap-9"
      >
        {HIGHLIGHTS.map(({ label, href, Icon }) => (
          <Link
            key={href}
            href={href}
            className="group flex shrink-0 flex-col items-center gap-2 focus:outline-none"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-[#1DACD6] to-[#6FCFEC] p-[2px] transition-transform duration-150 group-hover:scale-[1.03] group-focus-visible:ring-2 group-focus-visible:ring-accent-bright group-focus-visible:ring-offset-2 dark:group-focus-visible:ring-offset-black sm:h-[72px] sm:w-[72px]">
              <span className="flex h-full w-full items-center justify-center rounded-full bg-[#FFFFFF] p-[2px] dark:bg-black">
                <span className="flex h-full w-full items-center justify-center rounded-full bg-[#F5F5F5] text-[#0A0A0A] transition-colors duration-150 group-hover:bg-accent-tint group-hover:text-accent dark:bg-[#121212] dark:text-[#FAFAFA] dark:group-hover:bg-accent-tint dark:group-hover:text-accent">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
              </span>
            </span>
            <span className="text-xs font-medium tracking-tight text-[#666666] transition-colors duration-150 group-hover:text-[#0A0A0A] dark:text-[#A8A8A8] dark:group-hover:text-[#FAFAFA]">
              {label}
            </span>
          </Link>
        ))}
      </nav>

      <MessageDialog
        open={messageOpen}
        onClose={() => setMessageOpen(false)}
      />
    </section>
  );
}
