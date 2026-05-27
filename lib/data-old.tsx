// =================================================================
// TYPES
// =================================================================

export type Genre =
  | "Action"
  | "Drama"
  | "Comedy"
  | "Sci-Fi"
  | "Thriller"
  | "Crime"
  | "Romance"
  | "Biography";

export type Decade =
  | "2020s"
  | "2010s"
  | "2000s"
  | "1990s"
  | "1980s"
  | "Older";

export interface Movie {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  genre: Genre;
  decade: Decade;
  rating: number;        // 1.0 - 10.0
  duration: number;      // in minutes
  year: number;
  directorSlug: string;
  actorSlugs: string[];  // 1-3 main actors per movie
}

export interface Actor {
  id: string;
  slug: string;
  name: string;
  birthYear: number;
  nationality: string;
  shortBio: string;
  bio: string;
}

export interface Director {
  id: string;
  slug: string;
  name: string;
  birthYear: number;
  nationality: string;
  shortBio: string;
  bio: string;
}

// =================================================================
// DIRECTORS (8)
// =================================================================

export const directors: Director[] = [
  {
    id: "d1",
    slug: "christopher-nolan",
    name: "Christopher Nolan",
    birthYear: 1970,
    nationality: "British-American",
    shortBio: "Director known for complex narratives and practical effects.",
    bio: "Christopher Nolan is one of the most influential contemporary directors, known for films that combine high budgets with complex philosophical themes. His films often explore time, identity, and moral dilemmas.",
  },
  {
    id: "d2",
    slug: "quentin-tarantino",
    name: "Quentin Tarantino",
    birthYear: 1963,
    nationality: "American",
    shortBio: "Director recognized for stylized violence and non-linear narratives.",
    bio: "Quentin Tarantino is an American director and screenwriter. His films are characterized by non-linear storytelling, stylized violence, long dialogues, and eclectic soundtracks.",
  },
  {
    id: "d3",
    slug: "martin-scorsese",
    name: "Martin Scorsese",
    birthYear: 1942,
    nationality: "American",
    shortBio: "Master of gangster films and character dramas.",
    bio: "Martin Scorsese is one of the most influential American directors of all time. His body of work includes cult gangster films, biographies, and dramas that explore moral ambiguities.",
  },
  {
    id: "d4",
    slug: "steven-spielberg",
    name: "Steven Spielberg",
    birthYear: 1946,
    nationality: "American",
    shortBio: "The most influential blockbuster director of the modern era.",
    bio: "Steven Spielberg defined the modern blockbuster and brought emotional depth to genre films. His work spans adventure, science fiction, war dramas, and historical films.",
  },
  {
    id: "d5",
    slug: "denis-villeneuve",
    name: "Denis Villeneuve",
    birthYear: 1967,
    nationality: "Canadian",
    shortBio: "Director known for atmospheric and visually striking science fiction.",
    bio: "Denis Villeneuve is a Canadian director whose films combine philosophical themes with exceptional visual aesthetics. He has become one of today's most respected science fiction directors.",
  },
  {
    id: "d6",
    slug: "david-fincher",
    name: "David Fincher",
    birthYear: 1962,
    nationality: "American",
    shortBio: "Director of dark, precisely crafted thrillers.",
    bio: "David Fincher is known for his perfectionist approach and dark atmosphere. His films often explore obsession, identity, and technology through a precise visual style.",
  },
  {
    id: "d7",
    slug: "damien-chazelle",
    name: "Damien Chazelle",
    birthYear: 1985,
    nationality: "American",
    shortBio: "Young director known for musical and ambitious films.",
    bio: "Damien Chazelle became one of the youngest Oscar winners for directing. His films often explore ambition, sacrifice, and art through musical and visual expression.",
  },
  {
    id: "d8",
    slug: "todd-phillips",
    name: "Todd Phillips",
    birthYear: 1970,
    nationality: "American",
    shortBio: "Director who transitioned from comedy to dark character dramas.",
    bio: "Todd Phillips began his career in comedy, then successfully shifted to character-driven dramas and comic book adaptations with a more mature, darker tone.",
  },
];

// =================================================================
// ACTORS (15)
// =================================================================

