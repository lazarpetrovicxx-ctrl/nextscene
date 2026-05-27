// =================================================================
// HOME PAGE - cinematic hero sa backdrop slikom
// =================================================================

import Link from "next/link";
import Image from "next/image";
import { getPopularMovies, getTopRatedMovies, tmdbImage } from "@/lib/tmdb";
import { MovieCard } from "@/components/MovieCard";
import { SectionTitle } from "@/components/SectionTitle";
import { RatingBadge } from "@/components/RatingBadge";

export default async function Home() {
  const [popularMovies, topRated] = await Promise.all([
    getPopularMovies(),
    getTopRatedMovies(8),
  ]);

  // Hero koristi prvi popularan film sa lepim backdrop-om
  const heroMovie = popularMovies.find((m) => m.backdropPath) || popularMovies[0];
  const heroBackdrop = heroMovie ? tmdbImage(heroMovie.backdropPath, "original") : null;

  return (
    <>
      {/* ============== CINEMATIC HERO ============== */}
      <section className="hero-cinematic">
        {heroBackdrop ? (
          <div className="hero-cinematic-bg">
            <Image
              src={heroBackdrop}
              alt={heroMovie.title}
              fill
              priority
              className="hero-cinematic-img"
              sizes="100vw"
            />
            <div className="hero-cinematic-gradient" />
          </div>
        ) : null}

        <div className="container hero-cinematic-content">
          <span className="hero-pill">Powered by TMDB</span>
          <h1 className="hero-cinematic-title">
            Every great film,<br />
            <span className="hero-accent">in one place.</span>
          </h1>
          <p className="hero-cinematic-lede">
            Browse thousands of movies with real ratings, search by actor or director,
            and discover what to watch next.
          </p>
          <div className="hero-cinematic-action">
            <Link href="/movies" className="btn btn-primary btn-lg">
              Browse all movies
            </Link>
            {heroMovie ? (
              <Link
                href={`/movies/${heroMovie.slug}`}
                className="hero-featured"
              >
                <div className="hero-featured-label">Now featuring</div>
                <div className="hero-featured-title">{heroMovie.title}</div>
                <div className="hero-featured-meta">
                  <RatingBadge rating={heroMovie.rating} />
                  <span>{heroMovie.year}</span>
                </div>
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      {/* ============== TOP RATED ============== */}
      <section className="pad-section">
        <div className="container">
          <div className="stack">
            <SectionTitle
              eyebrow="Critically acclaimed"
              title="Top rated films"
              description="The highest-rated films of all time, according to TMDB viewers."
            />
            <div className="grid-cards">
              {topRated.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============== POPULAR ============== */}
      <section className="pad-section pad-section-alt">
        <div className="container">
          <div className="stack">
            <SectionTitle
              eyebrow="Trending"
              title="Popular this week"
              description="What everyone is watching right now."
            />
            <div className="grid-cards">
              {popularMovies.slice(0, 8).map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
