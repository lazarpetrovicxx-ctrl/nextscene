// =================================================================
// HEADER — zna ko je ulogovan + pozdravlja korisnika imenom
// =================================================================
//
// ULOGOVAN:    Home · Movies · Actors · Directors · Hi, [ime] · My Watchlist · Logout
// NIJE:        Home · Movies · Actors · Directors · Login · Register
//
// "Hi, [ime]" je link ka /profile strani. Ime se čita iz naloga
// (user_metadata) — tamo ga je upisala registracija.

import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/lib/actions/auth";

export async function Header() {
  // Proveri ulogovanog korisnika.
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Ime za pozdrav (ako stari nalog nema ime — pokaži "there").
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

        <nav className="site-nav">
          <Link href="/" className="site-nav-link">Home</Link>
          <Link href="/movies" className="site-nav-link">Movies</Link>
          <Link href="/actors" className="site-nav-link">Actors</Link>
          <Link href="/directors" className="site-nav-link">Directors</Link>

          {user ? (
            // --- ULOGOVAN: pozdrav + watchlist + logout ---
            <>
              <Link href="/profile" className="site-nav-link">
                Hi, {firstName || "there"}
              </Link>
              <Link href="/watchlist" className="site-nav-link">
                My Watchlist
              </Link>
              <form action={logout}>
                <button type="submit" className="site-nav-button">
                  Logout
                </button>
              </form>
            </>
          ) : (
            // --- NIJE ULOGOVAN: login + register ---
            <>
              <Link href="/login" className="site-nav-link">
                Login
              </Link>
              <Link href="/register" className="site-nav-link site-nav-link--cta">
                Register
              </Link>
            </>
          )}
        </nav>

      </div>
    </header>
  );
}
