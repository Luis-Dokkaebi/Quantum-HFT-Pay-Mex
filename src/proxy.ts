import { NextResponse, type NextRequest } from "next/server";
import { vaultDecision } from "@/lib/auth";

// Protects the private data-room vault (incl. the private 2027 proposal).
export function proxy(request: NextRequest) {
  const d = vaultDecision(request.headers.get("authorization"), process.env.DATA_ROOM_USER, process.env.DATA_ROOM_PASSWORD);
  if (d === "allow") {
    const res = NextResponse.next();
    res.headers.set("Cache-Control", "private, no-store");
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }
  if (d === "locked") {
    return new NextResponse("Data room vault locked: no credentials configured. / Bóveda cerrada: sin credenciales configuradas.", { status: 503, headers: { "Cache-Control": "no-store" } });
  }
  return new NextResponse("Authentication required / Autenticación requerida", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="data-room", charset="UTF-8"', "Cache-Control": "no-store" },
  });
}

export const config = { matcher: ["/data-room/vault", "/data-room/vault/:path*"] };
