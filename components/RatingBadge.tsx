// =================================================================
// RATING BADGE — prikaz ocene filma sa zvezdicom
// =================================================================
//
// Koristi se na:
//   - MovieCard (mala ocena u uglu)
//   - Movie detail page (veća ocena)
//   - Search rezultati
//
// Format: ★ 8.8
//
// Ima dve veličine kroz "size" prop:
//   - "sm" (mala) — za kartice
//   - "md" (srednja) — za detail page
//
// Primer korišćenja:
//   <RatingBadge rating={8.8} />
//   <RatingBadge rating={9.0} size="md" />

export function RatingBadge({
  rating,
  size = "sm",
}: {
  rating: number;
  size?: "sm" | "md";
}) {
  // toFixed(1) - prikazuje broj sa tačno 1 decimalom
  // npr. 8 → "8.0", 8.85 → "8.8", 9 → "9.0"
  const formatted = rating.toFixed(1);

  const className = size === "md" ? "rating-badge rating-badge--md" : "rating-badge";

  return (
    <span className={className}>
      <span className="rating-badge-star">★</span>
      <span>{formatted}</span>
    </span>
  );
}
