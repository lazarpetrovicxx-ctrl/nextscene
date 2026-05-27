// =================================================================
// ACTORS LIST PAGE - /actors
// =================================================================
//
// Učitava 20 popularnih osoba sa TMDB-a i prikazuje samo glumce.

import { getPopularPeople } from "@/lib/tmdb";
import { PersonCard } from "@/components/PersonCard";
import { SectionTitle } from "@/components/SectionTitle";

export default async function ActorsPage() {
  const people = await getPopularPeople();
  const actors = people.filter((p) => p.kind === "actor");

  return (
    <section className="pad-section">
      <div className="container">
        <div className="stack">
          <SectionTitle
            eyebrow="Cast"
            title="Popular Actors"
            description="Discover popular actors from films across all genres. Click any to see their filmography."
          />
          <div className="grid-cards">
            {actors.map((a) => (
              <PersonCard key={a.person.id} person={a.person} kind="actor" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
