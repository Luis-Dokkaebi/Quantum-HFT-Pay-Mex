import { NextResponse, type NextRequest } from "next/server";
import { SCHEMAS, isFormKind, containsSensitive, makeLimiter } from "@/lib/forms";

const limiter = makeLimiter(5, 60_000);
const MAX_BODY = 16_000;

type Envelope = { success: boolean; data: unknown; error: string | null };
const reply = (status: number, body: Envelope) => NextResponse.json(body, { status });

export async function POST(req: NextRequest, ctx: { params: Promise<{ kind: string }> }) {
  const { kind } = await ctx.params;
  if (!isFormKind(kind)) return reply(404, { success: false, data: null, error: "unknown_form" });

  // CSRF mitigation: only same-origin browser submissions.
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host) return reply(403, { success: false, data: null, error: "forbidden_origin" });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!limiter(`${kind}:${ip}`)) return reply(429, { success: false, data: null, error: "rate_limited" });

  const raw = await req.text();
  if (raw.length > MAX_BODY) return reply(413, { success: false, data: null, error: "payload_too_large" });
  let body: Record<string, unknown>;
  try { body = JSON.parse(raw) as Record<string, unknown>; } catch { return reply(400, { success: false, data: null, error: "invalid_json" }); }

  // Honeypot: bots fill the hidden "website" field. Pretend success, do nothing.
  if (typeof body.website === "string" && body.website.length > 0) return reply(200, { success: true, data: { mode: "staging" }, error: null });
  delete body.website;

  const parsed = SCHEMAS[kind].safeParse(body);
  if (!parsed.success) return reply(422, { success: false, data: { fields: parsed.error.issues.map((i) => i.path.join(".")) }, error: "validation_failed" });
  if (containsSensitive(parsed.data)) return reply(422, { success: false, data: null, error: "sensitive_data_not_allowed" });

  const hook = process.env.FORMS_WEBHOOK_URL;
  if (!hook) {
    // Staging: validated but intentionally not stored or forwarded.
    return reply(200, { success: true, data: { mode: "staging", stored: false }, error: null });
  }
  try {
    const r = await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind, submittedAt: new Date().toISOString(), data: parsed.data }) });
    if (!r.ok) throw new Error(`webhook_${r.status}`);
    return reply(200, { success: true, data: { mode: "forwarded", stored: true }, error: null });
  } catch (e) {
    console.error("forms webhook failed", { kind, reason: e instanceof Error ? e.message : "unknown" }); // no personal data logged
    return reply(502, { success: false, data: null, error: "delivery_failed" });
  }
}
