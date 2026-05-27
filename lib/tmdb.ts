// =================================================================
// TMDB API KLIJENT
// =================================================================
//
// Svi pozivi prema The Movie Database (TMDB) API-ju idu kroz ovaj fajl.
// Stranice ne pozivaju TMDB direktno - zovu funkcije odavde.
//
// Zašto u jednom fajlu?
//   - API key je ovde na jednom mestu (lako za promenu)
//   - TMDB struktura odgovora se mapira u našе tipove ovde (Movie, Actor...)
//   - Cache logika je na jednom mestu
//   - Ako TMDB promeni API, menjamo samo ovaj fajl, stranice ostaju iste
//
// KEY KONCEPTI U OVOM FAJLU:
//   - async/await (asinkrone funkcije)
//   - fetch API (HTTP pozivi)
//   - Mapping (pretvaranje TMDB formata u naš format)
//   - Type safety (TypeScript tipovi za TMDB odgovore)

// =================================================================
// KONSTANTE
// =================================================================

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.TMDB_API_KEY;  // čita iz .env.local

// Provera da li je API key konfigurisan (helper za bolju grešku)
function ensureApiKey() {
  if (!API_KEY) {
    throw new Error(
      "TMDB_API_KEY is missing. Add it to .env.local and restart 'npm run dev'."
    );
  }
}

// =================================================================
// TIPOVI - OSTAJU ISTI KAO U STAROM data.tsx
// =================================================================
// Naše komponente već znaju kako da rade sa ovim tipovima.
// Mi samo MAPIRAMO TMDB podatke u ove tipove.

export type Genre =
  | "Action"
  | "Adventure"
  | "Animation"
  | "Comedy"
  | "Crime"
  | "Documentary"
  | "Drama"
  | "Family"
  | "Fantasy"
  | "History"
  | "Horror"
  | "Music"
  | "Mystery"
  | "Romance"
  | "Sci-Fi"
  | "Thriller"
  | "War"
  | "Western";

export type Decade =
  | "2020s"
  | "2010s"
  | "2000s"
  | "1990s"
  | "1980s"
  | "1970s"
  | "Older";

export interface Movie {
  id: string;             // TMDB id kao string
  slug: string;           // generisan iz id-ja (TMDB nema slug-ove)
  title: string;
  shortDescription: string;
  description: string;
  genre: Genre;           // primarni žanr (prvi iz liste)
  decade: Decade;
  rating: number;
  duration: number;       // 0 ako TMDB ne zna
  year: number;
  directorSlug: string;   // slug reditelja
  actorSlugs: string[];   // slugovi glumaca
  posterPath: string | null;  // NOVO: putanja do postera (slika)
  backdropPath: string | null; // NOVO: backdrop slika
}

export interface Actor {
  id: string;
  slug: string;
  name: string;
  birthYear: number;      // 0 ako TMDB ne zna
  nationality: string;    // "Unknown" ako TMDB ne zna
  shortBio: string;
  bio: string;
  profilePath: string | null;  // NOVO: slika glumca
}

export interface Director {
  id: string;
  slug: string;
  name: string;
  birthYear: number;
  nationality: string;
  shortBio: string;
  bio: string;
  profilePath: string | null;
}

// =================================================================
// HELPER FUNKCIJE
// =================================================================

// Kreira slug iz imena i TMDB id-ja.
// TMDB ne koristi slugove, koristi numerčke ID-eve.
// Mi pravimo "leonardo-dicaprio-6193" da slug bude lep i unikatan.
export function makeSlug(name: string, id: number | string): string {
  const cleanName = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")  // sve što nije slovo/broj postaje crtica
    .replace(/^-+|-+$/g, "");      // ukloni crtice na početku/kraju
  return `${cleanName}-${id}`;
}

// Izvuče TMDB id iz našeg slug-a.
// "leonardo-dicaprio-6193" → 6193
export function getIdFromSlug(slug: string): number {
  const parts = slug.split("-");
  const last = parts[parts.length - 1];
  return parseInt(last, 10);
}

// Pretvori godinu u deceniju.
function getDecade(year: number): Decade {
  if (year >= 2020) return "2020s";
  if (year >= 2010) return "2010s";
  if (year >= 2000) return "2000s";
  if (year >= 1990) return "1990s";
  if (year >= 1980) return "1980s";
  if (year >= 1970) return "1970s";
  return "Older";
}

// TMDB koristi id-eve žanrova (brojeve). Mi koristimo imena.
// Ova mapa pretvara TMDB id → naše ime.
const GENRE_MAP: Record<number, Genre> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

