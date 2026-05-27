// =================================================================
// SUPABASE — BROWSER KLIJENT
// =================================================================
//
// Ovaj klijent se koristi u kodu koji radi U BROWSER-u
// (Client Components — fajlovi koji na vrhu imaju "use client").
//
// Mi ga trenutno ne koristimo mnogo (skoro sve nam je na serveru),
// ali fajl mora da postoji jer ga Supabase setup podrazumeva.
//
// "createBrowserClient" pravi Supabase konekciju koja čita login
// sesiju iz browser kolačića (cookies).

import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    // Ove dve vrednosti čitaju se iz .env.local fajla.
    // NEXT_PUBLIC_ prefiks znači da su dostupne i u browser-u (nisu tajne).
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );
}
