// =================================================================
// EMPTY STATE — prikaz kad nema rezultata za prikaz
// =================================================================
//
// Koristi se kad:
//   - Search ne nađe nijedan film
//   - Filteri isključe sve filmove iz kataloga
//   - (može i: glumac koji nema filmove na sajtu)
//
// Primer korišćenja:
//   <EmptyState
//     title="No movies found"
//     description="Try adjusting your filters or search query."
//   />

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description?: string;  // opciono — može biti samo naslov
}) {
  return (
    <div className="empty-state">
      <h3 className="empty-state-title">{title}</h3>
      {/* Prikazujemo description samo ako je prosleđen */}
      {description ? (
        <p className="empty-state-description">{description}</p>
      ) : null}
    </div>
  );
}
