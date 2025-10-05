import type { Metadata } from "next";
import { Inter, Press_Start_2P } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/lib/providers/query-provider";
import { ToastProvider } from "@/lib/contexts/toast-context";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const pressStart2P = Press_Start_2P({
  weight: "400",
  variable: "--font-pixel",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pokédex - Digital Encyclopedia",
  description: "Explore the world of Pokémon with this interactive Pokédex. Search, browse, and discover detailed information about all Pokémon using the PokeAPI.",
  keywords: ["pokemon", "pokedex", "pokémon", "pokeapi", "pokemon database"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${pressStart2P.variable} antialiased`}>
        <QueryProvider>
          <ToastProvider>
            {children}
          </ToastProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
