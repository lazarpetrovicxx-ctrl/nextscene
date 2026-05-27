// =================================================================
// PROFILE SERVER ACTION — izmena imena i prezimena
// =================================================================
//
// Ime korisnika stoji na DVA mesta i oba moramo da ažuriramo:
//   1. "profiles" tabela — odatle čita profil strana
//   2. user_metadata (uz sam nalog) — odatle Header čita ime
// Ako ažuriramo samo jedno, druga strana bi prikazivala staro ime.

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function updateProfile(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const firstName = ((formData.get("first_name") as string) ?? "").trim();
  const lastName = ((formData.get("last_name") as string) ?? "").trim();

  // 1) Ažuriraj "profiles" tabelu.
  await supabase
    .from("profiles")
    .update({ first_name: firstName, last_name: lastName })
    .eq("id", user.id);

  // 2) Ažuriraj user_metadata (odatle Header čita ime).
  await supabase.auth.updateUser({
    data: { first_name: firstName, last_name: lastName },
  });

  // Osveži ceo sajt da Header odmah pokaže novo ime.
  revalidatePath("/", "layout");

  // Vrati na profil sa znakom da je sačuvano (?updated=1).
  redirect("/profile?updated=1");
}
