// =================================================================
// MOVIES PAGE — catalog sa TMDB filterima
// =================================================================
//
// Razlika od pre:
//   - Učitava popularne filmove + listu žanrova kao polazno stanje
//   - Klijent komponenta zove TMDB pri svakoj promeni filtera (a ne lokalno filtrira)

import { getPopularMovies, getGenres } from "@/lib/tmdb";
import MoviesCatalogClient from "@/components/MoviesCatalogClient";
import { SectionTitle } from "@/components/SectionTitle";

export default async function MoviesPage() {
  // Inicijalni filmovi i genre lista za dropdown
  const [initialMovies, genres] = await Promise.all([
    getPopularMovies(),
    getGenres(),
  ]);

  return (
    <section className="pad-section">
      <div className="container">
        <div className="stack">

          <SectionTitle
            eyebrow="Catalog"
            title="Browse Movies"
            description="Filter thousands of films by genre, decade, rating, duration, actor, or director. Powered by TMDB."
          />

          <MoviesCatalogClient
            initialMovies={initialMovies}
            genres={genres}
          />

        </div>
      </div>
    </section>
  );
}
