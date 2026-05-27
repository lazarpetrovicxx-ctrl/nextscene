// =================================================================
// SECTION TITLE — naslov sekcije sa "eyebrow" tekstom iznad i opisom
// =================================================================
//
// Koristi se na vrhu skoro svake stranice (catalog, lists, search).
//
// Vizuelni primer:
//   CATALOG                    ← eyebrow (mali tekst iznad)
//   All Movies                 ← title (veliki naslov)
//   Browse every film...       ← description (opis ispod)
//
// "eyebrow" je dizajnerski termin za mali tekst iznad naslova — kao obrva nad okom.
// Često se koristi u modernim sajtovima da kategorizuje sekciju.
//
// Primer korišćenja:
//   <SectionTitle
//     eyebrow="Catalog"
//     title="All Movies"
//     description="Browse every film in our catalog."
//   />

export function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;     // opciono - može da nema
  title: string;        // obavezno
  description?: string; // opciono
}) {
  return (
    <div className="section-title">
      {/* Eyebrow se prikazuje samo ako je prosleđen */}
      {eyebrow ? <span className="section-title-eyebrow">{eyebrow}</span> : null}

      <h1 className="section-title-heading">{title}</h1>

      {/* Description se prikazuje samo ako je prosleđen */}
      {description ? (
        <p className="section-title-description">{description}</p>
      ) : null}
    </div>
  );
}
