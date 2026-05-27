// =================================================================
// WATCHLIST STRANICA — /watchlist
// =================================================================
//
// Prikazuje sve filmove koje je korisnik sačuvao, sa:
//   - filterom: All / To watch / Watched
//   - po svakom filmu: "watched" prekidač i polje za belešku
//
// Filter radi preko URL-a (?filter=watched). Linkovi su obični
// <Link>-ovi — bez JavaScript-a u browseru.

import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { SectionTitle } from "@/components/SectionTitle";
import { WatchlistItem } from "@/components/WatchlistItem";
import { EmptyState } from "@/components/EmptyState";
import type { Movie } from "@/lib/tmdb";

export default async function WatchlistPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Pokupi sve sačuvane filmove, najnoviji prvi.
  const { data: rows } = await supabase
    .from("watchlist")
    .select("movie_id, movie, watched, note, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const all = rows ?? [];

  // Koji filter je izabran (iz URL-a).
  const { filter } = await searchParams;

  // Filtriraj listu.
  let items = all;
  if (filter === "watched") {
    items = all.filter((r) => r.watched);
  } else if (filter === "to-watch") {
    items = all.filter((r) => !r.watched);
  }

  // Brojači za prikaz uz filtere.
  const watchedCount = all.filter((r) => r.watched).length;
  const toWatchCount = all.length - watchedCount;

  return (
    <section className="pad-section">
      <div className="container stack">

        <SectionTitle
          eyebrow="Your collection"
          title="My Watchlist"
          description={
            all.length === 1
              ? "1 film saved."
              : `${all.length} films saved.`
          }
        />

        {all.length > 0 ? (
          <>
            {/* FILTERI */}
            <div className="watchlist-filters">
              <Link
                href="/watchlist"
                className={
                  !filter
                    ? "watchlist-filter watchlist-filter--active"
                    : "watchlist-filter"
                }
              >
                All ({all.length})
              </Link>
              <Link
                href="/watchlist?filter=to-watch"
                className={
                  filter === "to-watch"
                    ? "watchlist-filter watchlist-filter--active"
                    : "watchlist-filter"
                }
              >
                To watch ({toWatchCount})
              </Link>
              <Link
                href="/watchlist?filter=watched"
                className={
                  filter === "watched"
                    ? "watchlist-filter watchlist-filter--active"
                    : "watchlist-filter"
                }
              >
                Watched ({watchedCount})
              </Link>
            </div>

            {/* LISTA */}
            {items.length > 0 ? (
              <div className="grid-cards">
                {items.map((r) => (
                  <WatchlistItem
                    key={r.movie_id}
                    movie={r.movie as Movie}
                    watched={r.watched}
                    note={r.note}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                title="Nothing here"
                description="No films match this filter."
              />
            )}
          </>
        ) : (
          <EmptyState
            title="Your watchlist is empty"
            description="Browse movies and tap 'Add to watchlist' to save them here."
          />
        )}

      </div>
    </section>
  );
}
