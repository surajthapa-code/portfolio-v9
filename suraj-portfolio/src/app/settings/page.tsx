import type { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";
import AppearanceSettings from "@/components/settings/AppearanceSettings";
import FeedbackDialog from "@/components/settings/FeedbackDialog";

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage display preferences for Suraj's portfolio.",
};

export default function SettingsPage() {
  return (
    <PageTransition className="mx-auto max-w-4xl bg-[#FFFFFF] px-6 pt-24 pb-20 transition-colors duration-200 dark:bg-black sm:pt-32">
      <div className="border-b border-[#E5E5E5] pb-10 dark:border-[#262626]">
        <h1 className="text-4xl font-semibold tracking-[-0.04em] text-[#0A0A0A] dark:text-[#FAFAFA] sm:text-5xl">
          Settings
        </h1>
      </div>

      <AppearanceSettings />
      <FeedbackDialog />
    </PageTransition>
  );
}
