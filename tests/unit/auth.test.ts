import { describe, it, expect } from "vitest";
import { safeEqual, vaultDecision } from "@/lib/auth";

const basic = (u: string, p: string) => "Basic " + btoa(`${u}:${p}`);

describe("vault gate", () => {
  it("fails closed when credentials are not configured", () => {
    expect(vaultDecision(basic("a", "b"), undefined, undefined)).toBe("locked");
    expect(vaultDecision(null, "a", "")).toBe("locked");
  });
  it("challenges missing or malformed auth", () => {
    expect(vaultDecision(null, "u", "p")).toBe("challenge");
    expect(vaultDecision("Bearer x", "u", "p")).toBe("challenge");
    expect(vaultDecision("Basic !!!", "u", "p")).toBe("challenge");
  });
  it("rejects wrong password and accepts correct one", () => {
    expect(vaultDecision(basic("u", "wrong"), "u", "p")).toBe("challenge");
    expect(vaultDecision(basic("u", "p:with:colons"), "u", "p:with:colons")).toBe("allow");
  });
  it("safeEqual compares exactly", () => {
    expect(safeEqual("abc", "abc")).toBe(true);
    expect(safeEqual("abc", "abd")).toBe(false);
    expect(safeEqual("abc", "abcd")).toBe(false);
  });
});
