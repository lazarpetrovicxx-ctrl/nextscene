import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Konfiguracija za <Image /> komponentu — koji domeni su dozvoljeni za slike.
  // Bez ove dozvole, Next.js odbija slike sa eksternih domena iz bezbednosnih razloga.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "image.tmdb.org",
        pathname: "/t/p/**",  // sve putanje koje počinju sa /t/p/ (TMDB slike)
      },
    ],
  },
};

export default nextConfig;
