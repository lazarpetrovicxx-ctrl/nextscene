// =================================================================
// SEARCH PAGE - /search?q=...
// =================================================================
//
// Pretražuje TMDB i prikazuje filmove.
// Header forma šalje query ovde.

import { searchMovies } from "@/lib/tmdb";
import { MovieCard } from "@/components/MovieCard";
import { SectionTitle } from "@/components/SectionTitle";
import { EmptyState } from "@/components/EmptyState";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const sp = await searchParams;
  const query = (sp.q ?? "").trim();

  const results = query ? await searchMovies(query) : [];

  return (
    <section className="pad-section">
      <div className="container">
        <div className="stack">

          <SectionTitle
            eyebrow="Search"
            title={query ? `Results for "${query}"` : "Search movies"}
            description={
              query
                ? results.length === 1
                  ? "Found 1 movie."
                  : `Found ${results.length} movies on TMDB.`
                : "Use the search bar in the header to find movies."
            }
          />

          {!query ? (
            <EmptyState
              title="Start searching"
              description="Use the search bar above to find movies by title."
            />
          ) : results.length === 0 ? (
            <EmptyState
              title="No movies found"
              description={`No films matching "${query}". Try a different search term.`}
            />
          ) : (
            <div className="grid-cards">
              {results.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
