import { structures as defaults } from "@/lib/content/structures";
import type { createClient } from "@/lib/supabase/server";

type Supabase = Awaited<ReturnType<typeof createClient>>;

export type StructureSummary = {
  slug: string;
  sigle: string;
  name: string;
  audience: string | null;
  schedule: string | null;
  description: string | null;
  mission: string | null;
  photo: string | null;
  boardPhoto: string | null;
};

const MONTHS = ["jan", "fev", "mar", "avr", "mai", "juin", "juil", "aou", "sep", "oct", "nov", "dec"];

/** Texte saisi dans le tableau de bord, ou null s'il est vide ou encore « à compléter ». */
export function filled(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return !text || /à (compléter|préciser|renseigner)/i.test(text) ? null : text;
}

/**
 * Vrai si le texte contient une date complète (« Sam 15 sep 2026 ») déjà passée.
 * Sans jour, mois et année, on ne conclut rien : « Chaque samedi » reste à venir.
 */
export function isPastDate(value: unknown, now = new Date()): boolean {
  if (typeof value !== "string") return false;
  const text = value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const dates = [...text.matchAll(/(\d{1,2})(?:er)?\s+([a-z]{3,})\.?\s+(\d{4})(?!\d)/g)].flatMap((m) => {
    const month = MONTHS.findIndex((name) => m[2].startsWith(name));
    return month < 0 ? [] : [Date.UTC(Number(m[3]), month, Number(m[1]) + 1)];
  });
  return dates.length > 0 && Math.max(...dates) <= now.getTime();
}

type Row = Record<string, unknown> & { slug: string };

function toSummary(row: Row): StructureSummary {
  const base = defaults.find((s) => s.slug === row.slug);
  const schedule = filled(row.rendez_vous);
  const sigle = filled(row.id_sigle) ?? base?.id ?? row.slug.toUpperCase();
  return {
    slug: row.slug,
    sigle,
    name: filled(row.full_name) ?? base?.full ?? sigle,
    audience: filled(row.public_cible) ?? filled(base?.publicCible),
    schedule: isPastDate(schedule) ? null : schedule,
    description: filled(row.description) ?? filled(base?.description),
    mission: filled(row.mission) ?? filled(base?.mission),
    photo: filled(row.photo_principale),
    boardPhoto: filled(row.photo_bureau),
  };
}

/** Les structures de la base, dans l'ordre du menu ; les textes manquants viennent du contenu par défaut. */
export async function getStructures(supabase: Supabase): Promise<StructureSummary[]> {
  const { data, error } = await supabase.from("structures").select("*").order("id_sigle");
  if (error) console.error("[structures]:", error.message);
  const rank = (slug: string) => {
    const index = defaults.findIndex((s) => s.slug === slug);
    return index < 0 ? defaults.length : index;
  };
  return ((data ?? []) as Row[]).map(toSummary).sort((a, b) => rank(a.slug) - rank(b.slug));
}
