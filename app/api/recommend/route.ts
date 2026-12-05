import { NextResponse } from "next/server";
import { appIds } from "@/lib/catalog";
import {
  acceptModelOutput,
  parseRecommendRequest,
  recommendationPrompt,
  rulesRecommendation,
  type RecommendRequest,
  type RecommendResponse,
} from "@/lib/recommend";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 8;
const TIMEOUT_MS = 15_000;
const MAX_TOKENS = 800;

const hits = new Map<string, number[]>();

/**
 * Suggest catalog apps and a site spec.
 * The OpenAI key stays on the server. A missing key, a failed call, a timeout,
 * or a model result that fails validation returns the rule-based spec instead.
 * This module does not call OpenAI at import time.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const input = parseRecommendRequest(body);
  if (!input) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  if (!allow(clientIp(request))) {
    return json(rulesRecommendation(input.needs, input.equipment, input.lang, true), 429);
  }

  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    return json(rulesRecommendation(input.needs, input.equipment, input.lang, false));
  }

  try {
    const model = await complete(apiKey, input);
    if (!model || leaksSecret(model, apiKey)) {
      return json(rulesRecommendation(input.needs, input.equipment, input.lang, false));
    }
    const response: RecommendResponse = {
      source: "openai",
      rateLimited: false,
      items: model.items,
      spec: model.spec,
    };
    return json(response);
  } catch {
    return json(rulesRecommendation(input.needs, input.equipment, input.lang, false));
  }
}

function json(body: RecommendResponse, status = 200) {
  return NextResponse.json(body, { status });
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

async function complete(apiKey: string, input: RecommendRequest) {
  const { default: OpenAI } = await import("openai");
  const client = new OpenAI({ apiKey, timeout: TIMEOUT_MS, maxRetries: 0 });
  const prompt = recommendationPrompt(input);
  const completion = await client.chat.completions.create(
    {
      model: process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini",
      max_completion_tokens: MAX_TOKENS,
      messages: [
        { role: "system", content: prompt.system },
        { role: "user", content: prompt.user },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "medcode_recommendation",
          strict: true,
          schema: {
            type: "object",
            additionalProperties: false,
            properties: {
              items: {
                type: "array",
                items: {
                  type: "object",
                  additionalProperties: false,
                  properties: {
                    id: { type: "string", enum: [...appIds] },
                    reason: { type: "string" },
                  },
                  required: ["id", "reason"],
                },
              },
              spec: { type: "string" },
            },
            required: ["items", "spec"],
          },
        },
      },
    },
    {
      timeout: TIMEOUT_MS,
      maxRetries: 0,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    },
  );
  const content = completion.choices[0]?.message?.content;
  if (!content) return null;
  try {
    return acceptModelOutput(JSON.parse(content));
  } catch {
    return null;
  }
}

function leaksSecret(
  model: { items: { reason: string }[]; spec: string },
  apiKey: string,
): boolean {
  if (model.spec.includes(apiKey)) return true;
  return model.items.some((item) => item.reason.includes(apiKey));
}
