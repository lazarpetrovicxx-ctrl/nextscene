// =================================================================
// BADGE — mali tag (pill) za prikaz žanra, decenije, statusa
// =================================================================
//
// Koristi se na:
//   - MovieCard (žanr filma)
//   - Movie detail page (žanr, decenija, trajanje)
//   - Search rezultati
//
// Ima 4 varijante boja kroz "variant" prop:
//   - default  (siva, neutralno) — npr. "2010s"
//   - brand    (plava ili tvoja glavna boja) — npr. "Sci-Fi"
//   - success  (zelena) — npr. "8.7 ★"
//   - warning  (žuta/narandžasta) — npr. "Long film"
//
// Primer korišćenja u drugoj komponenti:
//   <Badge>2010s</Badge>
//   <Badge variant="brand">Sci-Fi</Badge>
//   <Badge variant="success">8.8 ★</Badge>

type BadgeVariant = "default" | "brand" | "success" | "warning";

export function Badge({
  children,
  variant = "default",
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
}) {
  // U CSS-u će postojati klase: .badge, .badge--brand, .badge--success, .badge--warning
  // .badge je osnovna klasa, modifikator (brand/success/warning) dodaje boju.
  const className =
    variant === "default" ? "badge" : `badge badge--${variant}`;

  return <span className={className}>{children}</span>;
}
