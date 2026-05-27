// =================================================================
// LAYOUT - sa Inter i Bricolage Grotesque fontovima
// =================================================================
//
// next/font/google automatski preuzima i optimizuje Google fontove.
// Učitavaju se BEZ network poziva u runtime - server hostuje fontove sam.

import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

// Inter za body tekst - moderan, čist, dobro čitljiv
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Bricolage Grotesque za naslove - moderan, sa karakterom, filmski feeling
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NextScene - Discover Cinema",
  description: "Discover thousands of films, actors, and directors. Powered by TMDB.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${bricolage.variable}`}>
      <body className="layout">
        <Header />
        <main className="layout-main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
