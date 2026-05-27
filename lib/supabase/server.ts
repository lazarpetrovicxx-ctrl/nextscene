// =================================================================
// SUPABASE — SERVER KLIJENT
// =================================================================
//
// Ovaj klijent se koristi u kodu koji radi NA SERVERU:
//   - Server Components (skoro sve stranice u app/ folderu)
//   - Server Actions (lib/actions/...)
//   - Route Handlers (app/api/...)
//
// Razlika u odnosu na browser klijent: server nema pristup browser
// kolačićima direktno, pa mu ih moramo "dodati" preko Next.js-ovog
// cookies() helpera. Tako Supabase zna KOJI je korisnik ulogovan.
//
// VAŽNO: ova funkcija je "async" — kad je pozivaš MORAŠ staviti await:
//   const supabase = await createClient();

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  // Uzmi sve kolačiće iz trenutnog zahteva (request-a).
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        // Supabase čita sesiju iz ovih kolačića.
        getAll() {
          return cookieStore.getAll();
        },
        // Supabase upisuje osveženu sesiju nazad u kolačiće.
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // setAll je pozvan iz Server Component-a (oni ne smeju da
            // pišu kolačiće). To je OK — proxy.ts osvežava sesiju
            // umesto njih, pa ovo bezbedno ignorišemo.
          }
        },
      },
    }
  );
}
