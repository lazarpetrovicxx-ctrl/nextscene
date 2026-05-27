// =================================================================
// WATCHLIST BUTTON — dugme "Add to watchlist" na detalju filma
// =================================================================
//
// Komponenta prikazuje JEDNO od tri stanja:
//   1. Korisnik NIJE ulogovan  → link "Log in to save"
//   2. Film JE u watchlist-u   → dugme "In your watchlist" (uklanja)
//   3. Film NIJE u watchlist-u → dugme "Add to watchlist" (dodaje)
//
// Ovo je Server Component (nema "use client") — dugmad su obične
// HTML forme zakačene na Server Actions. Bez JavaScript-a u browseru.
//
// .bind(null, movie) "lepi" ceo film kao argument akcije.

import type { Movie } from "@/lib/tmdb";
import { addToWatchlist, removeFromWatchlist } from "@/lib/actions/watchlist";

export function WatchlistButton({
  movie,
  isInWatchlist,
  isLoggedIn,
}: {
  movie: Movie;
  isInWatchlist: boolean;
  isLoggedIn: boolean;
}) {
  // STANJE 1 — nije ulogovan
  if (!isLoggedIn) {
    return (
      <a href="/login" className="btn btn-secondary watchlist-btn">
        ♡ Log in to save
      </a>
    );
  }

  // STANJE 2 — film je već sačuvan → klik ga uklanja
  if (isInWatchlist) {
    const remove = removeFromWatchlist.bind(null, movie);
    return (
      <form action={remove}>
        <button type="submit" className="btn btn-secondary watchlist-btn">
          ✓ In your watchlist
        </button>
      </form>
    );
  }

  // STANJE 3 — film nije sačuvan → klik ga dodaje
  const add = addToWatchlist.bind(null, movie);
  return (
    <form action={add}>
      <button type="submit" className="btn btn-primary watchlist-btn">
        ♡ Add to watchlist
      </button>
    </form>
  );
}
