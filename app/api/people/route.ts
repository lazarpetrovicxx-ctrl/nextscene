// =================================================================
// /api/people - search osoba (glumci/reditelji)
// =================================================================
//
// Koristi se za autocomplete u catalog filterima.
// Pretražuje TMDB osobu po imenu i vraća rezultate.

import { NextResponse } from "next/server";
import { searchPeople } from "@/lib/tmdb";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() ?? "";
  const kind = searchParams.get("kind"); // "actor" ili "director"

  if (!q) {
    return NextResponse.json({ results: [] });
  }

  let results = await searchPeople(q);

  // Filtriraj po vrsti ako je traženo
  if (kind === "actor") {
    results = results.filter((r) => r.kind === "actor");
  } else if (kind === "director") {
    results = results.filter((r) => r.kind === "director");
  }

  return NextResponse.json({
    results: results.slice(0, 10),
  });
}
