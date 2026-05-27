// =================================================================
// MOVIE CARD — sa pravim posterima sa TMDB
// =================================================================
//
// Promene u odnosu na staru verziju:
//   - Sad prikazuje poster sliku (top deo kartice)
//   - Koristi Next.js <Image /> komponentu (optimizovane slike)
//   - "directorName" je sad opciono - na TMDB listama nemamo reditelja

import Link from "next/link";
import Image from "next/image";
import type { Movie } from "@/lib/tmdb";
import { tmdbImage } from "@/lib/tmdb";
import { Badge } from "./Badge";
import { RatingBadge } from "./RatingBadge";
import { MovieMeta } from "./MovieMeta";

export function MovieCard({
  movie,
  directorName,
}: {
  movie: Movie;
  directorName?: string;
}) {
  const posterUrl = tmdbImage(movie.posterPath, "w500");

  return (
    <Link href={`/movies/${movie.slug}`} className="movie-card">

      {/* POSTER SLIKA */}
      <div className="movie-card-poster">
        {posterUrl ? (
          <Image
            src={posterUrl}
            alt={movie.title}
            width={500}
            height={750}
            className="movie-card-poster-img"
            sizes="(max-width: 768px) 100vw, 280px"
          />
        ) : (
          <div className="movie-card-poster-placeholder">
            <span>{movie.title}</span>
          </div>
        )}
        <div className="movie-card-rating-overlay">
          <RatingBadge rating={movie.rating} />
        </div>
      </div>

      {/* SADRZAJ KARTICE */}
      <div className="movie-card-body">

        <div className="movie-card-badges">
          <Badge variant="brand">{movie.genre}</Badge>
        </div>

        <h3 className="movie-card-title">{movie.title}</h3>

        <p className="movie-card-description">{movie.shortDescription}</p>

        <MovieMeta
          genre={movie.genre}
          year={movie.year}
          duration={movie.duration}
        />

        <div className="movie-card-footer">
          {directorName ? (
            <span className="movie-card-director">Dir. {directorName}</span>
          ) : (
            <span className="movie-card-director">{movie.decade}</span>
          )}
          <span className="movie-card-cta">View details →</span>
        </div>

      </div>
    </Link>
  );
}
