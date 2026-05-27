// =================================================================
// PERSON CARD - sad sa pravom slikom umesto inicijala
// =================================================================

import Link from "next/link";
import type { Actor, Director } from "@/lib/tmdb";
import { tmdbImage } from "@/lib/tmdb";
import { PersonAvatar } from "./PersonAvatar";

export function PersonCard({
  person,
  kind,
}: {
  person: Actor | Director;
  kind: "actor" | "director";
}) {
  const href = kind === "actor"
    ? `/actors/${person.slug}`
    : `/directors/${person.slug}`;

  const imageUrl = tmdbImage(person.profilePath, "w342");

  return (
    <Link href={href} className="person-card">
      <div className="person-card-header">
        <PersonAvatar
          name={person.name}
          imageUrl={imageUrl}
          size="md"
        />
        <div>
          <h3 className="person-card-name">{person.name}</h3>
          <p className="person-card-subtitle">
            {kind === "actor" ? "Actor" : "Director"}
          </p>
        </div>
      </div>
      <p className="person-card-bio">{person.shortBio}</p>
      <div className="person-card-footer">
        <span className="person-card-count">View profile</span>
        <span className="person-card-cta">→</span>
      </div>
    </Link>
  );
}
