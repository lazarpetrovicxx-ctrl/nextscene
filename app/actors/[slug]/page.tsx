// =================================================================
// ACTOR DETAIL PAGE - /actors/[slug]
// =================================================================

import { getPersonBySlug, tmdbImage } from "@/lib/tmdb";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PersonAvatar } from "@/components/PersonAvatar";
import { MovieCard } from "@/components/MovieCard";
import { SectionTitle } from "@/components/SectionTitle";
import { EmptyState } from "@/components/EmptyState";

export default async function ActorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getPersonBySlug(slug);
  if (!result) notFound();

  const { person, movies } = result;
  const imageUrl = tmdbImage(person.profilePath, "w342");

  return (
    <section className="pad-section">
      <div className="container">

        <nav className="back-nav">
          <Link href="/actors" className="back-link">← Back to actors</Link>
        </nav>

        <div className="profile-header">
          <PersonAvatar name={person.name} imageUrl={imageUrl} size="lg" />
          <div className="profile-info">
            <span className="profile-eyebrow">Actor</span>
            <h1 className="profile-name">{person.name}</h1>
            {person.birthYear ? (
              <p className="profile-meta">{person.nationality} · Born {person.birthYear}</p>
            ) : null}
            <p className="profile-bio">{person.bio}</p>
          </div>
        </div>

        <div className="stack">
          <SectionTitle
            title={`Films featuring ${person.name}`}
            description={
              movies.length === 1 ? "1 film." : `${movies.length} films from TMDB.`
            }
          />

          {movies.length === 0 ? (
            <EmptyState title="No films found" description="No film credits available." />
          ) : (
            <div className="grid-cards">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
