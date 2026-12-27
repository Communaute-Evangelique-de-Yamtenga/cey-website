import type { Metadata } from "next";
import { Outfit, Poppins, Space_Grotesk } from "next/font/google";
import { LiveProvider } from "@/components/layout/LiveContext";
import { TopBar } from "@/components/layout/TopBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "./globals.css";

// Titres
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });

// Textes
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

// Dates, heures et chiffres
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Communauté Évangélique de Yamtenga — Assemblées de Dieu",
    template: "%s · Communauté Évangélique de Yamtenga",
  },
  description:
    "Église des Assemblées de Dieu à Yamtenga, Ouagadougou. Cultes, événements, structures, groupes et projet de construction du nouveau temple.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${outfit.variable} ${poppins.variable} ${spaceGrotesk.variable}`}>
      <body className="flex min-h-screen flex-col bg-paper font-sans text-ink antialiased">
        <LiveProvider>
          <TopBar />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </LiveProvider>
      </body>
    </html>
  );
}
