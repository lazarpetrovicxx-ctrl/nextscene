// =================================================================
// LOGIN STRANICA — /login
// =================================================================
//
// Forma za prijavu. Polja se preko Server Action-a (login) šalju
// Supabase-u. Ako lozinka ne valja, vraćamo korisnika ovde sa
// porukom o grešci (čita se iz ?error=... u URL-u).

import Link from "next/link";
import { redirect } from "next/navigation";
import { login } from "@/lib/actions/auth";
import { createClient } from "@/lib/supabase/server";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  // Ako je korisnik već ulogovan, nema potrebe da vidi login formu.
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) redirect("/");

  // Poruka o grešci (ako postoji) dolazi kao ?error=... u URL-u.
  const { error } = await searchParams;

  return (
    <section className="pad-section">
      <div className="container">
        <div className="auth-card">

          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">Log in to access your watchlist.</p>

          {/* Greška se prikazuje samo ako postoji */}
          {error ? <p className="auth-error">{error}</p> : null}

          <form action={login} className="auth-form">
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
                className="input"
                placeholder="••••••••"
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg auth-submit">
              Log in
            </button>
          </form>

          <p className="auth-alt">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="auth-link">Register</Link>
          </p>

        </div>
      </div>
    </section>
  );
}
