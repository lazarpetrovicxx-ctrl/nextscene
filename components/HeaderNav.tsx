"use client";

// =================================================================
// HEADER NAV — interaktivni deo headera (hamburger + meni)
// =================================================================
//
// ZASTO JE OVO ZASEBNA KOMPONENTA (i zasto "use client" gore):
// Header.tsx je SERVER komponenta — ona cita iz baze ko je ulogovan.
// Ali hamburger mora da PAMTI da li je meni otvoren (useState) i da
// reaguje na klik (onClick) — a to mogu samo CLIENT komponente.
// Zato smo interaktivni deo izdvojili ovde. Header nam prosledjuje
// samo dve sitnice (isLoggedIn, firstName) kao "props".

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/lib/actions/auth";

// Tipovi podataka koje komponenta prima od Header-a.
type HeaderNavProps = {
  isLoggedIn: boolean;
  firstName: string;
};

export function HeaderNav({ isLoggedIn, firstName }: HeaderNavProps) {
  // Da li je mobilni meni otvoren? Pocinje zatvoren (false).
  const [open, setOpen] = useState(false);

  // Kratka pomocna funkcija za zatvaranje (koristimo je na linkovima).
  const close = () => setOpen(false);

  // usePathname() vraca trenutnu putanju, npr. "/movies".
  // Kad se ona promeni (korisnik je presao na drugu stranu), automatski
  // zatvaramo meni. Ovo hvata i odjavu (logout te vrati na "/").
  const pathname = usePathname();
  useEffect(() => {
    close();
  }, [pathname]);

  return (
    <>
      {/* HAMBURGER DUGME.
          CSS ga prikazuje SAMO na telefonu (<=760px), na desktopu je
          sakriven. aria-* atributi pomazu citacima ekrana.
          Klik menja stanje: ako je bilo otvoreno -> zatvori, i obrnuto. */}
      <button
        type="button"
        className="nav-toggle"
        aria-label="Otvori/zatvori meni"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((v) => !v)}
      >
        {/* Kad je otvoreno crtamo "X", inace tri crtice (hamburger). */}
        {open ? (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        )}
      </button>

      {/* NAVIGACIJA — ista lista linkova za desktop i telefon.
          - Na desktopu CSS je prikazuje u redu (kao i do sada).
          - Na telefonu postaje padajuci panel; klasa "is-open" ga otvara.
          Na svaki link kacimo onClick={close} da se meni zatvori cim
          tapnes link (i u slucaju da kliknes link strane na kojoj si vec). */}
      <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"}>
        <Link href="/" className="site-nav-link" onClick={close}>Home</Link>
        <Link href="/movies" className="site-nav-link" onClick={close}>Movies</Link>
        <Link href="/actors" className="site-nav-link" onClick={close}>Actors</Link>
        <Link href="/directors" className="site-nav-link" onClick={close}>Directors</Link>

        {isLoggedIn ? (
          // --- ULOGOVAN: pozdrav + watchlist + logout ---
          <>
            <Link href="/profile" className="site-nav-link" onClick={close}>
              Hi, {firstName || "there"}
            </Link>
            <Link href="/watchlist" className="site-nav-link" onClick={close}>
              My Watchlist
            </Link>
            {/* logout je Server Action; sme da se koristi i ovde jer
                lib/actions/auth.ts ima "use server" na vrhu. */}
            <form action={logout}>
              <button type="submit" className="site-nav-button">Logout</button>
            </form>
          </>
        ) : (
          // --- NIJE ULOGOVAN: login + register ---
          <>
            <Link href="/login" className="site-nav-link" onClick={close}>Login</Link>
            <Link href="/register" className="site-nav-link site-nav-link--cta" onClick={close}>Register</Link>
          </>
        )}
      </nav>
    </>
  );
}
