// =================================================================
// MOVIES CATALOG CLIENT - sa Load More paginacijom
// =================================================================
//
// Novo: "Load more" dugme učitava sledećih 20 filmova i lepi ih na postojeću listu.
// Kad se filteri promene, lista se resetuje na stranu 1.

"use client";

import { useState, useEffect, useRef } from "react";
import type { Movie, Genre, Decade } from "@/lib/tmdb";
import { MovieCard } from "./MovieCard";
import { EmptyState } from "./EmptyState";

type DurationCategory = "all" | "short" | "medium" | "long";

interface PersonOption {
  id: string;
  name: string;
  slug: string;
  kind: "actor" | "director";
}

export default function MoviesCatalogClient({
  initialMovies,
  genres,
}: {
  initialMovies: Movie[];
  genres: { id: number; name: Genre }[];
}) {
  const [movies, setMovies] = useState<Movie[]>(initialMovies);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // FILTER STATE
  const [query, setQuery] = useState<string>("");
  const [genreId, setGenreId] = useState<string>("all");
  const [decade, setDecade] = useState<string>("all");
  const [minRating, setMinRating] = useState<string>("all");
  const [duration, setDuration] = useState<DurationCategory>("all");
  const [actorId, setActorId] = useState<string>("");
  const [actorName, setActorName] = useState<string>("");
  const [directorId, setDirectorId] = useState<string>("");
  const [directorName, setDirectorName] = useState<string>("");

  const [actorSearch, setActorSearch] = useState<string>("");
  const [actorOptions, setActorOptions] = useState<PersonOption[]>([]);
  const [directorSearch, setDirectorSearch] = useState<string>("");
  const [directorOptions, setDirectorOptions] = useState<PersonOption[]>([]);

  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  // Helper - sastavi query parametre
  const buildParams = (pageNum: number) => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (genreId !== "all") params.set("genreId", genreId);
    if (decade !== "all") params.set("decade", decade);
    if (minRating !== "all") params.set("minRating", minRating);
    if (duration !== "all") params.set("duration", duration);
    if (actorId) params.set("withCast", actorId);
    if (directorId) params.set("withCrew", directorId);
    params.set("page", String(pageNum));
    return params;
  };

  // EFFECT: Glavna pretraga - kad se filter promeni, resetuj na page 1
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      setPage(1);
      try {
        const res = await fetch(`/api/movies?${buildParams(1).toString()}`);
        const data = await res.json();
        const newMovies = data.movies || [];
        setMovies(newMovies);
        // Ako je vraćeno manje od 20, nema više
        setHasMore(newMovies.length >= 20);
      } catch (e) {
        console.error("Search error:", e);
        setMovies([]);
        setHasMore(false);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, genreId, decade, minRating, duration, actorId, directorId]);

  // LOAD MORE - učitava sledeću stranu i append-uje
  const loadMore = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    const nextPage = page + 1;
    try {
      const res = await fetch(`/api/movies?${buildParams(nextPage).toString()}`);
      const data = await res.json();
      const newMovies = data.movies || [];
      // Dodaj nove filmove na postojeće
      setMovies((prev) => [...prev, ...newMovies]);
      setPage(nextPage);
      setHasMore(newMovies.length >= 20);
    } catch (e) {
      console.error("Load more error:", e);
    } finally {
      setLoadingMore(false);
    }
  };

  // Autocomplete za glumce
  useEffect(() => {
    if (!actorSearch.trim() || actorSearch === actorName) {
      setActorOptions([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/people?q=${encodeURIComponent(actorSearch)}&kind=actor`);
        const data = await res.json();
        setActorOptions(data.results || []);
      } catch (e) { console.error(e); }
    }, 300);
    return () => clearTimeout(timer);
  }, [actorSearch, actorName]);

  // Autocomplete za reditelje
  useEffect(() => {
    if (!directorSearch.trim() || directorSearch === directorName) {
      setDirectorOptions([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/people?q=${encodeURIComponent(directorSearch)}&kind=director`);
        const data = await res.json();
        setDirectorOptions(data.results || []);
      } catch (e) { console.error(e); }
    }, 300);
    return () => clearTimeout(timer);
  }, [directorSearch, directorName]);

  const resetFilters = () => {
    setQuery(""); setGenreId("all"); setDecade("all"); setMinRating("all");
    setDuration("all"); setActorId(""); setActorName(""); setActorSearch("");
    setDirectorId(""); setDirectorName(""); setDirectorSearch("");
  };

  const isFiltering =
    query !== "" || genreId !== "all" || decade !== "all" ||
    minRating !== "all" || duration !== "all" || actorId !== "" || directorId !== "";

  const selectActor = (o: PersonOption) => {
    setActorId(o.id); setActorName(o.name); setActorSearch(o.name); setActorOptions([]);
  };
  const selectDirector = (o: PersonOption) => {
    setDirectorId(o.id); setDirectorName(o.name); setDirectorSearch(o.name); setDirectorOptions([]);
  };
  const clearActor = () => {
    setActorId(""); setActorName(""); setActorSearch(""); setActorOptions([]);
  };
  const clearDirector = () => {
    setDirectorId(""); setDirectorName(""); setDirectorSearch(""); setDirectorOptions([]);
  };

  return (
    <div className="stack-md">

      <div className="panel">
        <div className="grid-filters">

          <div className="field field--wide">
            <label htmlFor="movie-search" className="field-label">Search by title</label>
            <input
              id="movie-search"
              type="text"
              className="input"
              placeholder="The Godfather, Inception..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="filter-genre" className="field-label">Genre</label>
            <select id="filter-genre" className="select" value={genreId} onChange={(e) => setGenreId(e.target.value)}>
              <option value="all">All genres</option>
              {genres.map((g) => (<option key={g.id} value={g.id}>{g.name}</option>))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="filter-decade" className="field-label">Decade</label>
            <select id="filter-decade" className="select" value={decade} onChange={(e) => setDecade(e.target.value)}>
              <option value="all">All decades</option>
              <option value="2020s">2020s</option>
              <option value="2010s">2010s</option>
              <option value="2000s">2000s</option>
              <option value="1990s">1990s</option>
              <option value="1980s">1980s</option>
              <option value="1970s">1970s</option>
              <option value="Older">Older</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="filter-rating" className="field-label">Min rating</label>
            <select id="filter-rating" className="select" value={minRating} onChange={(e) => setMinRating(e.target.value)}>
              <option value="all">Any rating</option>
              <option value="8">8.0+</option>
              <option value="7">7.0+</option>
              <option value="6">6.0+</option>
              <option value="5">5.0+</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="filter-duration" className="field-label">Duration</label>
            <select id="filter-duration" className="select" value={duration} onChange={(e) => setDuration(e.target.value as DurationCategory)}>
              <option value="all">Any length</option>
              <option value="short">Short (under 90 min)</option>
              <option value="medium">Medium (90-150 min)</option>
              <option value="long">Long (over 150 min)</option>
            </select>
          </div>

          <div className="field" style={{ position: "relative" }}>
            <label htmlFor="filter-actor" className="field-label">Actor</label>
            <input
              id="filter-actor" type="text" className="input"
              placeholder="Type actor name..."
              value={actorSearch}
              onChange={(e) => {
                setActorSearch(e.target.value);
                if (e.target.value !== actorName) { setActorId(""); setActorName(""); }
              }}
            />
            {actorOptions.length > 0 ? (
              <ul className="autocomplete">
                {actorOptions.slice(0, 6).map((o) => (
                  <li key={o.id}>
                    <button type="button" onClick={() => selectActor(o)}>{o.name}</button>
                  </li>
                ))}
              </ul>
            ) : null}
            {actorId ? (<button type="button" className="field-clear" onClick={clearActor}>Clear</button>) : null}
          </div>

          <div className="field" style={{ position: "relative" }}>
            <label htmlFor="filter-director" className="field-label">Director</label>
            <input
              id="filter-director" type="text" className="input"
              placeholder="Type director name..."
              value={directorSearch}
              onChange={(e) => {
                setDirectorSearch(e.target.value);
                if (e.target.value !== directorName) { setDirectorId(""); setDirectorName(""); }
              }}
            />
            {directorOptions.length > 0 ? (
              <ul className="autocomplete">
                {directorOptions.slice(0, 6).map((o) => (
                  <li key={o.id}>
                    <button type="button" onClick={() => selectDirector(o)}>{o.name}</button>
                  </li>
                ))}
              </ul>
            ) : null}
            {directorId ? (<button type="button" className="field-clear" onClick={clearDirector}>Clear</button>) : null}
          </div>

        </div>

        <div className="filter-bar">
          <span className="filter-bar-count">
            {loading ? "Loading..." : `${movies.length} ${movies.length === 1 ? "movie" : "movies"} shown`}
          </span>
          {isFiltering ? (
            <button type="button" className="btn-link" onClick={resetFilters}>Reset filters</button>
          ) : null}
        </div>
      </div>

      {loading && movies.length === 0 ? (
        <EmptyState title="Loading..." description="Fetching movies from TMDB." />
      ) : movies.length === 0 ? (
        <EmptyState title="No movies found" description="Try different filters or search terms." />
      ) : (
        <>
          <div className="grid-cards">
            {movies.map((movie) => (
              <MovieCard key={`${movie.id}-${movie.slug}`} movie={movie} />
            ))}
          </div>

          {/* LOAD MORE DUGME */}
          {hasMore ? (
            <div className="load-more-wrap">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={loadMore}
                disabled={loadingMore}
              >
                {loadingMore ? "Loading..." : "Load more movies"}
              </button>
            </div>
          ) : (
            <div className="load-more-wrap">
              <p className="end-of-list">You've reached the end of the results.</p>
            </div>
          )}
        </>
      )}

    </div>
  );
}
