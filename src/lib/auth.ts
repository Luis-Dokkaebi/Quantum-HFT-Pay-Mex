/** Constant-time string comparison (avoids early-exit timing leaks). */
export function safeEqual(a: string, b: string): boolean {
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

export type VaultDecision = "locked" | "challenge" | "allow";

/**
 * Data-room vault gate. Without configured credentials the vault stays LOCKED
 * (fail closed). Credentials come only from environment variables.
 */
export function vaultDecision(authHeader: string | null, user?: string, pass?: string): VaultDecision {
  if (!user || !pass) return "locked";
  if (!authHeader?.startsWith("Basic ")) return "challenge";
  let decoded = "";
  try { decoded = atob(authHeader.slice(6)); } catch { return "challenge"; }
  const idx = decoded.indexOf(":");
  if (idx < 0) return "challenge";
  const ok = safeEqual(decoded.slice(0, idx), user) && safeEqual(decoded.slice(idx + 1), pass);
  return ok ? "allow" : "challenge";
}
