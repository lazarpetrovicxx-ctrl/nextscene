// =================================================================
// REVIEW SERVER ACTIONS — dodavanje i brisanje recenzija
// =================================================================
//
// PROMENA: addReview sada prima ceo "movie" objekat (preko .bind)
// pa može da upiše i "movie_title" — čitljivo ime filma u tabeli.

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Movie } from "@/lib/tmdb";

// -----------------------------------------------------------------
// DODAJ RECENZIJU
// -----------------------------------------------------------------
export async function addReview(movie: Movie, formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Ocena (1-10) i tekst iz forme.
  const rating = Number(formData.get("rating"));
  const rawComment = (formData.get("comment") as string) ?? "";
  const comment = rawComment.trim() || null;

  // Ime autora — iz naloga (upisano pri registraciji).
  const firstName = (user.user_metadata?.first_name as string) ?? "";
  const lastName = (user.user_metadata?.last_name as string) ?? "";
  const authorName = `${firstName} ${lastName}`.trim() || "Anonymous";

  const { error } = await supabase.from("reviews").insert({
    user_id: user.id,
    movie_id: movie.id,
    movie_title: movie.title, // NOVO — čitljivo ime filma
    author_name: authorName,
    rating,
    comment,
  });

  if (error) {
    // Najčešće: korisnik je već ostavio recenziju za ovaj film.
    console.error("addReview:", error.message);
  }

  revalidatePath(`/movies/${movie.slug}`);
}

// -----------------------------------------------------------------
// OBRIŠI RECENZIJU
// -----------------------------------------------------------------
export async function deleteReview(reviewId: string, movieSlug: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { error } = await supabase
    .from("reviews")
    .delete()
    .eq("id", reviewId)
    .eq("user_id", user.id);

  if (error) {
    console.error("deleteReview:", error.message);
  }

  revalidatePath(`/movies/${movieSlug}`);
}
