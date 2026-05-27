// =================================================================
// REGISTER STRANICA — /register
// =================================================================
//
// PROMENA: forma sada ima i polja Ime i Prezime. Ti podaci se preko
// register akcije šalju Supabase-u, a trigger u bazi ih upiše u
// "profiles" tabelu.
//
// Supabase po defaultu traži lozinku od najmanje 6 karaktera —
// zato na password polju imamo minLength={6}.

import Link from "next/link";
import { redirect } from "next/navigation";
import { register } from "@/lib/actions/auth";
import { createClient } from "@/lib/supabase/server";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  // Već ulogovan korisnik ne treba da vidi registraciju.
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) redirect("/");

  const { error } = await searchParams;

  return (
    <section className="pad-section">
      <div className="container">
        <div className="auth-card">

          <h1 className="auth-title">Create account</h1>
          <p className="auth-subtitle">
            Sign up to start building your watchlist.
          </p>

          {error ? <p className="auth-error">{error}</p> : null}

          <form action={register} className="auth-form">

            <div className="auth-field">
              <label htmlFor="first_name" className="auth-label">First name</label>
              <input
                id="first_name"
                name="first_name"
                type="text"
                required
                className="input"
                placeholder="Petar"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="last_name" className="auth-label">Last name</label>
              <input
                id="last_name"
                name="last_name"
                type="text"
                required
                className="input"
                placeholder="Petrović"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="email" className="auth-label">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="input"
                placeholder="you@example.com"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="password" className="auth-label">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={6}
                className="input"
                placeholder="At least 6 characters"
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg auth-submit">
              Create account
            </button>
          </form>

          <p className="auth-alt">
            Already have an account?{" "}
            <Link href="/login" className="auth-link">Log in</Link>
          </p>

        </div>
      </div>
    </section>
  );
}
