import { describe, it, expect } from "vitest";
import { SCHEMAS, containsSensitive, makeLimiter, isFormKind } from "@/lib/forms";

const meeting = { name: "Ana", company: "Demo SA", role: "CFO", email: "ana@demo.mx", interest: "FX Shield", challenge: "Exposición USD", consent: true };

describe("form schemas", () => {
  it("accepts a valid meeting request", () => expect(SCHEMAS.meeting.safeParse(meeting).success).toBe(true));
  it("requires consent", () => expect(SCHEMAS.meeting.safeParse({ ...meeting, consent: false }).success).toBe(false));
  it("rejects unknown fields (strict)", () => expect(SCHEMAS.meeting.safeParse({ ...meeting, clabe: "x" }).success).toBe(false));
  it("rejects invalid email", () => expect(SCHEMAS.meeting.safeParse({ ...meeting, email: "nope" }).success).toBe(false));
  it("knows form kinds", () => { expect(isFormKind("pilot")).toBe(true); expect(isFormKind("bank")).toBe(false); });
});

describe("sensitive data guard", () => {
  it("flags card-like numbers", () => expect(containsSensitive({ a: "4111 1111 1111 1111" })).toBe(true));
  it("flags passwords and tokens", () => expect(containsSensitive({ a: "mi contraseña es x" })).toBe(true));
  it("allows normal text", () => expect(containsSensitive({ a: "Importamos 5,000 piezas al mes" })).toBe(false));
});

describe("rate limiter", () => {
  it("blocks after max hits in window and resets after window", () => {
    const lim = makeLimiter(2, 1000);
    expect(lim("k", 0)).toBe(true); expect(lim("k", 10)).toBe(true); expect(lim("k", 20)).toBe(false);
    expect(lim("k", 1000)).toBe(true);
  });
});
