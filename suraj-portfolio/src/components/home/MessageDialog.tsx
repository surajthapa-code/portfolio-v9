"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { Check, X } from "lucide-react";
import BotFace from "@/components/BotFace";
import { useTheme } from "@/components/layout/ThemeProvider";
import { FIELD_LIMITS, sendWeb3Form } from "@/lib/sendWeb3Form";

const HCAPTCHA_SITEKEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";

export interface MessageDialogProps {
  open: boolean;
  onClose: () => void;
}

type SubmitState = "idle" | "sending" | "sent" | "error";

export default function MessageDialog({ open, onClose }: MessageDialogProps) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");
  const [replyTo, setReplyTo] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [status, setStatus] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const formRef = useRef<HTMLFormElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const replyToRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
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
    setName("");
    setReplyTo("");
    setMessage("");
    setHoneypot("");
    setStatus("idle");
    setErrorMessage("");
    resetCaptcha();
  }, [resetCaptcha]);

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    openedAtRef.current = Date.now();
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("lenis:stop"));

    const focusTimer = window.setTimeout(() => {
      nameRef.current?.focus();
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

    const trimmedReplyTo = replyTo.trim();
    const trimmedMessage = message.trim();
    if (!trimmedReplyTo || !trimmedMessage || status === "sending") return;

    if (!honeypot.trim() && !captchaToken) {
      setStatus("error");
      setErrorMessage("Please complete the verification check first.");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    const result = await sendWeb3Form({
      type: "message",
      name: name.trim() || undefined,
      replyTo: trimmedReplyTo,
      message: trimmedMessage,
      honeypot,
      captchaToken,
      openedAt: openedAtRef.current,
    });

    resetCaptcha();

    if (!result.ok) {
      setStatus("error");
      setErrorMessage(
        result.error ||
          "Could not send your message right now. Please try again."
      );
      return;
    }

    setStatus("sent");
  }

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="message-dialog-title"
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
            className="relative z-10 max-h-[85vh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] shadow-2xl dark:border-[#262626] dark:bg-[#121212]"
          >
            {/* DM Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#E5E5E5] px-5 py-4 dark:border-[#262626]">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#0A0A0A] bg-[#FFFFFF] dark:border-[#FAFAFA] dark:bg-[#121212]">
                  <BotFace className="origin-center scale-[0.9]" />
                </div>
                <div className="min-w-0">
                  <h2
                    id="message-dialog-title"
                    className="text-sm font-semibold tracking-[-0.01em] text-[#0A0A0A] dark:text-[#FAFAFA]"
                  >
                    Suraj
                  </h2>
                  <p className="text-xs text-[#666666] dark:text-[#A8A8A8]">
                    Replies via email
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close message dialog"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-transparent text-[#666666] transition-colors hover:border-[#E5E5E5] hover:text-[#0A0A0A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] dark:text-[#A8A8A8] dark:hover:border-[#262626] dark:hover:text-[#FAFAFA] dark:focus-visible:ring-[#FAFAFA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5">
              {status === "sent" ? (
                <div className="flex flex-col items-center rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] px-5 py-8 text-center dark:border-[#262626] dark:bg-[#000000]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-fg">
                    <Check className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">
                    Message sent — I&apos;ll reply on email.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 rounded-full border border-accent bg-accent px-5 py-2 text-xs font-medium text-accent-fg transition-colors hover:border-accent-hover hover:bg-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="dm-name"
                      className="mb-1.5 block text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA]"
                    >
                      Name{" "}
                      <span className="font-normal text-[#666666] dark:text-[#A8A8A8]">
                        (optional)
                      </span>
                    </label>
                    <input
                      ref={nameRef}
                      id="dm-name"
                      type="text"
                      maxLength={FIELD_LIMITS.name}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                          e.preventDefault();
                          replyToRef.current?.focus();
                        }
                      }}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#8A8A8A] transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent-bright/40 dark:border-[#262626] dark:bg-[#000000] dark:text-[#FAFAFA] dark:placeholder:text-[#666666] dark:focus:border-accent"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="dm-reply-to"
                      className="mb-1.5 block text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA]"
                    >
                      Your email or LinkedIn
                    </label>
                    <input
                      ref={replyToRef}
                      id="dm-reply-to"
                      type="text"
                      required
                      maxLength={FIELD_LIMITS.replyTo}
                      value={replyTo}
                      onChange={(e) => {
                        setReplyTo(e.target.value);
                        if (status === "error") {
                          setStatus("idle");
                          setErrorMessage("");
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                          e.preventDefault();
                          messageRef.current?.focus();
                        }
                      }}
                      placeholder="you@example.com or linkedin.com/in/..."
                      className="w-full rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#8A8A8A] transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent-bright/40 dark:border-[#262626] dark:bg-[#000000] dark:text-[#FAFAFA] dark:placeholder:text-[#666666] dark:focus:border-accent"
                    />
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-baseline justify-between gap-2">
                      <label
                        htmlFor="dm-message"
                        className="block text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA]"
                      >
                        Message
                      </label>
                      <span className="text-[11px] text-[#8A8A8A] dark:text-[#666666]">
                        Press Enter to send
                      </span>
                    </div>
                    <textarea
                      ref={messageRef}
                      id="dm-message"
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
                          if (
                            replyTo.trim() &&
                            message.trim() &&
                            status !== "sending"
                          ) {
                            formRef.current?.requestSubmit();
                          }
                        }
                      }}
                      placeholder="Hey Suraj, saw your portfolio..."
                      className="w-full resize-none rounded-xl border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#8A8A8A] transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent-bright/40 dark:border-[#262626] dark:bg-[#000000] dark:text-[#FAFAFA] dark:placeholder:text-[#666666] dark:focus:border-accent"
                    />
                  </div>

                  {/* Hidden botcheck honeypot field for spam protection */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                  >
                    <label htmlFor="dm-botcheck">Leave blank</label>
                    <input
                      id="dm-botcheck"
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

                  <div className="flex items-center justify-end gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="rounded-full border border-[#E5E5E5] bg-transparent px-4 py-2 text-xs font-medium text-[#0A0A0A] transition-colors hover:bg-[#F5F5F5] dark:border-[#262626] dark:text-[#FAFAFA] dark:hover:bg-[#1A1A1A]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={
                        status === "sending" ||
                        !replyTo.trim() ||
                        !message.trim()
                      }
                      className="rounded-full border border-accent bg-accent px-4 py-2 text-xs font-medium text-accent-fg transition-colors hover:border-accent-hover hover:bg-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-offset-[#121212]"
                    >
                      {status === "sending" ? "Sending..." : "Send Message"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
