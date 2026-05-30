// =================================================================
// HEADER — zna ko je ulogovan + pozdravlja korisnika imenom
// =================================================================
//
// Ovo je i dalje SERVER komponenta (async, cita korisnika iz baze).
// Interaktivni deo (hamburger meni) je izdvojen u Client komponentu
// HeaderNav, jer Server komponenta ne sme da koristi useState/onClick.
// Header njoj prosledjuje samo: da li je korisnik ulogovan i ime.

import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { HeaderNav } from "@/components/HeaderNav";

export async function Header() {
  // Proveri ulogovanog korisnika.
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Ime za pozdrav (ako stari nalog nema ime — HeaderNav pokaze "there").
  const firstName = (user?.user_metadata?.first_name as string) ?? "";

  return (
    <header className="site-header">
      <div className="container site-header-inner">

        <Link href="/" className="site-logo">
          <span className="site-logo-mark">N</span>
          <span className="site-logo-text">NextScene</span>
        </Link>

        <form action="/search" method="get" className="header-search">
          <svg className="header-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="search"
            name="q"
            id="header-search-q"
            placeholder="Search movies, actors, directors..."
            className="header-search-input"
            autoComplete="off"
          />
        </form>

        {/* Hamburger + navigacija (Client komponenta).
            Prosledjujemo joj samo ono sto joj treba da iscrta meni. */}
        <HeaderNav isLoggedIn={!!user} firstName={firstName} />

      </div>
    </header>
  );
}
