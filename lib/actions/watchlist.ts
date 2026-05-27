// =================================================================
// WATCHLIST SERVER ACTIONS
// =================================================================
//
// Četiri akcije:
//   - addToWatchlist     — dodaj film u listu
//   - removeFromWatchlist — ukloni film iz liste
//   - toggleWatched      — obeleži film kao pogledan / nepogledan
//   - saveNote           — sačuvaj ličnu belešku uz film

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Movie } from "@/lib/tmdb";

// -----------------------------------------------------------------
// DODAJ FILM U WATCHLIST
// -----------------------------------------------------------------
export async function addToWatchlist(movie: Movie) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { error } = await supabase.from("watchlist").insert({
    user_id: user.id,
    movie_id: movie.id,
    movie_title: movie.title,
    movie: movie,
  });

  if (error) {
    console.error("addToWatchlist:", error.message);
  }

  revalidatePath(`/movies/${movie.slug}`);
  revalidatePath("/watchlist");
}

// -----------------------------------------------------------------
// UKLONI FILM IZ WATCHLIST-A
// -----------------------------------------------------------------
export async function removeFromWatchlist(movie: Movie) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { error } = await supabase
    .from("watchlist")
    .delete()
    .eq("user_id", user.id)
    .eq("movie_id", movie.id);

  if (error) {
    console.error("removeFromWatchlist:", error.message);
  }

  revalidatePath(`/movies/${movie.slug}`);
  revalidatePath("/watchlist");
}

// -----------------------------------------------------------------
// OBELEŽI FILM KAO POGLEDAN / NEPOGLEDAN
// -----------------------------------------------------------------
// "watched" je nova željena vrednost (true ili false). Komponenta
// je već izračuna kao suprotnu od trenutne i prosledi preko .bind.
export async function toggleWatched(movie: Movie, watched: boolean) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { error } = await supabase
    .from("watchlist")
    .update({ watched })
    .eq("user_id", user.id)
    .eq("movie_id", movie.id);

  if (error) {
    console.error("toggleWatched:", error.message);
  }

  revalidatePath("/watchlist");
}

// -----------------------------------------------------------------
// SAČUVAJ BELEŠKU UZ FILM
// -----------------------------------------------------------------
export async function saveNote(movie: Movie, formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Tekst beleške iz forme. Ako je prazno — upisujemo null.
  const raw = (formData.get("note") as string) ?? "";
  const note = raw.trim() || null;

  const { error } = await supabase
    .from("watchlist")
    .update({ note })
    .eq("user_id", user.id)
    .eq("movie_id", movie.id);

  if (error) {
    console.error("saveNote:", error.message);
  }

  revalidatePath("/watchlist");
}
