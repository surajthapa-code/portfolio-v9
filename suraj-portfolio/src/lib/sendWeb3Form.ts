export type Web3FormType = "feedback" | "message";

export interface SendWeb3FormInput {
  type: Web3FormType;
  name?: string;
  replyTo?: string;
  category?: string;
  message: string;
  honeypot?: string;
  captchaToken: string;
  openedAt?: number;
}

export interface SendWeb3FormResult {
  ok: boolean;
  error?: string;
}

export const FIELD_LIMITS = {
  name: 80,
  replyTo: 120,
  message: 1500,
} as const;

const MIN_SUBMIT_DELAY_MS = 2500;
const COOLDOWN_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_LOCAL_SENDS = 2;
const COOLDOWN_STORAGE_KEY = "portfolio_form_sends_v1";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function stripUnsafeText(value: string, preserveNewlines = false): string {
  const withoutTags = value.replace(/<[^>]*>/g, "");
  const withoutControl = preserveNewlines
    ? withoutTags.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    : withoutTags.replace(/[\x00-\x1F\x7F]/g, " ");
  return withoutControl.trim();
}

function formatCountdown(ms: number): string {
  const totalSeconds = Math.max(1, Math.ceil(ms / 1000));
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  if (mins > 0 && secs > 0) return `${mins}m ${secs}s`;
  if (mins > 0) return `${mins}m`;
  return `${secs}s`;
}

function readRecentLocalSends(now: number): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(COOLDOWN_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const cutoff = now - COOLDOWN_WINDOW_MS;
    return parsed.filter(
      (entry): entry is number => typeof entry === "number" && entry > cutoff
    );
  } catch {
    return [];
  }
}

export function getClientCooldownRemainingMs(): number {
  const now = Date.now();
  const recent = readRecentLocalSends(now);
  if (recent.length < MAX_LOCAL_SENDS) return 0;
  const oldest = Math.min(...recent);
  return Math.max(0, oldest + COOLDOWN_WINDOW_MS - now);
}

function recordLocalSend(now: number): void {
  if (typeof window === "undefined") return;
  try {
    const recent = readRecentLocalSends(now);
    recent.push(now);
    window.localStorage.setItem(COOLDOWN_STORAGE_KEY, JSON.stringify(recent));
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

export async function sendWeb3Form(
  input: SendWeb3FormInput
): Promise<SendWeb3FormResult> {
  // Hidden botcheck honeypot: silently succeed without hitting any endpoint
  const honeypot = (input.honeypot ?? "").trim();
  if (honeypot.length > 0) {
    return { ok: true };
  }

  // Minimum human timing check
  const now = Date.now();
  if (
    typeof input.openedAt === "number" &&
    now - input.openedAt < MIN_SUBMIT_DELAY_MS
  ) {
    return {
      ok: false,
      error: "Please take a second to review your message before sending.",
    };
  }

  // Client-side cooldown guard
  const remainingMs = getClientCooldownRemainingMs();
  if (remainingMs > 0) {
    return {
      ok: false,
      error: `Limit reached (2 sends per 10 min). Try again in ${formatCountdown(
        remainingMs
      )}.`,
    };
  }

  // Sanitize & enforce length caps
  const message = stripUnsafeText(input.message, true).slice(
    0,
    FIELD_LIMITS.message
  );
  if (!message) {
    return { ok: false, error: "Please enter a message before sending." };
  }

  const name = stripUnsafeText(input.name ?? "").slice(0, FIELD_LIMITS.name);
  const replyTo = stripUnsafeText(input.replyTo ?? "").slice(
    0,
    FIELD_LIMITS.replyTo
  );
  const category = stripUnsafeText(input.category ?? "").slice(0, 40);
  const isEmail = replyTo.length > 0 && EMAIL_REGEX.test(replyTo);

  const captchaToken = input.captchaToken.trim();
  if (!captchaToken) {
    return {
      ok: false,
      error: "Please complete the verification check before sending.",
    };
  }

  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return {
      ok: false,
      error: "Email service is not configured. Missing access key.",
    };
  }

  // Server-side origin, IP & location rate-limit gate
  try {
    const gateResponse = await fetch("/api/form-gate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ type: input.type }),
    });

    if (!gateResponse.ok) {
      const gateData = (await gateResponse.json().catch(() => null)) as
        | { error?: string }
        | null;
      return {
        ok: false,
        error:
          gateData?.error ||
          "Too many attempts right now. Please wait a moment and try again.",
      };
    }
  } catch {
    return {
      ok: false,
      error: "Could not verify request. Please check your connection and try again.",
    };
  }

  const subject =
    input.type === "feedback"
      ? `[Portfolio Feedback] ${category || "General"}`
      : `[Portfolio Message] from ${name || "Visitor"}`;

  const lines: string[] = [];
  if (input.type === "feedback") {
    lines.push("Type: Feedback");
    lines.push(`Category: ${category || "General"}`);
  } else {
    lines.push("Type: Message");
    lines.push(`From: ${name || "Visitor"}`);
  }

  if (replyTo) {
    lines.push(
      isEmail
        ? `Reply-To (Email): ${replyTo}`
        : `Reply-To (Handle/URL): ${replyTo}`
    );
  }

  lines.push("", message);

  const payload: Record<string, string> = {
    access_key: accessKey,
    subject,
    from_name: name || "Portfolio Visitor",
    message: lines.join("\n"),
    "h-captcha-response": captchaToken,
  };

  if (isEmail) {
    payload.replyto = replyTo;
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = (await response.json().catch(() => null)) as
      | { success?: boolean; message?: string }
      | null;

    if (!response.ok || data?.success !== true) {
      return {
        ok: false,
        error:
          data?.message ||
          "Could not send your message right now. Please try again.",
      };
    }

    recordLocalSend(Date.now());
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error && error.message
          ? error.message
          : "Network error. Please check your connection and try again.",
    };
  }
}
