// =================================================================
// WATCHLIST ITEM — jedan film na watchlist strani
// =================================================================
//
// Prikazuje postojeću MovieCard karticu + ispod nje kontrole:
//   - dugme "Mark as watched" / "✓ Watched"
//   - polje za ličnu belešku + dugme Save
//
// Server Component — dugmad su forme zakačene na Server Actions.

import { MovieCard } from "./MovieCard";
import { toggleWatched, saveNote } from "@/lib/actions/watchlist";
import type { Movie } from "@/lib/tmdb";

export function WatchlistItem({
  movie,
  watched,
  note,
}: {
  movie: Movie;
  watched: boolean;
  note: string | null;
}) {
  return (
    <div className="watchlist-item">

      {/* postojeća kartica filma — ne diramo je */}
      <MovieCard movie={movie} />

      <div className="watchlist-controls">

        {/* WATCHED prekidač.
            Šaljemo SUPROTNU vrednost od trenutne (!watched). */}
        <form action={toggleWatched.bind(null, movie, !watched)}>
          <button
            type="submit"
            className={watched ? "watched-btn watched-btn--on" : "watched-btn"}
          >
            {watched ? "✓ Watched" : "Mark as watched"}
          </button>
        </form>

        {/* BELEŠKA */}
        <form action={saveNote.bind(null, movie)} className="note-form">
          <textarea
            name="note"
            rows={2}
            defaultValue={note ?? ""}
            placeholder="Add a personal note..."
            className="input note-textarea"
          />
          <button type="submit" className="note-save">
            Save note
          </button>
        </form>

      </div>
    </div>
  );
}
