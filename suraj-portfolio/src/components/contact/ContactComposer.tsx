"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Check, Clipboard, Copy, Send } from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";

export default function ContactComposer() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("Creative Strategy / Growth Role");
  const [message, setMessage] = useState("");

  const copyEmail = async () => {
    await navigator.clipboard.writeText(SITE_CONFIG.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const copyBrief = async () => {
    const text = `To: ${SITE_CONFIG.email}\nSubject: ${topic} — ${name || "[Your Name]"}\n\nHi ${SITE_CONFIG.brandName},\n\n${message || "[Your Message]"}\n\nBest,\n${name || "[Your Name]"}`;
    await navigator.clipboard.writeText(text);
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio] ${topic} — ${name}`);
    const body = encodeURIComponent(
      `Hi ${SITE_CONFIG.brandName},\n\n${message}\n\nBest,\n${name}`
    );
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
      <div className="lg:col-span-5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
          Contact
        </span>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] leading-[1.06] mt-3">
          Let&apos;s talk proof &amp; growth.
        </h1>
        <p className="text-sm text-neutral-600 mt-4 leading-relaxed">
          Whether you&apos;re hiring for a creative strategy/growth role or want to sharpen your brand&apos;s content engine, reach out directly.
        </p>

        <div className="mt-8 border border-black rounded-xl p-5 bg-white">
          <div className="text-[11px] font-semibold uppercase tracking-widest text-neutral-500">
            Direct Email
          </div>
          <div className="text-base font-semibold text-black mt-1 break-all">
            {SITE_CONFIG.email}
          </div>
          <div className="flex items-center gap-2.5 mt-4">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 bg-black text-white px-4 py-2 rounded-lg text-xs font-medium hover:bg-neutral-800 transition-colors"
            >
              {copiedEmail ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedEmail ? "Copied" : "Copy Email"}</span>
            </button>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-1.5 border border-neutral-300 text-black px-4 py-2 rounded-lg text-xs font-medium hover:border-black transition-colors"
            >
              <span>Open Mail</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-6 space-y-2.5">
          {SOCIAL_LINKS.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-xl border border-neutral-200 hover:border-black transition-colors bg-white group"
            >
              <div>
                <div className="text-sm font-semibold text-black">
                  {s.label}{" "}
                  <span className="font-normal text-neutral-500 ml-1">
                    {s.handle}
                  </span>
                </div>
                <div className="text-xs text-neutral-500 mt-0.5">{s.note}</div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-black transition-colors" />
            </a>
          ))}
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="border border-neutral-200 rounded-2xl p-6 sm:p-8 bg-neutral-50/50">
          <h2 className="text-lg font-semibold text-black">
            Quick Message Composer
          </h2>
          <p className="text-xs text-neutral-500 mt-1">
            Fill in a few lines—this opens your email app pre-filled or copies the brief to your clipboard.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="senderName"
                className="block text-xs font-medium text-black mb-1.5"
              >
                Your Name / Brand
              </label>
              <input
                id="senderName"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex from Acme D2C"
                className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm text-black focus:outline-none focus:border-black"
              />
            </div>

            <div>
              <label
                htmlFor="inquiryTopic"
                className="block text-xs font-medium text-black mb-1.5"
              >
                What are we discussing?
              </label>
              <select
                id="inquiryTopic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm text-black focus:outline-none focus:border-black"
              >
                <option value="Creative Strategy / Growth Role">
                  Creative Strategy / Growth Role
                </option>
                <option value="Brand Content & Reels Retainer (Upplast)">
                  Brand Content &amp; Reels Retainer (Upplast)
                </option>
                <option value="Founder Personal Brand Strategy">
                  Founder Personal Brand Strategy
                </option>
                <option value="Collaboration / General Chat">
                  Collaboration / General Chat
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="senderMessage"
                className="block text-xs font-medium text-black mb-1.5"
              >
                Message
              </label>
              <textarea
                id="senderMessage"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a quick note about your brand, role, or goal..."
                className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm text-black focus:outline-none focus:border-black resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-neutral-800 transition-colors"
              >
                <span>Draft in Email App</span>
                <Send className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={copyBrief}
                className="inline-flex items-center gap-2 bg-white text-black border border-black px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-neutral-100 transition-colors"
              >
                {copiedBrief ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Clipboard className="w-3.5 h-3.5" />
                )}
                <span>{copiedBrief ? "Brief Copied" : "Copy Brief"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
