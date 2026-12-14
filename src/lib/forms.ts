import { z } from "zod";

/**
 * Public form schemas. Never request banking data, passwords, credentials,
 * secrets or sensitive personal data (Master Prompt V2, §21).
 */
const text = (max: number) => z.string().trim().min(1).max(max);
const email = z.string().trim().max(200).email();
const consent = z.literal(true);

export const SCHEMAS = {
  meeting: z.object({
    name: text(120), company: text(160), role: text(120), email, interest: text(120), challenge: text(2000), consent,
  }).strict(),
  dataroom: z.object({
    name: text(120), organization: text(160), email, role: text(120), reason: text(2000), accept: consent,
  }).strict(),
  pilot: z.object({
    problem: text(2000), systems: text(1000), data: text(1000), outcome: text(1000), owner: text(160), horizon: text(120), email, consent,
  }).strict(),
} as const;

export type FormKind = keyof typeof SCHEMAS;
export const isFormKind = (k: string): k is FormKind => k in SCHEMAS;

/** Rejects free text that looks like a secret or card/account number. */
const SENSITIVE = [/\b(?:\d[ -]?){13,19}\b/, /\bCLABE\b/i, /\b\d{18}\b/, /password|contrase(ñ|n)a|api[_-]?key|token|secret/i];
export function containsSensitive(values: Record<string, unknown>): boolean {
  return Object.values(values).some((v) => typeof v === "string" && SENSITIVE.some((re) => re.test(v)));
}

/** Fixed-window in-memory limiter (per server instance; replace with shared store in production). */
export function makeLimiter(max: number, windowMs: number) {
  const hits = new Map<string, { n: number; t: number }>();
  return (key: string, now = Date.now()): boolean => {
    const h = hits.get(key);
    if (!h || now - h.t >= windowMs) { hits.set(key, { n: 1, t: now }); return true; }
    if (h.n >= max) return false;
    hits.set(key, { n: h.n + 1, t: h.t });
    return true;
  };
}
