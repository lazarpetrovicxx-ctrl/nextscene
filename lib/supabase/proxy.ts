// =================================================================
// SUPABASE — OSVEŽAVANJE SESIJE (logika za proxy.ts)
// =================================================================
//
// Login token (sesija) ima rok trajanja. Da se korisnik ne bi
// nasumično izlogovao, sesija mora da se osvežava na svakom zahtevu.
//
// Server Components NE SMEJU da pišu kolačiće — zato Next.js ima
// "proxy" (u starijim verzijama se zvao "middleware"): kod koji se
// izvrši PRE svake stranice. Ovde, u proxy-ju, osvežavamo sesiju.
//
// Ovaj fajl sadrži SAMO logiku. Pravi proxy fajl je proxy.ts u
// root-u projekta i on samo poziva ovu funkciju.
//
// NAPOMENA: ovde NE preusmeravamo korisnika nigde. NextScene je
// uglavnom javni sajt (filmove/glumce/reditelje svako sme da gleda).
// Zaštitu /watchlist stranice radimo u samoj toj stranici.

import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  // Početni odgovor — proslediće zahtev dalje ka stranici.
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          // Upisi osvežene kolačiće i u zahtev i u odgovor.
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // VAŽNO: ne stavljaj nikakav kod između createServerClient gore
  // i getClaims() ovde. Ako ukloniš getClaims(), korisnici mogu
  // da se nasumično izloguju. Ova linija osvežava token.
  await supabase.auth.getClaims();

  return supabaseResponse;
}
