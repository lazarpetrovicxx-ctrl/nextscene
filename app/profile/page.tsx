// =================================================================
// PROFILE STRANICA — /profile
// =================================================================
//
// Zaštićena stranica (samo za ulogovane). Prikazuje:
//   - statistiku: broj filmova u watchlist-u i broj recenzija
//   - email i datum registracije
//   - formu za izmenu imena i prezimena
//
// Podatke čita iz "profiles" tabele, a brojače iz "watchlist" i
// "reviews" tabela.

import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { updateProfile } from "@/lib/actions/profile";
import { SectionTitle } from "@/components/SectionTitle";

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ updated?: string }>;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Nije ulogovan → na login.
  if (!user) redirect("/login");

  // Profil iz "profiles" tabele.
  const { data: profile } = await supabase
    .from("profiles")
    .select("first_name, last_name, email, created_at")
    .eq("id", user.id)
    .maybeSingle();

  // Brojač filmova u watchlist-u.
  // count: "exact" + head: true = vrati samo broj, bez redova.
  const { count: watchlistCount } = await supabase
    .from("watchlist")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id);

  // Brojač recenzija.
  const { count: reviewsCount } = await supabase
    .from("reviews")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id);

  // ?updated=1 znači da smo upravo sačuvali izmene.
  const { updated } = await searchParams;

  // Vrednosti (sa rezervom za stare naloge bez profila).
  const firstName = profile?.first_name ?? "";
  const lastName = profile?.last_name ?? "";
  const email = profile?.email ?? user.email ?? "";
  const memberSince = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString()
    : null;

  return (
    <section className="pad-section">
      <div className="container stack">

        <SectionTitle
          eyebrow="Account"
          title="My Profile"
          description="Your account details and activity."
        />

        {updated ? (
          <p className="profile-success">Profile updated.</p>
        ) : null}

        <div className="profile-grid">

          {/* LEVO — statistika */}
          <div className="profile-stats">
            <div className="profile-stat">
              <span className="profile-stat-number">{watchlistCount ?? 0}</span>
              <span className="profile-stat-label">In watchlist</span>
            </div>
            <div className="profile-stat">
              <span className="profile-stat-number">{reviewsCount ?? 0}</span>
              <span className="profile-stat-label">Reviews written</span>
            </div>
          </div>

          {/* DESNO — detalji + forma za izmenu */}
          <div className="profile-card">

            <div className="profile-row">
              <span className="profile-row-label">Email</span>
              <span className="profile-row-value">{email}</span>
            </div>

            {memberSince ? (
              <div className="profile-row">
                <span className="profile-row-label">Member since</span>
                <span className="profile-row-value">{memberSince}</span>
              </div>
            ) : null}

            <form action={updateProfile} className="auth-form profile-form">
              <div className="auth-field">
                <label htmlFor="first_name" className="auth-label">First name</label>
                <input
                  id="first_name"
                  name="first_name"
                  type="text"
                  required
                  defaultValue={firstName}
                  className="input"
                />
              </div>

              <div className="auth-field">
                <label htmlFor="last_name" className="auth-label">Last name</label>
                <input
                  id="last_name"
                  name="last_name"
                  type="text"
                  required
                  defaultValue={lastName}
                  className="input"
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Save changes
              </button>
            </form>

          </div>
        </div>

        <p className="profile-links">
          <Link href="/watchlist" className="auth-link">
            Go to my watchlist →
          </Link>
        </p>

      </div>
    </section>
  );
}
