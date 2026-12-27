import { structures } from "@/lib/content/structures";

export const primaryNav = [
  { label: "Accueil", href: "/" },
  { label: "Événements", href: "/evenements" },
  { label: "Médias", href: "/medias" },
] as const;

export const structuresMenu = structures.map((s) => ({
  label: s.id,
  sub: s.full,
  href: `/structures/${s.slug}`,
}));

export const groupesMenu = [
  { label: "Cellule d'intercession", sub: "Prière & intercession", href: "/groupes#intercession" },
  { label: "Louange & adoration", sub: "5 chorales et groupes", href: "/groupes#louange" },
  { label: "Action sociale", sub: "Solidarité & entraide", href: "/groupes#action-sociale" },
];
