"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Check,
  Cloud,
  Mail,
  MessageCircle,
  Trophy,
  User,
  type LucideIcon,
} from "lucide-react";
import BotFace from "@/components/BotFace";
import MessageDialog from "@/components/home/MessageDialog";
import Tooltip from "@/components/ui/Tooltip";
import { getContactEmail } from "@/lib/contactEmail";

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

export interface ProfileHeaderProps {
  skyGlass?: boolean;
  onToggleSkyGlass?: () => void;
}

export default function ProfileHeader({
  skyGlass = false,
  onToggleSkyGlass,
}: ProfileHeaderProps) {
  const [copied, setCopied] = useState(false);
  const [messageOpen, setMessageOpen] = useState(false);
  const [autoTipOpen, setAutoTipOpen] = useState(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoShowTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoHideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasAutoShownRef = useRef(false);

  const cancelAutoTip = () => {
    hasAutoShownRef.current = true;
    if (autoShowTimerRef.current) {
      clearTimeout(autoShowTimerRef.current);
      autoShowTimerRef.current = null;
    }
    if (autoHideTimerRef.current) {
      clearTimeout(autoHideTimerRef.current);
      autoHideTimerRef.current = null;
    }
    setAutoTipOpen(false);
  };

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
      if (autoShowTimerRef.current) {
        clearTimeout(autoShowTimerRef.current);
      }
      if (autoHideTimerRef.current) {
        clearTimeout(autoHideTimerRef.current);
      }
    };
  }, []);

  // One-time auto-reveal tooltip on Sky Glass button after profile is reached
  useEffect(() => {
    if (!onToggleSkyGlass) return;

    const startAutoSequence = () => {
      if (hasAutoShownRef.current) return;
      hasAutoShownRef.current = true;

      autoShowTimerRef.current = setTimeout(() => {
        setAutoTipOpen(true);
        autoHideTimerRef.current = setTimeout(() => {
          setAutoTipOpen(false);
          autoHideTimerRef.current = null;
        }, 2500);
      }, 2000);
    };

    if (document.documentElement.dataset.profileRevealed === "true") {
      startAutoSequence();
      return;
    }

    window.addEventListener("profile-revealed", startAutoSequence, {
      once: true,
    });
    return () => {
      window.removeEventListener("profile-revealed", startAutoSequence);
    };
  }, [onToggleSkyGlass]);

  const handleCopyEmail = async () => {
    const email = getContactEmail();
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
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
      className={`mx-auto w-full max-w-4xl px-4 pb-0 pt-6 transition-colors duration-200 sm:px-6 sm:pt-10 ${
        skyGlass
          ? "border-b border-transparent"
          : "border-b border-[#E5E5E5] dark:border-[#262626]"
      }`}
    >
      <div
        className={`relative rounded-3xl border p-6 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 sm:p-8 ${
          skyGlass
            ? "liquid-glass-surface border-white/80 dark:border-white/20"
            : "border-transparent bg-transparent"
        }`}
      >
        {/* Top-right Sky Glass toggle pill — fixed width & locked position */}
        {onToggleSkyGlass ? (
          <div className="mb-5 flex justify-end sm:absolute sm:right-6 sm:top-6 sm:mb-0">
            <Tooltip
              content="Toggle between clean view and liquid glass sky"
              side="bottom"
              align="right"
              forceOpen={autoTipOpen}
            >
              <button
                type="button"
                onClick={() => {
                  cancelAutoTip();
                  onToggleSkyGlass();
                }}
                onMouseEnter={cancelAutoTip}
                onFocus={cancelAutoTip}
                aria-pressed={skyGlass}
                aria-label={skyGlass ? "Switch to Clean mode" : "Switch to Sky Glass mode"}
                className={`inline-flex min-w-[116px] shrink-0 items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright ${
                  skyGlass
                    ? "border-white/80 bg-white/65 text-[#0A0A0A] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-[8px] hover:bg-white/85 dark:border-white/20 dark:bg-white/10 dark:text-[#FAFAFA] dark:shadow-none dark:hover:bg-white/20"
                    : "border-[#E5E5E5] bg-[#FFFFFF] text-[#0A0A0A] hover:border-accent-border dark:border-[#262626] dark:bg-[#121212] dark:text-[#FAFAFA] dark:hover:border-accent-border"
                }`}
              >
                <Cloud className="h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.85} />
                <span>Sky Glass</span>
              </button>
            </Tooltip>
          </div>
        ) : null}

        {/* Top profile row */}
        <div className="flex flex-col gap-7 sm:flex-row sm:items-start sm:gap-12">
          {/* Monochrome circular avatar */}
          <div className="shrink-0">
            <div
              className={`flex h-24 w-24 items-center justify-center rounded-full border p-1 sm:h-32 sm:w-32 ${
                skyGlass
                  ? "border-white/80 bg-white/45 dark:border-white/20 dark:bg-white/5"
                  : "border-[#E5E5E5] dark:border-[#262626]"
              }`}
            >
              <div className="flex h-full w-full items-center justify-center rounded-full border border-[#0A0A0A] bg-[#FFFFFF] dark:border-[#FAFAFA] dark:bg-[#121212]">
                <BotFace className="origin-center scale-[1.8] sm:scale-[2.2]" />
              </div>
            </div>
          </div>

          {/* Identity, stats, bio, actions */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:pr-32">
              <h1 className="inline-flex items-center gap-1.5 text-2xl font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA] sm:text-3xl">
                <span>Suraj</span>
                <BadgeCheck
                  className="h-[18px] w-[18px] shrink-0 text-accent sm:h-5 sm:w-5"
                  strokeWidth={2.1}
                  aria-label="Verified"
                />
              </h1>
              <span
                className={`text-sm font-medium ${
                  skyGlass
                    ? "text-[#2B3B48] dark:text-[#C8D6E0]"
                    : "text-[#666666] dark:text-[#A8A8A8]"
                }`}
              >
                @socialsuraj_me
              </span>
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                  skyGlass
                    ? "text-[#2B3B48] dark:text-[#C8D6E0]"
                    : "text-[#666666] dark:text-[#A8A8A8]"
                }`}
              >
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
                  <dd
                    className={`text-sm ${
                      skyGlass
                        ? "text-[#2B3B48] dark:text-[#C8D6E0]"
                        : "text-[#666666] dark:text-[#A8A8A8]"
                    }`}
                  >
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
              <p
                className={
                  skyGlass
                    ? "text-[#2B3B48] dark:text-[#C8D6E0]"
                    : "text-[#666666] dark:text-[#A8A8A8]"
                }
              >
                Content strategist &amp; short-form marketer · Full-stack roots ·
                Worked across 5–6 brand profiles
              </p>
            </div>

            {/* Action buttons */}
            <div className="mt-6 flex max-w-md flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <Tooltip
                  content="Copies my email address to your clipboard"
                  className="w-full"
                >
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className={`inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border px-4 text-[13px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black ${
                      skyGlass
                        ? "border-white/80 bg-white/60 text-[#0A0A0A] hover:bg-white/85 dark:border-white/20 dark:bg-white/10 dark:text-[#FAFAFA] dark:hover:bg-white/20"
                        : "border-[#E5E5E5] bg-[#FFFFFF] text-[#0A0A0A] hover:border-accent-border dark:border-[#262626] dark:bg-[#121212] dark:text-[#FAFAFA] dark:hover:border-accent-border"
                    }`}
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
                </Tooltip>

                <Tooltip
                  content="Watch my 60-second intro video on LinkedIn"
                  className="w-full"
                >
                  <a
                    href={INTRO_VIDEO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border px-4 text-[13px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black ${
                      skyGlass
                        ? "border-white/80 bg-white/60 text-[#0A0A0A] hover:bg-white/85 dark:border-white/20 dark:bg-white/10 dark:text-[#FAFAFA] dark:hover:bg-white/20"
                        : "border-[#E5E5E5] bg-[#FFFFFF] text-[#0A0A0A] hover:border-accent-border dark:border-[#262626] dark:bg-[#121212] dark:text-[#FAFAFA] dark:hover:border-accent-border"
                    }`}
                  >
                    <span>60s Intro</span>
                    <ArrowUpRight
                      className={`h-3.5 w-3.5 ${
                        skyGlass
                          ? "text-[#2B3B48] dark:text-[#C8D6E0]"
                          : "text-[#666666] dark:text-[#A8A8A8]"
                      }`}
                      strokeWidth={1.75}
                    />
                  </a>
                </Tooltip>
              </div>

              <Tooltip
                content="Send a direct message straight to my email"
                side="bottom"
                className="w-full"
              >
                <button
                  type="button"
                  onClick={() => setMessageOpen(true)}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 text-[13px] font-semibold tracking-[0.01em] text-accent-fg transition-colors duration-150 hover:bg-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.9} />
                  <span>Message</span>
                </button>
              </Tooltip>
            </div>
          </div>
        </div>

        {/* Highlights row */}
        <nav
          aria-label="Profile Highlights"
          className="mt-8 -mb-2 flex items-center gap-6 overflow-x-auto px-1 py-2 sm:gap-9"
        >
          {HIGHLIGHTS.map(({ label, href, Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex shrink-0 flex-col items-center gap-2 focus:outline-none"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-[#007BA7] to-[#47C2E6] p-[2px] transition-transform duration-150 group-hover:scale-[1.03] group-focus-visible:ring-2 group-focus-visible:ring-accent-bright group-focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black sm:h-[72px] sm:w-[72px]">
                <span
                  className={`flex h-full w-full items-center justify-center rounded-full p-[2px] ${
                    skyGlass
                      ? "bg-white/80 dark:bg-[#040D14]/85"
                      : "bg-[#FFFFFF] dark:bg-black"
                  }`}
                >
                  <span
                    className={`flex h-full w-full items-center justify-center rounded-full transition-colors duration-150 ${
                      skyGlass
                        ? "bg-white/65 text-[#0A0A0A] group-hover:bg-accent-tint group-hover:text-accent dark:bg-white/10 dark:text-[#FAFAFA] dark:group-hover:bg-accent-tint dark:group-hover:text-accent"
                        : "bg-[#F5F5F5] text-[#0A0A0A] group-hover:bg-accent-tint group-hover:text-accent dark:bg-[#121212] dark:text-[#FAFAFA] dark:group-hover:bg-accent-tint dark:group-hover:text-accent"
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                </span>
              </span>
              <span
                className={`text-xs font-medium tracking-tight transition-colors duration-150 ${
                  skyGlass
                    ? "text-[#2B3B48] group-hover:text-[#0A0A0A] dark:text-[#C8D6E0] dark:group-hover:text-[#FAFAFA]"
                    : "text-[#666666] group-hover:text-[#0A0A0A] dark:text-[#A8A8A8] dark:group-hover:text-[#FAFAFA]"
                }`}
              >
                {label}
              </span>
            </Link>
          ))}
        </nav>
      </div>

      <MessageDialog
        open={messageOpen}
        onClose={() => setMessageOpen(false)}
      />
    </section>
  );
}