// Pretvori niz žanr ID-eva u jedan glavni žanr (prvi koji prepoznajemo).
function getMainGenre(genreIds: number[] | undefined): Genre {
  if (!genreIds || genreIds.length === 0) return "Drama";  // default
  for (const id of genreIds) {
    if (GENRE_MAP[id]) return GENRE_MAP[id];
  }
  return "Drama";
}

// Izvuče godinu iz datuma formata "2010-07-15".
function getYear(dateString: string | undefined): number {
  if (!dateString) return 0;
  return parseInt(dateString.substring(0, 4), 10) || 0;
}

// =================================================================
// FETCH WRAPPER - GLAVNA FUNKCIJA ZA POZIVE
// =================================================================
//
// Sve TMDB pozive idu kroz ovu funkciju.
// Ona dodaje API key, parsira JSON, i kešira odgovor (Next.js fetch revalidate).

async function tmdbFetch<T>(
  endpoint: string,
  params: Record<string, string | number> = {}
): Promise<T> {
  ensureApiKey();

  // Sastavi URL sa parametrima
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  url.searchParams.set("api_key", API_KEY!);
  url.searchParams.set("language", "en-US");

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, String(value));
  }

  // Next.js fetch sa cache-om (revalidira na 1h)
  const response = await fetch(url.toString(), {
    next: { revalidate: 3600 }, // 1 sat keširaj
  });

  if (!response.ok) {
    throw new Error(
      `TMDB API error (${response.status}): ${endpoint}`
    );
  }

  return response.json() as Promise<T>;
}

// =================================================================
// TMDB RAW TYPES (kako TMDB vraća podatke)
// =================================================================

interface TmdbMovieListItem {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
  poster_path: string | null;
  backdrop_path: string | null;
}

interface TmdbMovieDetails {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  vote_average: number;
  runtime: number | null;
  poster_path: string | null;
  backdrop_path: string | null;
  genres: { id: number; name: string }[];
  credits?: {
    cast: TmdbCastMember[];
    crew: TmdbCrewMember[];
  };
}

interface TmdbCastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
}

interface TmdbCrewMember {
  id: number;
  name: string;
  job: string;
  profile_path: string | null;
}

interface TmdbPersonDetails {
  id: number;
  name: string;
  biography: string;
  birthday: string | null;
  place_of_birth: string | null;
  known_for_department: string;
  profile_path: string | null;
}

interface TmdbPersonCredits {
  cast: {
    id: number;
    title: string;
    release_date: string;
    vote_average: number;
    poster_path: string | null;
    genre_ids: number[];
    backdrop_path: string | null;
    overview: string;
  }[];
  crew: {
    id: number;
    title: string;
    release_date: string;
    vote_average: number;
    poster_path: string | null;
    genre_ids: number[];
    backdrop_path: string | null;
    overview: string;
    job: string;
  }[];
}

// =================================================================
// MAPPER FUNKCIJE — TMDB → naš format
// =================================================================

function mapMovieListItem(item: TmdbMovieListItem): Movie {
  const year = getYear(item.release_date);
  return {
    id: String(item.id),
    slug: makeSlug(item.title, item.id),
    title: item.title,
    shortDescription: item.overview
      ? item.overview.substring(0, 140) + (item.overview.length > 140 ? "..." : "")
      : "No description available.",
    description: item.overview || "No description available.",
    genre: getMainGenre(item.genre_ids),
    decade: getDecade(year),
    rating: item.vote_average,
    duration: 0,  // list items nemaju runtime, fetch-uje se kroz details
    year,
    directorSlug: "",  // list items nemaju ovo
    actorSlugs: [],
    posterPath: item.poster_path,
    backdropPath: item.backdrop_path,
  };
}

function mapMovieDetails(
  item: TmdbMovieDetails,
  directorSlug: string,
  actorSlugs: string[]
): Movie {
  const year = getYear(item.release_date);
  const genreIds = item.genres.map((g) => g.id);

  return {
    id: String(item.id),
    slug: makeSlug(item.title, item.id),
    title: item.title,
    shortDescription: item.overview
      ? item.overview.substring(0, 140) + (item.overview.length > 140 ? "..." : "")
      : "No description available.",
    description: item.overview || "No description available.",
    genre: getMainGenre(genreIds),
    decade: getDecade(year),
    rating: item.vote_average,
    duration: item.runtime || 0,
    year,
    directorSlug,
    actorSlugs,
    posterPath: item.poster_path,
    backdropPath: item.backdrop_path,
  };
}

