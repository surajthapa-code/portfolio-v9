export type Web3FormType = "feedback" | "message";

export interface SendWeb3FormInput {
  type: Web3FormType;
  name?: string;
  replyTo?: string;
  category?: string;
  message: string;
  honeypot?: string;
}

export interface SendWeb3FormResult {
  ok: boolean;
  error?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendWeb3Form(
  input: SendWeb3FormInput
): Promise<SendWeb3FormResult> {
  const honeypot = (input.honeypot ?? "").trim();
  if (honeypot.length > 0) {
    return { ok: true };
  }

  const message = input.message.trim();
  if (!message) {
    return { ok: false, error: "Please enter a message before sending." };
  }

  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return {
      ok: false,
      error: "Email service is not configured. Missing access key.",
    };
  }

  const name = (input.name ?? "").trim();
  const replyTo = (input.replyTo ?? "").trim();
  const category = (input.category ?? "").trim();
  const isEmail = replyTo.length > 0 && EMAIL_REGEX.test(replyTo);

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
      isEmail ? `Reply-To (Email): ${replyTo}` : `Reply-To (Handle/URL): ${replyTo}`
    );
  }

  lines.push("", message);

  const payload: Record<string, string> = {
    access_key: accessKey,
    subject,
    from_name: name || "Portfolio Visitor",
    message: lines.join("\n"),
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
