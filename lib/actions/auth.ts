// =================================================================
// AUTH SERVER ACTIONS — registracija, login, logout
// =================================================================
//
// "use server" na vrhu znači: SVE funkcije u ovom fajlu su Server
// Actions — izvrše se na serveru, a kačiš ih na <form action={...}>.
//
// PROMENA: register sada prikuplja i ime i prezime. Njih šaljemo
// Supabase-u kroz "options.data". Baza ih onda (preko trigera koji
// si napravio u SQL-u) automatski upiše u "profiles" tabelu.

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// -----------------------------------------------------------------
// REGISTRACIJA — pravi novi nalog (ime, prezime, email, lozinka)
// -----------------------------------------------------------------
export async function register(formData: FormData) {
  const supabase = await createClient();

  // Pokupi vrednosti iz polja forme (name atributi u <input>-ima).
  const firstName = formData.get("first_name") as string;
  const lastName = formData.get("last_name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // signUp pravi nalog i čuva lozinku (bezbedno, kod Supabase-a).
  // Ime i prezime idu u "options.data" — to su dodatni podaci uz
  // korisnika. Trigger u bazi ih prepiše u "profiles" tabelu.
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        first_name: firstName,
        last_name: lastName,
      },
    },
  });

  if (error) {
    redirect(`/register?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/", "layout");
  redirect("/");
}

// -----------------------------------------------------------------
// LOGIN — prijava postojećeg naloga
// -----------------------------------------------------------------
export async function login(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    redirect(`/login?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/", "layout");
  redirect("/");
}

// -----------------------------------------------------------------
// LOGOUT — odjava
// -----------------------------------------------------------------
export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();

  revalidatePath("/", "layout");
  redirect("/");
}