export const actors: Actor[] = [
  {
    id: "a1",
    slug: "leonardo-dicaprio",
    name: "Leonardo DiCaprio",
    birthYear: 1974,
    nationality: "American",
    shortBio: "One of the most respected actors of his generation.",
    bio: "Leonardo DiCaprio was nominated for an Oscar multiple times before finally winning in 2016 for The Revenant. Known for his collaborations with Scorsese and Nolan, and for his environmental activism.",
  },
  {
    id: "a2",
    slug: "robert-de-niro",
    name: "Robert De Niro",
    birthYear: 1943,
    nationality: "American",
    shortBio: "Hollywood acting legend and longtime Scorsese collaborator.",
    bio: "Robert De Niro is a two-time Oscar winner and one of the most recognizable acting icons. His method acting defined an entire generation of actors.",
  },
  {
    id: "a3",
    slug: "brad-pitt",
    name: "Brad Pitt",
    birthYear: 1963,
    nationality: "American",
    shortBio: "Hollywood star and Oscar winner.",
    bio: "Brad Pitt is one of the most well-known actors of his generation. Beyond acting, he is also active as a producer through his company Plan B Entertainment.",
  },
  {
    id: "a4",
    slug: "tom-hanks",
    name: "Tom Hanks",
    birthYear: 1956,
    nationality: "American",
    shortBio: "Back-to-back Oscar winner and one of the most beloved actors.",
    bio: "Tom Hanks is known for his roles in dramas and biographies. He won two consecutive Oscars for Philadelphia and Forrest Gump.",
  },
  {
    id: "a5",
    slug: "al-pacino",
    name: "Al Pacino",
    birthYear: 1940,
    nationality: "American",
    shortBio: "Icon of American method acting.",
    bio: "Al Pacino is one of the most significant actors of the 1970s Hollywood era. He is best known for his role as Michael Corleone in The Godfather trilogy.",
  },
  {
    id: "a6",
    slug: "christian-bale",
    name: "Christian Bale",
    birthYear: 1974,
    nationality: "Welsh",
    shortBio: "Actor known for extreme physical transformations.",
    bio: "Christian Bale is known for his commitment to roles and extreme weight changes. He won an Oscar for The Fighter and played the iconic role of Batman in Nolan's trilogy.",
  },
  {
    id: "a7",
    slug: "samuel-l-jackson",
    name: "Samuel L. Jackson",
    birthYear: 1948,
    nationality: "American",
    shortBio: "One of the most prolific actors in film history.",
    bio: "Samuel L. Jackson is one of the highest-grossing actors of all time. He often collaborates with Tarantino and is a key part of the Marvel Cinematic Universe.",
  },
  {
    id: "a8",
    slug: "uma-thurman",
    name: "Uma Thurman",
    birthYear: 1970,
    nationality: "American",
    shortBio: "Tarantino's muse and action icon.",
    bio: "Uma Thurman rose to fame through Tarantino's films Pulp Fiction and Kill Bill. Her Beatrix Kiddo is one of the most iconic action heroines in cinema.",
  },
  {
    id: "a9",
    slug: "anne-hathaway",
    name: "Anne Hathaway",
    birthYear: 1982,
    nationality: "American",
    shortBio: "Actress of wide genre versatility.",
    bio: "Anne Hathaway won an Oscar for Les Misérables. Her career spans comedies, dramas, science fiction, and musicals.",
  },
  {
    id: "a10",
    slug: "margot-robbie",
    name: "Margot Robbie",
    birthYear: 1990,
    nationality: "Australian",
    shortBio: "Producer and one of the leading actresses of the new generation.",
    bio: "Margot Robbie is an Australian actress who rose to fame in The Wolf of Wall Street. Through her production company LuckyChap Entertainment, she champions female-led films.",
  },
  {
    id: "a11",
    slug: "joaquin-phoenix",
    name: "Joaquin Phoenix",
    birthYear: 1974,
    nationality: "American",
    shortBio: "Actor known for intense, transformative roles.",
    bio: "Joaquin Phoenix won an Oscar for Joker. He is known for his commitment to roles and his choice of complex, often dark characters.",
  },
  {
    id: "a12",
    slug: "cillian-murphy",
    name: "Cillian Murphy",
    birthYear: 1976,
    nationality: "Irish",
    shortBio: "Irish actor, Oscar winner for Oppenheimer.",
    bio: "Cillian Murphy is a longtime Nolan collaborator and star of the Peaky Blinders series. In 2024, he won an Oscar for his role as Robert Oppenheimer.",
  },
  {
    id: "a13",
    slug: "matthew-mcconaughey",
    name: "Matthew McConaughey",
    birthYear: 1969,
    nationality: "American",
    shortBio: "Texan charmer and Oscar winner.",
    bio: "Matthew McConaughey experienced a professional transformation (known as the McConaissance), moving from romantic comedies to prestige dramas. He won an Oscar for Dallas Buyers Club.",
  },
  {
    id: "a14",
    slug: "ryan-gosling",
    name: "Ryan Gosling",
    birthYear: 1980,
    nationality: "Canadian",
    shortBio: "Canadian actor with cult status.",
    bio: "Ryan Gosling rose to fame through independent films like Drive, then achieved mainstream success with La La Land, Blade Runner 2049, and Barbie.",
  },
  {
    id: "a15",
    slug: "timothee-chalamet",
    name: "Timothée Chalamet",
    birthYear: 1995,
    nationality: "American-French",
    shortBio: "Young star of the new generation of actors.",
    bio: "Timothée Chalamet became one of the most sought-after young actors after Call Me by Your Name. He is the lead in Villeneuve's Dune and a face of the new generation of auteur films.",
  },
];

