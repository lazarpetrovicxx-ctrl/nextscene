// =================================================================
// PROXY — pokreće se PRE svake stranice (Next.js 16 konvencija)
// =================================================================
//
// Ovaj fajl MORA da bude u root-u projekta (pored next.config.ts),
// NE u app/ ili lib/ folderu.
//
// U starijim verzijama Next.js-a ovaj fajl se zvao "middleware.ts".
// Od Next.js 16 zove se "proxy.ts", a funkcija se zove "proxy".
//
// Sav posao radi updateSession iz lib/supabase/proxy.ts — ovde samo
// to pozivamo. Razdvojeno je da bi root fajl bio čist i kratak.

import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

// "matcher" govori na kojim putanjama proxy radi.
// Ovde isključujemo statičke fajlove i slike (njima sesija ne treba).
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
