import { NextResponse } from "next/server";
import { transcribeWithSoniox } from "@/lib/soniox";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 8;
const MAX_BYTES = 8 * 1024 * 1024;
const hits = new Map<string, number[]>();

/**
 * Transcribe a short microphone recording.
 * SONIOX_API_KEY stays on the server. A missing key returns 503 and does not invent text.
 */
export async function POST(request: Request) {
  if (!allow(clientIp(request))) {
    return NextResponse.json({ error: "rate" }, { status: 429 });
  }

  const apiKey = process.env.SONIOX_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json({ error: "unconfigured" }, { status: 503 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const audio = form.get("audio");
  const lang = form.get("lang") === "ja" ? "ja" : "en";
  if (!(audio instanceof File) || !isAudio(audio) || audio.size < 200 || audio.size > MAX_BYTES) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  try {
    const text = await transcribeWithSoniox(audio, lang, apiKey);
    return NextResponse.json({ text });
  } catch {
    return NextResponse.json({ error: "failed" }, { status: 502 });
  }
}

function isAudio(file: File): boolean {
  const type = file.type.toLowerCase();
  return (
    type.startsWith("audio/") ||
    type === "video/webm" ||
    type === "application/octet-stream" ||
    type === ""
  );
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const first = forwarded
    ?.split(",")
    .map((hop) => hop.trim())
    .find(Boolean);
  if (first) return first.slice(0, 128);
  const attached = (request as Request & { ip?: string | null }).ip?.trim();
  if (attached) return attached.slice(0, 128);
  return "unknown";
}

function allow(ip: string): boolean {
  const now = Date.now();
  if (hits.size > 1000) {
    for (const [key, stamps] of hits) {
      const recent = stamps.filter((stamp) => now - stamp < WINDOW_MS);
      if (recent.length === 0) hits.delete(key);
      else hits.set(key, recent);
    }
  }
  const recent = (hits.get(ip) ?? []).filter((stamp) => now - stamp < WINDOW_MS);
  if (recent.length >= LIMIT) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  return true;
}
