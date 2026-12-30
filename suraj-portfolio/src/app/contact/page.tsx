import type { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";
import ContactComposer from "@/components/contact/ContactComposer";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach out to Suraj for content strategy, short-form scripting, or growth roles.",
};

export default function ContactPage() {
  return (
    <PageTransition className="bg-[#FFFFFF] px-6 pt-36 pb-20 transition-colors duration-200 dark:bg-black sm:pt-44">
      <ContactComposer />
    </PageTransition>
  );
}
