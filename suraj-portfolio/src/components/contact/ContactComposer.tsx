"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { getContactEmail } from "@/lib/contactEmail";

const VERIFIED_LINKS = [
  {
    label: "60-sec Intro Video",
    detail: "Fastest way to see how I think.",
    href: "https://lnkd.in/p/eV8xwx79",
  },
  {
    label: "Instagram",
    detail: "@socialsuraj_me",
    href: "https://www.instagram.com/socialsuraj_me",
  },
  {
    label: "LinkedIn",
    detail: "linkedin.com/in/suraj-thapa-",
    href: "https://www.linkedin.com/in/suraj-thapa-/",
  },
] as const;

export default function ContactComposer() {
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setEmail(getContactEmail());
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const address = email ?? getContactEmail();
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = address;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl">
      <div className="border-b border-[#E5E5E5] pb-12 dark:border-[#262626]">
        <h1 className="text-4xl font-semibold tracking-[-0.04em] text-[#0A0A0A] dark:text-[#FAFAFA] sm:text-5xl">
          Keep it short.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#666666] dark:text-[#A8A8A8] sm:text-[17px]">
          Hiring for a content, strategy, or growth role — or just curious about
          what I&apos;m working on? Drop a quick note or watch my 60-second
          intro below. No formal templates needed.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {email ? (
            <a
              href={`mailto:${email}`}
              className="text-lg font-medium tracking-[-0.02em] text-[#0A0A0A] underline decoration-[#E5E5E5] underline-offset-4 transition-colors hover:decoration-accent dark:text-[#FAFAFA] dark:decoration-[#262626] dark:hover:decoration-accent sm:text-2xl"
            >
              {email}
            </a>
          ) : (
            <span className="text-lg font-medium tracking-[-0.02em] text-[#666666] dark:text-[#A8A8A8] sm:text-2xl">
              Loading email…
            </span>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
              copied
                ? "border-accent bg-accent text-accent-fg"
                : "border-[#E5E5E5] bg-[#FFFFFF] text-[#0A0A0A] hover:border-accent-border dark:border-[#262626] dark:bg-[#121212] dark:text-[#FAFAFA] dark:hover:border-accent-border"
            }`}
          >
            {copied ? "Copied ✓" : "Copy"}
          </button>
        </div>
      </div>

      <div className="divide-y divide-[#E5E5E5] border-b border-[#E5E5E5] dark:divide-[#262626] dark:border-[#262626]">
        {VERIFIED_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-6 py-6 transition-colors hover:border-[#0A0A0A] dark:hover:border-[#FAFAFA]"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-8">
              <span className="w-48 shrink-0 text-base font-medium tracking-[-0.01em] text-[#0A0A0A] dark:text-[#FAFAFA]">
                {item.label}
              </span>
              <span className="text-sm text-[#666666] transition-colors group-hover:text-[#0A0A0A] dark:text-[#A8A8A8] dark:group-hover:text-[#FAFAFA]">
                {item.detail}
              </span>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#666666] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent dark:text-[#A8A8A8]" />
          </a>
        ))}
      </div>
    </div>
  );
}
