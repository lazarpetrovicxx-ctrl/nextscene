// =================================================================
// MOVIE DETAIL PAGE - /movies/[slug]
// =================================================================
//
// Učitava detalje filma sa TMDB-a (uključujući cast i crew).
//
// Sadrži:
//   - WatchlistButton (dodavanje filma u watchlist)
//   - Reviews sekciju (recenzije korisnika — ocene + tekst)
//
// Reviews komponenta sama učitava svoje podatke, pa ovde samo
// dodajemo <Reviews movie={movie} /> — bez dodatne logike.

import { getMovieBySlug, tmdbImage, makeSlug, getIdFromSlug } from "@/lib/tmdb";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/Badge";
import { RatingBadge } from "@/components/RatingBadge";
import { PersonAvatar } from "@/components/PersonAvatar";
import { WatchlistButton } from "@/components/WatchlistButton";
import { Reviews } from "@/components/Reviews";
import { createClient } from "@/lib/supabase/server";

// Helper - dohvati cast detalje (samo ime, slug, profile slika) iz TMDB
async function getCastWithImages(actorSlugs: string[]): Promise<Array<{
  slug: string;
  name: string;
  profilePath: string | null;
}>> {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) return [];

  const results = await Promise.all(
    actorSlugs.map(async (slug) => {
      try {
        const id = getIdFromSlug(slug);
        const res = await fetch(
          `https://api.themoviedb.org/3/person/${id}?api_key=${apiKey}`,
          { next: { revalidate: 3600 } }
        );
        if (!res.ok) return null;
        const data = await res.json();
        return {
          slug: makeSlug(data.name, data.id),
          name: data.name,
          profilePath: data.profile_path,
        };
      } catch {
        return null;
      }
    })
  );

  return results.filter((r): r is NonNullable<typeof r> => r !== null);
}

// Helper - director details
async function getDirectorDetails(directorSlug: string): Promise<{
  slug: string;
  name: string;
  profilePath: string | null;
  bio: string;
} | null> {
  if (!directorSlug) return null;
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) return null;

  try {
    const id = getIdFromSlug(directorSlug);
    const res = await fetch(
      `https://api.themoviedb.org/3/person/${id}?api_key=${apiKey}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return {
      slug: makeSlug(data.name, data.id),
      name: data.name,
      profilePath: data.profile_path,
      bio: data.biography
        ? data.biography.substring(0, 200) + (data.biography.length > 200 ? "..." : "")
        : "Director with credits across multiple films.",
    };
  } catch {
    return null;
  }
}

export default async function MovieDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const movie = await getMovieBySlug(slug);
  if (!movie) notFound();

  // Paralelno učitaj cast i directora
  const [cast, director] = await Promise.all([
    getCastWithImages(movie.actorSlugs),
    getDirectorDetails(movie.directorSlug),
  ]);

  // --- WATCHLIST: ko je ulogovan i da li je film već sačuvan? ---
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let isInWatchlist = false;
  if (user) {
    const { data } = await supabase
      .from("watchlist")
      .select("id")
      .eq("user_id", user.id)
      .eq("movie_id", movie.id)
      .maybeSingle();
    isInWatchlist = !!data;
  }

  const posterUrl = tmdbImage(movie.posterPath, "w500");
  const backdropUrl = tmdbImage(movie.backdropPath, "original");

  return (
    <>
      {/* BACKDROP HERO */}
      {backdropUrl ? (
        <div className="detail-backdrop">
          <Image
            src={backdropUrl}
            alt={movie.title}
            fill
            priority
            className="detail-backdrop-img"
            sizes="100vw"
          />
          <div className="detail-backdrop-overlay" />
        </div>
      ) : null}

      <section className="pad-section">
        <div className="container">

          <nav className="back-nav">
            <Link href="/movies" className="back-link">← Back to all movies</Link>
          </nav>

          <div className="detail-layout">

            {/* GLAVNI CONTENT */}
            <div className="detail-main">

              <div className="detail-poster-row">
                {posterUrl ? (
                  <Image
                    src={posterUrl}
                    alt={movie.title}
                    width={300}
                    height={450}
                    className="detail-poster"
                  />
                ) : null}

                <div className="detail-info">
                  <div className="detail-badges">
                    <Badge variant="brand">{movie.genre}</Badge>
                    <Badge>{movie.decade}</Badge>
                    <RatingBadge rating={movie.rating} size="md" />
                  </div>
                  <h1 className="detail-title">{movie.title}</h1>
                  <p className="detail-lede">{movie.shortDescription}</p>

                  {/* dugme za watchlist */}
                  <div className="detail-actions">
                    <WatchlistButton
                      movie={movie}
                      isInWatchlist={isInWatchlist}
                      isLoggedIn={!!user}
                    />
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h2 className="detail-section-title">About this movie</h2>
                <p className="detail-section-text">{movie.description}</p>
              </div>

              {cast.length > 0 ? (
                <div className="detail-section">
                  <h2 className="detail-section-title">Cast</h2>
                  <div className="cast-list">
                    {cast.map((actor) => (
                      <Link
                        key={actor.slug}
                        href={`/actors/${actor.slug}`}
                        className="cast-item"
                      >
                        <PersonAvatar
                          name={actor.name}
                          imageUrl={tmdbImage(actor.profilePath, "w185")}
                          size="sm"
                        />
                        <div>
                          <div className="cast-name">{actor.name}</div>
                          <div className="cast-role">Actor</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* RECENZIJE — komponenta sama učitava svoje podatke */}
              <Reviews movie={movie} />

            </div>

            {/* SIDEBAR */}
            <aside className="detail-aside">

              <div className="sidebar-card">
                <p className="sidebar-label">At a glance</p>
                <dl className="meta-grid">
                  <div className="meta-item">
                    <dt>Year</dt>
                    <dd>{movie.year || "—"}</dd>
                  </div>
                  <div className="meta-item">
                    <dt>Genre</dt>
                    <dd>{movie.genre}</dd>
                  </div>
                  <div className="meta-item">
                    <dt>Duration</dt>
                    <dd>{movie.duration ? `${movie.duration} min` : "—"}</dd>
                  </div>
                  <div className="meta-item">
                    <dt>Rating</dt>
                    <dd>★ {movie.rating.toFixed(1)}</dd>
                  </div>
                </dl>
              </div>

              {director ? (
                <div className="sidebar-card">
                  <p className="sidebar-label">Director</p>
                  <Link href={`/directors/${director.slug}`} className="director-link">
                    <div className="director-row">
                      <PersonAvatar
                        name={director.name}
                        imageUrl={tmdbImage(director.profilePath, "w185")}
                        size="md"
                      />
                      <div>
                        <p className="director-name">{director.name}</p>
                      </div>
                    </div>
                    <p className="director-bio">{director.bio}</p>
                    <span className="director-cta">View profile →</span>
                  </Link>
                </div>
              ) : null}

            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