// =================================================================
// MOVIES (20)
// =================================================================

export const movies: Movie[] = [
  {
    id: "m1",
    slug: "inception",
    title: "Inception",
    shortDescription: "A thief who steals secrets through dream-sharing technology gets a chance at redemption.",
    description: "Dom Cobb is a skilled thief, the best in the dangerous art of extraction: stealing valuable secrets from deep within the subconscious during the dream state. Cobb is given a chance at redemption if he can do the opposite — plant an idea in someone's mind.",
    genre: "Sci-Fi",
    decade: "2010s",
    rating: 8.8,
    duration: 148,
    year: 2010,
    directorSlug: "christopher-nolan",
    actorSlugs: ["leonardo-dicaprio"],
  },
  {
    id: "m2",
    slug: "interstellar",
    title: "Interstellar",
    shortDescription: "A team of explorers travel through a wormhole in search of a new home for humanity.",
    description: "In a future where Earth is dying, former NASA pilot Cooper leads a mission through a wormhole near Saturn in search of a planet that can support human life.",
    genre: "Sci-Fi",
    decade: "2010s",
    rating: 8.7,
    duration: 169,
    year: 2014,
    directorSlug: "christopher-nolan",
    actorSlugs: ["matthew-mcconaughey", "anne-hathaway"],
  },
  {
    id: "m3",
    slug: "the-dark-knight",
    title: "The Dark Knight",
    shortDescription: "Batman faces the chaotic genius known as the Joker.",
    description: "When the Joker unleashes a wave of chaos and destruction on Gotham City, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    genre: "Action",
    decade: "2000s",
    rating: 9.0,
    duration: 152,
    year: 2008,
    directorSlug: "christopher-nolan",
    actorSlugs: ["christian-bale"],
  },
  {
    id: "m4",
    slug: "oppenheimer",
    title: "Oppenheimer",
    shortDescription: "The story of the man who led the Manhattan Project.",
    description: "A biographical drama about the life of J. Robert Oppenheimer, the physicist who led the development of the first atomic bomb, and the moral consequences of that work.",
    genre: "Biography",
    decade: "2020s",
    rating: 8.3,
    duration: 180,
    year: 2023,
    directorSlug: "christopher-nolan",
    actorSlugs: ["cillian-murphy"],
  },
  {
    id: "m5",
    slug: "dunkirk",
    title: "Dunkirk",
    shortDescription: "British soldiers desperately try to escape from a French beach.",
    description: "During World War II, thousands of British and Allied soldiers are surrounded on the beach of Dunkirk as German forces advance. The film follows the evacuation from three perspectives: land, sea, and air.",
    genre: "Drama",
    decade: "2010s",
    rating: 7.8,
    duration: 106,
    year: 2017,
    directorSlug: "christopher-nolan",
    actorSlugs: ["cillian-murphy"],
  },
  {
    id: "m6",
    slug: "pulp-fiction",
    title: "Pulp Fiction",
    shortDescription: "Interwoven stories of gangsters, a boxer, and a pair of robbers.",
    description: "The lives of two mob hitmen, a boxer, a gangster's wife, and a pair of diner bandits intertwine in four tales of violence and redemption in Los Angeles.",
    genre: "Crime",
    decade: "1990s",
    rating: 8.9,
    duration: 154,
    year: 1994,
    directorSlug: "quentin-tarantino",
    actorSlugs: ["uma-thurman", "samuel-l-jackson"],
  },
  {
    id: "m7",
    slug: "kill-bill-vol-1",
    title: "Kill Bill: Vol. 1",
    shortDescription: "A former assassin seeks revenge against the people who betrayed her.",
    description: "A former assassin known as The Bride wakes up from a four-year coma and embarks on a bloody quest for revenge against the team of killers who betrayed her on her wedding day.",
    genre: "Action",
    decade: "2000s",
    rating: 8.2,
    duration: 111,
    year: 2003,
    directorSlug: "quentin-tarantino",
    actorSlugs: ["uma-thurman"],
  },
  {
    id: "m8",
    slug: "once-upon-a-time-in-hollywood",
    title: "Once Upon a Time in Hollywood",
    shortDescription: "A faded actor and his stunt double navigate 1969 Hollywood.",
    description: "Former TV western actor Rick Dalton and his longtime stunt double Cliff Booth navigate a changing industry in 1969 Los Angeles, on the eve of the infamous Manson murders.",
    genre: "Drama",
    decade: "2010s",
    rating: 7.6,
    duration: 161,
    year: 2019,
    directorSlug: "quentin-tarantino",
    actorSlugs: ["leonardo-dicaprio", "brad-pitt"],
  },
  {
    id: "m9",
    slug: "the-wolf-of-wall-street",
    title: "The Wolf of Wall Street",
    shortDescription: "The rise and fall of a corrupt Wall Street broker.",
    description: "Based on the true story of Jordan Belfort, from his rise to wealth and power on Wall Street to his fall, which involved crime, corruption, and the federal government.",
    genre: "Biography",
    decade: "2010s",
    rating: 8.2,
    duration: 180,
    year: 2013,
    directorSlug: "martin-scorsese",
    actorSlugs: ["leonardo-dicaprio", "margot-robbie"],
  },
  {
    id: "m10",
    slug: "goodfellas",
    title: "Goodfellas",
    shortDescription: "The rise and fall of a young man in the Italian mafia.",
    description: "The story follows Henry Hill, his friends Tommy DeVito and Jimmy Conway, and their rise and fall in the New York mob across three decades.",
    genre: "Crime",
    decade: "1990s",
    rating: 8.7,
    duration: 146,
    year: 1990,
    directorSlug: "martin-scorsese",
    actorSlugs: ["robert-de-niro"],
  },
  {
    id: "m11",
    slug: "the-irishman",
    title: "The Irishman",
    shortDescription: "An aging mob hitman reflects on his career and the murder of Jimmy Hoffa.",
    description: "An aging war veteran, Frank Sheeran, looks back at his life and uneasy days as a hitman working for the mafia, as well as his involvement in the disappearance of legendary union leader Jimmy Hoffa.",
    genre: "Crime",
    decade: "2010s",
    rating: 7.8,
    duration: 209,
    year: 2019,
    directorSlug: "martin-scorsese",
    actorSlugs: ["robert-de-niro", "al-pacino"],
  },
  {
    id: "m12",
    slug: "killers-of-the-flower-moon",
    title: "Killers of the Flower Moon",
    shortDescription: "A series of mysterious murders in the 1920s Osage community.",
    description: "Based on a true story, when oil is discovered on Osage Native land in the 1920s, a series of mysterious murders forces the FBI to take over the investigation, uncovering a conspiracy of greater weight.",
    genre: "Crime",
    decade: "2020s",
    rating: 7.6,
    duration: 206,
    year: 2023,
    directorSlug: "martin-scorsese",
    actorSlugs: ["leonardo-dicaprio", "robert-de-niro"],
  },
  {
    id: "m13",
    slug: "catch-me-if-you-can",
    title: "Catch Me If You Can",
    shortDescription: "A young con artist and the FBI agent who chases him across the world.",
    description: "The true story of Frank Abagnale Jr., who, before his 19th birthday, successfully posed as a Pan Am pilot, a doctor, and a Louisiana parish prosecutor, swindling millions of dollars.",
    genre: "Biography",
    decade: "2000s",
    rating: 8.1,
    duration: 141,
    year: 2002,
    directorSlug: "steven-spielberg",
    actorSlugs: ["leonardo-dicaprio", "tom-hanks"],
  },
  {
    id: "m14",
    slug: "saving-private-ryan",
    title: "Saving Private Ryan",
    shortDescription: "A team of US soldiers goes on a dangerous mission to rescue a single soldier.",
    description: "After the Normandy landings, a group of American soldiers goes behind enemy lines to retrieve a paratrooper whose brothers have been killed in action.",
    genre: "Drama",
    decade: "1990s",
    rating: 8.6,
    duration: 169,
    year: 1998,
    directorSlug: "steven-spielberg",
    actorSlugs: ["tom-hanks"],
  },
  {
    id: "m15",
    slug: "dune",
    title: "Dune",
    shortDescription: "A young nobleman fights for the fate of the galaxy.",
    description: "Young Paul Atreides travels to the most dangerous planet in the universe to ensure the future of his family and people. As evil contenders work to spark conflict over the world's most precious resource, only those who can conquer their fear will survive.",
    genre: "Sci-Fi",
    decade: "2020s",
    rating: 8.0,
    duration: 155,
    year: 2021,
    directorSlug: "denis-villeneuve",
    actorSlugs: ["timothee-chalamet"],
  },
  {
    id: "m16",
    slug: "blade-runner-2049",
    title: "Blade Runner 2049",
    shortDescription: "A young blade runner discovers a long-buried secret.",
    description: "Young blade runner K uncovers a long-buried secret that leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for 30 years.",
    genre: "Sci-Fi",
    decade: "2010s",
    rating: 8.0,
    duration: 164,
    year: 2017,
    directorSlug: "denis-villeneuve",
    actorSlugs: ["ryan-gosling"],
  },
  {
    id: "m17",
    slug: "fight-club",
    title: "Fight Club",
    shortDescription: "An insomniac office worker forms an underground fight club.",
    description: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into something much, much more.",
    genre: "Drama",
    decade: "1990s",
    rating: 8.8,
    duration: 139,
    year: 1999,
    directorSlug: "david-fincher",
    actorSlugs: ["brad-pitt"],
  },
  {
    id: "m18",
    slug: "la-la-land",
    title: "La La Land",
    shortDescription: "A jazz pianist and an actress fall in love in modern Los Angeles.",
    description: "Sebastian, a jazz pianist, and Mia, an aspiring actress, fall in love in modern Los Angeles. As they pursue their career dreams, their love story faces unexpected obstacles.",
    genre: "Romance",
    decade: "2010s",
    rating: 8.0,
    duration: 128,
    year: 2016,
    directorSlug: "damien-chazelle",
    actorSlugs: ["ryan-gosling"],
  },
  {
    id: "m19",
    slug: "babylon",
    title: "Babylon",
    shortDescription: "1920s Hollywood: excess, ambition, and the death of silent film.",
    description: "A tale of outsized ambition and outrageous excess that traces the rise and fall of several characters during an era of unbridled decadence in early Hollywood, marking the end of the silent film era and the dawn of sound.",
    genre: "Drama",
    decade: "2020s",
    rating: 7.2,
    duration: 189,
    year: 2022,
    directorSlug: "damien-chazelle",
    actorSlugs: ["brad-pitt", "margot-robbie"],
  },
  {
    id: "m20",
    slug: "joker",
    title: "Joker",
    shortDescription: "A mentally ill comedian becomes Gotham City's legendary villain.",
    description: "Arthur Fleck, a failed stand-up comedian, embarks on a journey that leads him into society's downward spiral of revolution and bloody crime. This path results in his transformation into the iconic Joker.",
    genre: "Crime",
    decade: "2010s",
    rating: 8.4,
    duration: 122,
    year: 2019,
    directorSlug: "todd-phillips",
    actorSlugs: ["joaquin-phoenix"],
  },
];