function mapPerson(person: TmdbPersonDetails, kind: "actor" | "director"): Actor | Director {
  const birthYear = getYear(person.birthday || "");
  const nationality = person.place_of_birth
    ? person.place_of_birth.split(",").pop()?.trim() || "Unknown"
    : "Unknown";

  const shortBio = person.biography
    ? person.biography.substring(0, 140) + (person.biography.length > 140 ? "..." : "")
    : `${kind === "actor" ? "Actor" : "Director"} with credits across multiple films.`;

  return {
    id: String(person.id),
    slug: makeSlug(person.name, person.id),
    name: person.name,
    birthYear,
    nationality,
    shortBio,
    bio: person.biography || shortBio,
    profilePath: person.profile_path,
  };
}

// =================================================================
// PUBLIC API — funkcije koje stranice koriste
// =================================================================

// --- LISTE FILMOVA ---

export async function getPopularMovies(page: number = 1): Promise<Movie[]> {
  const data = await tmdbFetch<{ results: TmdbMovieListItem[] }>("/movie/popular", { page });
  return data.results.map(mapMovieListItem);
}

export async function getTopRatedMovies(limit: number = 20): Promise<Movie[]> {
  const data = await tmdbFetch<{ results: TmdbMovieListItem[] }>("/movie/top_rated");
  return data.results.slice(0, limit).map(mapMovieListItem);
}

export async function getNowPlayingMovies(): Promise<Movie[]> {
  const data = await tmdbFetch<{ results: TmdbMovieListItem[] }>("/movie/now_playing");
  return data.results.map(mapMovieListItem);
}

// --- DETAILS FILMA ---

export async function getMovieBySlug(slug: string): Promise<Movie | null> {
  const id = getIdFromSlug(slug);
  if (!id || isNaN(id)) return null;

  try {
    const data = await tmdbFetch<TmdbMovieDetails>(
      `/movie/${id}`,
      { append_to_response: "credits" }
    );

    // Pronađi reditelja iz crew-a (job === "Director")
    const directorMember = data.credits?.crew.find((c) => c.job === "Director");
    const directorSlug = directorMember
      ? makeSlug(directorMember.name, directorMember.id)
      : "";

    // Top 6 glumaca po order-u
    const topCast = (data.credits?.cast || [])
      .sort((a, b) => a.order - b.order)
      .slice(0, 6);
    const actorSlugs = topCast.map((c) => makeSlug(c.name, c.id));

    return mapMovieDetails(data, directorSlug, actorSlugs);
  } catch (e) {
    console.error("Error fetching movie:", e);
    return null;
  }
}

// --- PRETRAGA ---

export async function searchMovies(query: string, page: number = 1): Promise<Movie[]> {
  if (!query.trim()) return [];
  const data = await tmdbFetch<{ results: TmdbMovieListItem[] }>(
    "/search/movie",
    { query, page }
  );
  return data.results.map(mapMovieListItem);
}

export async function searchPeople(query: string): Promise<Array<{ id: string; name: string; slug: string; kind: "actor" | "director"; profilePath: string | null }>> {
  if (!query.trim()) return [];
  const data = await tmdbFetch<{
    results: Array<{
      id: number;
      name: string;
      known_for_department: string;
      profile_path: string | null;
    }>
  }>("/search/person", { query });

  return data.results.map((p) => ({
    id: String(p.id),
    name: p.name,
    slug: makeSlug(p.name, p.id),
    kind: p.known_for_department === "Directing" ? "director" : "actor",
    profilePath: p.profile_path,
  }));
}

// --- DISCOVER (catalog sa filterima) ---

export interface DiscoverOptions {
  genreId?: number;          // TMDB genre id (npr. 878 za Sci-Fi)
  decade?: Decade;
  minRating?: number;
  durationCategory?: "short" | "medium" | "long";
  withCastId?: number;       // TMDB person id glumca
  withCrewId?: number;       // TMDB person id reditelja
  sortBy?: string;
  page?: number;
}

export async function discoverMovies(options: DiscoverOptions = {}): Promise<Movie[]> {
  const params: Record<string, string | number> = {
    sort_by: options.sortBy || "popularity.desc",
    page: options.page || 1,
    "vote_count.gte": 100,  // ignoriši filmove sa malo glasova
  };

  if (options.genreId) params.with_genres = options.genreId;
  if (options.minRating) params["vote_average.gte"] = options.minRating;

  if (options.decade) {
    const map: Record<Decade, [string, string]> = {
      "2020s": ["2020-01-01", "2029-12-31"],
      "2010s": ["2010-01-01", "2019-12-31"],
      "2000s": ["2000-01-01", "2009-12-31"],
      "1990s": ["1990-01-01", "1999-12-31"],
      "1980s": ["1980-01-01", "1989-12-31"],
      "1970s": ["1970-01-01", "1979-12-31"],
      "Older": ["1900-01-01", "1969-12-31"],
    };
    const [from, to] = map[options.decade];
    params["primary_release_date.gte"] = from;
    params["primary_release_date.lte"] = to;
  }

  if (options.durationCategory) {
    if (options.durationCategory === "short") {
      params["with_runtime.lte"] = 89;
    } else if (options.durationCategory === "medium") {
      params["with_runtime.gte"] = 90;
      params["with_runtime.lte"] = 150;
    } else {
      params["with_runtime.gte"] = 151;
    }
  }

  if (options.withCastId) params.with_cast = options.withCastId;
  if (options.withCrewId) params.with_crew = options.withCrewId;

  const data = await tmdbFetch<{ results: TmdbMovieListItem[] }>(
    "/discover/movie",
    params
  );
  return data.results.map(mapMovieListItem);
}

