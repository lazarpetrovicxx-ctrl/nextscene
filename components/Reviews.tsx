// =================================================================
// REVIEWS — sekcija sa recenzijama na strani filma
// =================================================================
//
// Ocene idu 1-10 (isto kao TMDB ocena), pa su prosek naših
// recenzija i TMDB ocena direktno uporedivi.
//
// Async Server Component — sam učitava svoje podatke:
//   - sve recenzije za dati film (čitanje je javno → radi i za
//     neulogovane posetioce)
//   - ko je trenutno ulogovan (da zna da li da pokaže formu)

import { createClient } from "@/lib/supabase/server";
import { addReview, deleteReview } from "@/lib/actions/reviews";
import type { Movie } from "@/lib/tmdb";

// Mali helper — prikazuje ocenu kao "★ 8/10".
function Rating({ value }: { value: number }) {
  return <span className="review-stars">★ {value}/10</span>;
}

export async function Reviews({ movie }: { movie: Movie }) {
  const supabase = await createClient();

  // Ko je ulogovan?
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Sve recenzije za ovaj film, najnovije prve.
  const { data: reviews } = await supabase
    .from("reviews")
    .select("id, user_id, author_name, rating, comment, created_at")
    .eq("movie_id", movie.id)
    .order("created_at", { ascending: false });

  const list = reviews ?? [];
  const count = list.length;

  // Prosečna ocena NAŠIH recenzija (1-10), nezavisno od TMDB ocene.
  const average =
    count > 0 ? list.reduce((sum, r) => sum + r.rating, 0) / count : 0;

  // Da li je trenutni korisnik već ostavio recenziju za ovaj film?
  const alreadyReviewed = user
    ? list.some((r) => r.user_id === user.id)
    : false;

  return (
    <div className="detail-section">

      <div className="reviews-header">
        <h2 className="detail-section-title">Reviews</h2>
        {count > 0 ? (
          <span className="reviews-summary">
            Community ★ {average.toFixed(1)}/10 · {count}{" "}
            {count === 1 ? "review" : "reviews"}
          </span>
        ) : null}
      </div>

      {/* --- FORMA ILI PORUKA --- */}
      {!user ? (
        // neulogovan — vidi recenzije, ali ne može da piše
        <p className="reviews-prompt">
          <a href="/login" className="auth-link">Log in</a> to write a review.
        </p>
      ) : !alreadyReviewed ? (
        // ulogovan i još nije pisao — prikaži formu.
        // .bind(null, movie) prosleđuje ceo film akciji addReview.
        <form
          action={addReview.bind(null, movie)}
          className="review-form"
        >
          <div className="review-form-row">
            <label htmlFor="rating" className="auth-label">
              Your rating (1–10)
            </label>
            <select
              id="rating"
              name="rating"
              required
              defaultValue=""
              className="select review-select"
            >
              {/* prazna opcija — tera korisnika da svesno izabere */}
              <option value="" disabled>
                Choose a rating…
              </option>
              <option value="10">10 / 10</option>
              <option value="9">9 / 10</option>
              <option value="8">8 / 10</option>
              <option value="7">7 / 10</option>
              <option value="6">6 / 10</option>
              <option value="5">5 / 10</option>
              <option value="4">4 / 10</option>
              <option value="3">3 / 10</option>
              <option value="2">2 / 10</option>
              <option value="1">1 / 10</option>
            </select>
          </div>

          <textarea
            name="comment"
            rows={3}
            className="input review-textarea"
            placeholder="Share your thoughts about this movie (optional)..."
          />

          <button type="submit" className="btn btn-primary">
            Post review
          </button>
        </form>
      ) : null}
      {/* ako je ulogovan i VEĆ je pisao — forma se ne prikazuje;
          njegova recenzija je u listi ispod, sa dugmetom Delete */}

      {/* --- LISTA RECENZIJA --- */}
      {count > 0 ? (
        <div className="reviews-list">
          {list.map((r) => {
            const isMine = user ? r.user_id === user.id : false;
            return (
              <div
                key={r.id}
                className={isMine ? "review-card review-card--own" : "review-card"}
              >
                <div className="review-card-top">
                  <span className="review-author">
                    {r.author_name || "Anonymous"}
                    {isMine ? <span className="review-you-tag">You</span> : null}
                  </span>
                  <Rating value={r.rating} />
                </div>

                {r.comment ? (
                  <p className="review-comment">{r.comment}</p>
                ) : null}

                {/* dugme Delete samo na svojoj recenziji */}
                {isMine ? (
                  <form action={deleteReview.bind(null, r.id, movie.slug)}>
                    <button type="submit" className="review-delete">
                      Delete
                    </button>
                  </form>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : (
        <p className="reviews-empty">
          No reviews yet. Be the first to review this movie!
        </p>
      )}

    </div>
  );
}