// =================================================================
// HELPER FUNCTIONS
// =================================================================

// --- MOVIES ---

export function getAllMovies(): Movie[] {
  return movies;
}

export function getMovieBySlug(slug: string): Movie | undefined {
  return movies.find((m) => m.slug === slug);
}

export function getMoviesByDirectorSlug(directorSlug: string): Movie[] {
  return movies.filter((m) => m.directorSlug === directorSlug);
}

export function getMoviesByActorSlug(actorSlug: string): Movie[] {
  return movies.filter((m) => m.actorSlugs.includes(actorSlug));
}

export function getTopRatedMovies(limit: number = 3): Movie[] {
  return [...movies]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

// --- ACTORS ---

export function getAllActors(): Actor[] {
  return actors;
}

export function getActorBySlug(slug: string): Actor | undefined {
  return actors.find((a) => a.slug === slug);
}

// --- DIRECTORS ---

export function getAllDirectors(): Director[] {
  return directors;
}

export function getDirectorBySlug(slug: string): Director | undefined {
  return directors.find((d) => d.slug === slug);
}

// --- FILTERS (return option lists for dropdowns) ---

export function getMovieGenres(): Genre[] {
  const genres = new Set(movies.map((m) => m.genre));
  return Array.from(genres).sort();
}

export function getMovieDecades(): Decade[] {
  const order: Decade[] = ["2020s", "2010s", "2000s", "1990s", "1980s", "Older"];
  const present = new Set(movies.map((m) => m.decade));
  return order.filter((d) => present.has(d));
}
