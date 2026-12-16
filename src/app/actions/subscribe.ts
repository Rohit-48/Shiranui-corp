"use server";

import { headers } from "next/headers";

export type SubscribeState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Light per-instance throttle: 5 attempts per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const attempts = new Map<string, number[]>();

function throttled(ip: string) {
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  attempts.set(ip, recent);
  if (attempts.size > 5000) attempts.clear(); // keep memory bounded
  return recent.length > MAX_ATTEMPTS;
}

/**
 * Adds an email to the Shiranui Buttondown list.
 * Buttondown sends its own confirmation email (double opt-in), so the
 * address only joins the list once the subscriber clicks the link.
 */
export async function subscribe(
  _prev: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  // Honeypot: real people never see or fill this field.
  if (String(formData.get("company") ?? "").trim() !== "") {
    return { status: "success", message: "Check your inbox to confirm." };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { status: "error", message: "That email doesn’t look right — try again?" };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "";

  if (throttled(ip || "unknown")) {
    return { status: "error", message: "Too many tries. Please wait a few minutes." };
  }

  const apiKey = process.env.BUTTONDOWN_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`[subscribe] BUTTONDOWN_API_KEY not set — pretending to add ${email}.`);
      return { status: "success", message: "Dev mode: no API key set, nothing was sent." };
    }
    console.error("[subscribe] BUTTONDOWN_API_KEY is not set.");
    return { status: "error", message: "Sign-ups are paused right now. Please try again soon." };
  }

  try {
    const res = await fetch("https://api.buttondown.com/v1/subscribers", {
      method: "POST",
      headers: {
        Authorization: `Token ${apiKey}`,
        "Content-Type": "application/json",
        // Re-subscribing an existing address is fine, not an error.
        "X-Buttondown-Collision-Behavior": "add",
      },
      body: JSON.stringify({
        email_address: email,
        ...(ip ? { ip_address: ip } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (res.ok) {
      return {
        status: "success",
        message: "Almost there — check your inbox to confirm.",
      };
    }

    const body = await res.text().catch(() => "");
    console.error(`[subscribe] Buttondown ${res.status}: ${body.slice(0, 500)}`);

    if (res.status === 429) {
      return { status: "error", message: "We’re getting a lot of sign-ups. Try again in a little while." };
    }
    if (res.status === 400 && body.includes("subscriber_suppressed")) {
      return { status: "error", message: "This address can’t be added. Write to us if that’s a mistake." };
    }
    if (res.status === 400) {
      return { status: "error", message: "We couldn’t add that address. Please check it and try again." };
    }
    return { status: "error", message: "Something went wrong on our side. Please try again." };
  } catch (err) {
    console.error("[subscribe] request failed", err);
    return { status: "error", message: "Couldn’t reach our mailing list. Please try again." };
  }
}
