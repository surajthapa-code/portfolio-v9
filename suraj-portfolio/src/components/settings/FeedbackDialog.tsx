"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { Check, X } from "lucide-react";
import { useTheme } from "@/components/layout/ThemeProvider";
import { FIELD_LIMITS, sendWeb3Form } from "@/lib/sendWeb3Form";

const HCAPTCHA_SITEKEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";
const CATEGORIES = ["Idea", "Design", "Bug", "Other"] as const;
type Category = (typeof CATEGORIES)[number];
type SubmitState = "idle" | "sending" | "sent" | "error";

export default function FeedbackDialog() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<Category | null>(null);
  const [message, setMessage] = useState("");
  const [replyTo, setReplyTo] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [status, setStatus] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const formRef = useRef<HTMLFormElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const captchaRef = useRef<HCaptcha | null>(null);
  const openedAtRef = useRef<number>(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const resetCaptcha = useCallback(() => {
    setCaptchaToken("");
    captchaRef.current?.resetCaptcha();
  }, []);

  const resetForm = useCallback(() => {
    setCategory(null);
    setMessage("");
    setReplyTo("");
    setHoneypot("");
    setStatus("idle");
    setErrorMessage("");
    resetCaptcha();
  }, [resetCaptcha]);

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;

    openedAtRef.current = Date.now();
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("lenis:stop"));

    const focusTimer = window.setTimeout(() => {
      emailRef.current?.focus();
    }, 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      window.dispatchEvent(new CustomEvent("lenis:start"));
    };
  }, [open, handleClose]);

  useEffect(() => {
    if (!open && status === "sent") {
      const resetTimer = window.setTimeout(() => {
        resetForm();
      }, 220);
      return () => window.clearTimeout(resetTimer);
    }
  }, [open, status, resetForm]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedMessage = message.trim();
    if (!trimmedMessage || status === "sending") return;

    if (!honeypot.trim() && !captchaToken) {
      setStatus("error");
      setErrorMessage("Please complete the verification check first.");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    const result = await sendWeb3Form({
      type: "feedback",
      category: category ?? "General",
      message: trimmedMessage,
      replyTo: replyTo.trim() || undefined,
      honeypot,
      captchaToken,
      openedAt: openedAtRef.current,
    });

    resetCaptcha();

    if (!result.ok) {
      setStatus("error");
      setErrorMessage(
        result.error || "Could not send feedback right now. Please try again."
      );
      return;
    }

    setStatus("sent");
  }

  return (
    <>
      <div className="border-b border-[#E5E5E5] dark:border-[#262626]">
        <div className="flex flex-col items-start justify-between gap-4 py-7 sm:flex-row sm:items-center sm:gap-6">
          <div className="min-w-0">
            <h2 className="text-base font-medium tracking-[-0.01em] text-[#0A0A0A] dark:text-[#FAFAFA]">
              Send Feedback
            </h2>
            <p className="mt-1 text-sm text-[#666666] dark:text-[#A8A8A8]">
              Spot a bug or have a thought about the site? Send it directly to my
              inbox.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (status === "sent") resetForm();
              setOpen(true);
            }}
            className="shrink-0 rounded-full border border-accent bg-accent px-4 py-2 text-xs font-medium tracking-[0.02em] text-accent-fg transition-colors duration-200 hover:border-accent-hover hover:bg-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black"
          >
            Give feedback
          </button>
        </div>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <div
                data-lenis-prevent
                className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                role="dialog"
                aria-modal="true"
                aria-labelledby="feedback-dialog-title"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  onClick={handleClose}
                  className="fixed inset-0 bg-[#000000]/55 backdrop-blur-sm dark:bg-[#000000]/80"
                />

                <motion.div
                  data-lenis-prevent
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 max-h-[85vh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 shadow-2xl dark:border-[#262626] dark:bg-[#121212]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3
                        id="feedback-dialog-title"
                        className="text-lg font-semibold tracking-[-0.02em] text-[#0A0A0A] dark:text-[#FAFAFA]"
                      >
                        Send Feedback
                      </h3>
                      <p className="mt-1 text-sm text-[#666666] dark:text-[#A8A8A8]">
                        Quick notes go straight to my inbox.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleClose}
                      aria-label="Close feedback dialog"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-transparent text-[#666666] transition-colors hover:border-[#E5E5E5] hover:text-[#0A0A0A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] dark:text-[#A8A8A8] dark:hover:border-[#262626] dark:hover:text-[#FAFAFA] dark:focus-visible:ring-[#FAFAFA]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {status === "sent" ? (
                    <div className="mt-6 flex flex-col items-center rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-5 py-8 text-center dark:border-[#262626] dark:bg-[#000000]">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-fg">
                        <Check className="h-5 w-5" />
                      </div>
                      <p className="mt-4 text-sm font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">
                        Sent! Thanks for the feedback.
                      </p>
                      <div className="mt-6 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={resetForm}
                          className="rounded-full border border-[#E5E5E5] bg-transparent px-4 py-2 text-xs font-medium text-[#0A0A0A] transition-colors hover:bg-[#F5F5F5] dark:border-[#262626] dark:text-[#FAFAFA] dark:hover:bg-[#1A1A1A]"
                        >
                          Send another
                        </button>
                        <button
                          type="button"
                          onClick={handleClose}
                          className="rounded-full border border-accent bg-accent px-4 py-2 text-xs font-medium text-accent-fg transition-colors hover:border-accent-hover hover:bg-accent-hover"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form
                      ref={formRef}
                      onSubmit={handleSubmit}
                      className="mt-5 space-y-4"
                    >
                      <div>
                        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#666666] dark:text-[#A8A8A8]">
                          Category (optional)
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {CATEGORIES.map((item) => {
                            const active = category === item;
                            return (
                              <button
                                key={item}
                                type="button"
                                onClick={() =>
                                  setCategory(active ? null : item)
                                }
                                aria-pressed={active}
                                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                                  active
                                    ? "border-accent bg-accent text-accent-fg"
                                    : "border-[#E5E5E5] bg-transparent text-[#404040] hover:border-accent-border hover:text-accent dark:border-[#262626] dark:text-[#A8A8A8] dark:hover:border-accent-border dark:hover:text-accent"
                                }`}
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="feedback-email"
                          className="mb-1.5 block text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA]"
                        >
                          Your email{" "}
                          <span className="font-normal text-[#666666] dark:text-[#A8A8A8]">
                            (optional)
                          </span>
                        </label>
                        <input
                          ref={emailRef}
                          id="feedback-email"
                          type="email"
                          maxLength={FIELD_LIMITS.replyTo}
                          value={replyTo}
                          onChange={(e) => setReplyTo(e.target.value)}
                          onKeyDown={(e) => {
                            if (
                              e.key === "Enter" &&
                              !e.nativeEvent.isComposing
                            ) {
                              e.preventDefault();
                              textareaRef.current?.focus();
                            }
                          }}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#8A8A8A] transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent-bright/40 dark:border-[#262626] dark:bg-[#000000] dark:text-[#FAFAFA] dark:placeholder:text-[#666666] dark:focus:border-accent"
                        />
                      </div>

                      <div>
                        <div className="mb-1.5 flex items-baseline justify-between gap-2">
                          <label
                            htmlFor="feedback-message"
                            className="block text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA]"
                          >
                            Feedback
                          </label>
                          <span className="text-[11px] text-[#8A8A8A] dark:text-[#666666]">
                            Press Enter to send
                          </span>
                        </div>
                        <textarea
                          ref={textareaRef}
                          id="feedback-message"
                          required
                          rows={4}
                          maxLength={FIELD_LIMITS.message}
                          value={message}
                          onChange={(e) => {
                            setMessage(e.target.value);
                            if (status === "error") {
                              setStatus("idle");
                              setErrorMessage("");
                            }
                          }}
                          onKeyDown={(e) => {
                            if (
                              e.key === "Enter" &&
                              !e.shiftKey &&
                              !e.nativeEvent.isComposing
                            ) {
                              e.preventDefault();
                              if (message.trim() && status !== "sending") {
                                formRef.current?.requestSubmit();
                              }
                            }
                          }}
                          placeholder="What's on your mind?"
                          className="w-full resize-none rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#8A8A8A] transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent-bright/40 dark:border-[#262626] dark:bg-[#000000] dark:text-[#FAFAFA] dark:placeholder:text-[#666666] dark:focus:border-accent"
                        />
                      </div>

                      {/* Hidden botcheck honeypot field for spam protection */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                      >
                        <label htmlFor="feedback-botcheck">Leave blank</label>
                        <input
                          id="feedback-botcheck"
                          name="botcheck"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={honeypot}
                          onChange={(e) => setHoneypot(e.target.value)}
                        />
                      </div>

                      {/* Web3Forms hCaptcha */}
                      <div className="flex justify-start overflow-x-auto pt-0.5">
                        <HCaptcha
                          ref={captchaRef}
                          sitekey={HCAPTCHA_SITEKEY}
                          reCaptchaCompat={false}
                          theme={theme}
                          onVerify={(token) => {
                            setCaptchaToken(token);
                            if (status === "error") {
                              setStatus("idle");
                              setErrorMessage("");
                            }
                          }}
                          onExpire={() => setCaptchaToken("")}
                          onError={() => {
                            setCaptchaToken("");
                            setStatus("error");
                            setErrorMessage(
                              "Verification check failed to load. Please try again."
                            );
                          }}
                        />
                      </div>

                      {status === "error" && errorMessage && (
                        <p
                          role="alert"
                          className="text-xs font-medium text-[#0A0A0A] underline underline-offset-4 dark:text-[#FAFAFA]"
                        >
                          {errorMessage}
                        </p>
                      )}

                      <div className="flex items-center justify-end gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={handleClose}
                          className="rounded-full border border-[#E5E5E5] bg-transparent px-4 py-2 text-xs font-medium text-[#0A0A0A] transition-colors hover:bg-[#F5F5F5] dark:border-[#262626] dark:text-[#FAFAFA] dark:hover:bg-[#1A1A1A]"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={status === "sending" || !message.trim()}
                          className="rounded-full border border-accent bg-accent px-4 py-2 text-xs font-medium text-accent-fg transition-colors hover:border-accent-hover hover:bg-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-offset-[#121212]"
                        >
                          {status === "sending"
                            ? "Sending..."
                            : "Send Feedback"}
                        </button>
                      </div>
                    </form>
                  )}
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
