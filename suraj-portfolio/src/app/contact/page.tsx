import type { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";
import ContactComposer from "@/components/contact/ContactComposer";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a quick note to Suraj for sharp short-form strategy, scripting, or a fresh angle.",
};

export default function ContactPage() {
  return (
    <PageTransition className="bg-[#FFFFFF] px-6 pt-36 pb-20 sm:pt-44">
      <ContactComposer />
    </PageTransition>
  );
}
