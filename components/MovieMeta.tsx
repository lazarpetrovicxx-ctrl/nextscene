// =================================================================
// MOVIE META — mali red sa žanrom, godinom i trajanjem filma
// =================================================================
//
// Koristi se na:
//   - MovieCard (ispod naslova filma na kartici)
//   - Movie detail page (u headeru filma)
//
// Format prikaza:
//   Sci-Fi · 2010 · 148 min
//
// Tačka u sredini (·) je vizuelni separator — vrlo čest u modernim UI-jima.
//
// Primer korišćenja:
//   <MovieMeta genre="Sci-Fi" year={2010} duration={148} />

// ISPRAVKA: tip "Genre" se uvozi iz "@/lib/tmdb".
// (Ranije je pisalo "@/lib/data" — taj fajl je u v2 migraciji
//  preimenovan u data-old.tsx, pa modul više ne postoji.)
import type { Genre } from "@/lib/tmdb";

// Helper funkcija — formatira trajanje u minutima.
// 148 → "148 min"
// 209 → "3h 29min"  (filmovi preko 2h prikazuju se kao "Xh Ymin")
function formatDuration(minutes: number): string {
  if (minutes < 120) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours}h ${remainingMinutes}min`;
}

export function MovieMeta({
  genre,
  year,
  duration,
}: {
  genre: Genre;
  year: number;
  duration: number;
}) {
  return (
    <div className="movie-meta">
      <span className="movie-meta-item">{genre}</span>
      <span className="movie-meta-dot">·</span>
      <span className="movie-meta-item">{year}</span>
      <span className="movie-meta-dot">·</span>
      <span className="movie-meta-item">{formatDuration(duration)}</span>
    </div>
  );
}
