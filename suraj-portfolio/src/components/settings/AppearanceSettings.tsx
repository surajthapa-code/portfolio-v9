"use client";

import { useTheme } from "@/components/layout/ThemeProvider";

export default function AppearanceSettings() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5] dark:divide-[#262626] dark:border-[#262626]">
      <div className="flex items-center justify-between gap-6 py-7">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#666666] dark:text-[#A8A8A8]">
            Appearance
          </p>
          <h2 className="mt-1.5 text-base font-medium tracking-[-0.01em] text-[#0A0A0A] dark:text-[#FAFAFA]">
            Dark Mode
          </h2>
          <p className="mt-1 text-sm text-[#666666] dark:text-[#A8A8A8]">
            Switch between pure white and Instagram-style true black.
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={isDark}
          aria-label="Toggle Dark Mode"
          onClick={toggleTheme}
          className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 dark:focus-visible:ring-[#FAFAFA] dark:focus-visible:ring-offset-black ${
            isDark
              ? "border-[#FAFAFA] bg-[#FAFAFA]"
              : "border-[#0A0A0A] bg-[#0A0A0A]"
          }`}
        >
          <span
            aria-hidden="true"
            className={`inline-block h-5 w-5 rounded-full transition-transform duration-200 ease-out ${
              isDark
                ? "translate-x-[22px] bg-[#000000]"
                : "translate-x-[3px] bg-[#FFFFFF]"
            }`}
          />
        </button>
      </div>
    </div>
  );
}
