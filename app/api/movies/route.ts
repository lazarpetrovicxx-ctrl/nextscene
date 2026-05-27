// =================================================================
// /api/movies - sa pagination podrškom
// =================================================================

import { NextResponse } from "next/server";
import { discoverMovies, searchMovies } from "@/lib/tmdb";
import type { Decade } from "@/lib/tmdb";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const q = searchParams.get("q")?.trim() ?? "";
  const genreId = searchParams.get("genreId");
  const decade = searchParams.get("decade") as Decade | null;
  const minRating = searchParams.get("minRating");
  const duration = searchParams.get("duration") as "short" | "medium" | "long" | null;
  const withCast = searchParams.get("withCast");
  const withCrew = searchParams.get("withCrew");
  const sort = searchParams.get("sort");
  const page = parseInt(searchParams.get("page") || "1");
  const limit = searchParams.get("limit");

  let movies;

  if (q) {
    movies = await searchMovies(q, page);

    if (minRating) {
      const min = parseFloat(minRating);
      movies = movies.filter((m) => m.rating >= min);
    }
    if (decade) {
      movies = movies.filter((m) => m.decade === decade);
    }
  } else {
    let sortBy: string | undefined;
    if (sort === "rating") sortBy = "vote_average.desc";
    else if (sort === "year") sortBy = "primary_release_date.desc";
    else if (sort === "popularity") sortBy = "popularity.desc";

    movies = await discoverMovies({
      genreId: genreId ? parseInt(genreId) : undefined,
      decade: decade || undefined,
      minRating: minRating ? parseFloat(minRating) : undefined,
      durationCategory: duration || undefined,
      withCastId: withCast ? parseInt(withCast) : undefined,
      withCrewId: withCrew ? parseInt(withCrew) : undefined,
      sortBy,
      page,
    });
  }

  if (limit) {
    const lim = parseInt(limit);
    if (lim > 0) movies = movies.slice(0, lim);
  }

  return NextResponse.json({
    count: movies.length,
    page,
    movies,
  });
}
