import type { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";
import ContactComposer from "@/components/contact/ContactComposer";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach out to Suraj for creative strategy, growth roles, or Upplast studio collaborations.",
};

export default function ContactPage() {
  return (
    <PageTransition className="pt-36 pb-16 max-w-5xl mx-auto px-6">
      <ContactComposer />
    </PageTransition>
  );
}
