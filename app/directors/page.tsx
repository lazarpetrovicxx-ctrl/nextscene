// =================================================================
// DIRECTORS LIST PAGE - /directors
// =================================================================
//
// TMDB ne vraća reditelje kroz "popular people" endpoint (samo glumce).
// Zato ručno tražimo poznate reditelje po imenu i prikazujemo njihove profile.
//
// Ovo je standardna praksa za "featured" liste - ručno kurirana lista.

import { searchPeople, tmdbImage, makeSlug } from "@/lib/tmdb";
import Link from "next/link";
import { PersonAvatar } from "@/components/PersonAvatar";
import { SectionTitle } from "@/components/SectionTitle";

// Lista featured reditelja koje pretražujemo na TMDB
const FEATURED_DIRECTORS = [
  "Christopher Nolan",
  "Quentin Tarantino",
  "Martin Scorsese",
  "Steven Spielberg",
  "Denis Villeneuve",
  "David Fincher",
  "Damien Chazelle",
  "Greta Gerwig",
  "Bong Joon-ho",
  "Wes Anderson",
  "Stanley Kubrick",
  "Alfred Hitchcock",
  "Francis Ford Coppola",
  "Ridley Scott",
  "James Cameron",
  "Peter Jackson",
];

interface DirectorPreview {
  id: string;
  name: string;
  slug: string;
  profilePath: string | null;
}

// Pretražuje TMDB za sve reditelje paralelno
async function fetchDirectors(): Promise<DirectorPreview[]> {
  const results = await Promise.all(
    FEATURED_DIRECTORS.map(async (name) => {
      const people = await searchPeople(name);
      // Uzmi prvog koji je director ILI prvog uopšte ako nema director kategorije
      const match = people.find((p) => p.kind === "director") || people[0];
      if (!match) return null;
      return {
        id: match.id,
        name: match.name,
        slug: match.slug,
        profilePath: match.profilePath,
      };
    })
  );

  // Ukloni null vrednosti
  return results.filter((r): r is DirectorPreview => r !== null);
}

export default async function DirectorsPage() {
  const directors = await fetchDirectors();

  return (
    <section className="pad-section">
      <div className="container">
        <div className="stack">
          <SectionTitle
            eyebrow="Filmmakers"
            title="Featured Directors"
            description="A hand-picked selection of acclaimed directors. Click any to explore their filmography."
          />

          <div className="grid-cards">
            {directors.map((d) => (
              <Link
                key={d.id}
                href={`/directors/${d.slug}`}
                className="person-card"
              >
                <div className="person-card-header">
                  <PersonAvatar
                    name={d.name}
                    imageUrl={tmdbImage(d.profilePath, "w342")}
                    size="md"
                  />
                  <div>
                    <h3 className="person-card-name">{d.name}</h3>
                    <p className="person-card-subtitle">Director</p>
                  </div>
                </div>
                <div className="person-card-footer">
                  <span className="person-card-count">View filmography</span>
                  <span className="person-card-cta">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
