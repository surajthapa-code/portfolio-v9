import { NextResponse } from "next/server";

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_PER_IP = 3;
const MAX_PER_LOCATION = 8;
const MAX_TRACKED_KEYS = 2000;

const ipBuckets = new Map<string, number[]>();
const locationBuckets = new Map<string, number[]>();

function pruneAndCount(
  map: Map<string, number[]>,
  key: string,
  now: number
): { count: number; retryAfterSec: number } {
  const cutoff = now - WINDOW_MS;
  const recent = (map.get(key) ?? []).filter((ts) => ts > cutoff);

  if (recent.length > 0) {
    map.set(key, recent);
  } else {
    map.delete(key);
  }

  if (map.size > MAX_TRACKED_KEYS) {
    for (const [entryKey, timestamps] of map.entries()) {
      const valid = timestamps.filter((ts) => ts > cutoff);
      if (valid.length === 0) {
        map.delete(entryKey);
      } else {
        map.set(entryKey, valid);
      }
      if (map.size <= MAX_TRACKED_KEYS / 2) break;
    }
  }

  const oldest = recent[0];
  const retryAfterSec = oldest
    ? Math.max(1, Math.ceil((oldest + WINDOW_MS - now) / 1000))
    : 0;

  return { count: recent.length, retryAfterSec };
}

function recordHit(map: Map<string, number[]>, key: string, now: number) {
  const cutoff = now - WINDOW_MS;
  const recent = (map.get(key) ?? []).filter((ts) => ts > cutoff);
  recent.push(now);
  map.set(key, recent);
}

function formatWait(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins > 0 && secs > 0) return `${mins}m ${secs}s`;
  if (mins > 0) return `${mins}m`;
  return `${secs}s`;
}

function getExpectedHost(request: Request): string {
  const forwardedHost = request.headers.get("x-forwarded-host");
  if (forwardedHost) {
    return forwardedHost.split(",")[0].trim().toLowerCase();
  }
  return (request.headers.get("host") ?? "").trim().toLowerCase();
}

function isAllowedOrigin(request: Request): boolean {
  const expectedHost = getExpectedHost(request);
  if (!expectedHost) return false;

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      return new URL(origin).host.toLowerCase() === expectedHost;
    } catch {
      return false;
    }
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      return new URL(referer).host.toLowerCase() === expectedHost;
    } catch {
      return false;
    }
  }

  return false;
}

const IP_REGEX = /^[0-9a-fA-F:.]{3,45}$/;

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const first = forwardedFor.split(",")[0].trim();
    if (first && IP_REGEX.test(first)) return first;
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp && IP_REGEX.test(realIp)) return realIp;

  return "unknown";
}

function getLocationKey(request: Request): string | null {
  const country = request.headers.get("x-vercel-ip-country")?.trim().toUpperCase();
  const cityRaw = request.headers.get("x-vercel-ip-city")?.trim();

  if (!country && !cityRaw) return null;

  let city = "unknown-city";
  if (cityRaw) {
    try {
      city = decodeURIComponent(cityRaw).toLowerCase();
    } catch {
      city = cityRaw.toLowerCase();
    }
  }

  return `${country || "XX"}:${city}`;
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { ok: false, error: "Request origin is not allowed." },
      { status: 403 }
    );
  }

  const body = (await request.json().catch(() => null)) as
    | { type?: unknown }
    | null;
  if (
    !body ||
    (body.type !== "feedback" && body.type !== "message")
  ) {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const now = Date.now();
  const ip = getClientIp(request);

  const ipStatus = pruneAndCount(ipBuckets, ip, now);
  if (ipStatus.count >= MAX_PER_IP) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many requests from your connection. Try again in ${formatWait(
          ipStatus.retryAfterSec
        )}.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(ipStatus.retryAfterSec) },
      }
    );
  }

  const locationKey = getLocationKey(request);
  if (locationKey) {
    const locStatus = pruneAndCount(locationBuckets, locationKey, now);
    if (locStatus.count >= MAX_PER_LOCATION) {
      return NextResponse.json(
        {
          ok: false,
          error: `High activity from your area. Please try again in ${formatWait(
            locStatus.retryAfterSec
          )}.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(locStatus.retryAfterSec) },
        }
      );
    }
  }

  recordHit(ipBuckets, ip, now);
  if (locationKey) {
    recordHit(locationBuckets, locationKey, now);
  }

  return NextResponse.json({ ok: true });
}