// --- PERSON (glumac/reditelj) ---

export async function getPersonBySlug(slug: string): Promise<{
  person: Actor | Director;
  movies: Movie[];
  kind: "actor" | "director";
} | null> {
  const id = getIdFromSlug(slug);
  if (!id || isNaN(id)) return null;

  try {
    // Detalji osobe + njeni filmovi (kredita)
    const [personData, creditsData] = await Promise.all([
      tmdbFetch<TmdbPersonDetails>(`/person/${id}`),
      tmdbFetch<TmdbPersonCredits>(`/person/${id}/movie_credits`),
    ]);

    const kind: "actor" | "director" =
      personData.known_for_department === "Directing" ? "director" : "actor";

    const person = mapPerson(personData, kind);

    // Filmovi — ako je glumac koristimo "cast", ako je reditelj koristimo "crew" (samo Director job)
    const rawMovies = kind === "actor"
      ? creditsData.cast
      : creditsData.crew.filter((c) => c.job === "Director");

    // Filtriraj filmove sa posterom i sortiraj po popularnosti (ocena × broj votova ~ proxy)
    const movies: Movie[] = rawMovies
      .filter((m) => m.poster_path && m.release_date)
      .sort((a, b) => b.vote_average - a.vote_average)
      .slice(0, 12)
      .map((m) => {
        const year = getYear(m.release_date);
        return {
          id: String(m.id),
          slug: makeSlug(m.title, m.id),
          title: m.title,
          shortDescription: m.overview
            ? m.overview.substring(0, 140) + (m.overview.length > 140 ? "..." : "")
            : "No description available.",
          description: m.overview || "",
          genre: getMainGenre(m.genre_ids),
          decade: getDecade(year),
          rating: m.vote_average,
          duration: 0,
          year,
          directorSlug: "",
          actorSlugs: [],
          posterPath: m.poster_path,
          backdropPath: m.backdrop_path,
        };
      });

    return { person, movies, kind };
  } catch (e) {
    console.error("Error fetching person:", e);
    return null;
  }
}

// --- POPULARNE OSOBE (za /actors i /directors listing) ---

export async function getPopularPeople(): Promise<Array<{
  person: Actor;
  kind: "actor" | "director";
}>> {
  const data = await tmdbFetch<{
    results: Array<{
      id: number;
      name: string;
      known_for_department: string;
      profile_path: string | null;
      known_for: Array<{ title?: string; name?: string }>;
    }>
  }>("/person/popular");

  return data.results.map((p) => {
    const kind: "actor" | "director" =
      p.known_for_department === "Directing" ? "director" : "actor";
    const knownForTitles = p.known_for
      .map((k) => k.title || k.name || "")
      .filter(Boolean)
      .slice(0, 3)
      .join(", ");

    const shortBio = knownForTitles
      ? `Known for: ${knownForTitles}`
      : `Popular ${kind}.`;

    return {
      person: {
        id: String(p.id),
        slug: makeSlug(p.name, p.id),
        name: p.name,
        birthYear: 0,
        nationality: "—",
        shortBio,
        bio: shortBio,
        profilePath: p.profile_path,
      },
      kind,
    };
  });
}

// --- GENRE LISTA (za filter dropdown) ---

export async function getGenres(): Promise<{ id: number; name: Genre }[]> {
  const data = await tmdbFetch<{ genres: { id: number; name: string }[] }>(
    "/genre/movie/list"
  );
  return data.genres
    .map((g) => ({
      id: g.id,
      name: GENRE_MAP[g.id] as Genre,
    }))
    .filter((g) => g.name);
}

// --- IMAGE HELPER ---

const IMAGE_BASE = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE || "https://image.tmdb.org/t/p";

// Veličine: w185 (mali), w342 (srednji), w500 (veliki), w780 (poster), original
export function tmdbImage(path: string | null, size: "w185" | "w342" | "w500" | "w780" | "original" = "w500"): string | null {
  if (!path) return null;
  return `${IMAGE_BASE}/${size}${path}`;
}
