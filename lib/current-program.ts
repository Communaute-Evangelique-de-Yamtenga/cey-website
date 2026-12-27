import type { ProgramItem } from "@/lib/types";

export type CurrentProgram = ProgramItem & {
    id: string;
    /** Heure de fin annoncée (« 10h00 »), absente si le programme n'en indique pas. */
    endsAt: string | null;
};

type Slot = { start: number; end: number; endsAt: string | null };

const WEEKDAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const DAY_MS = 86_400_000;
const DAY_MINUTES = 24 * 60;
/** Durée retenue quand seule l'heure de début est connue (« À partir de 9h30 »). */
const DEFAULT_DURATION = 120;

const normalize = (value: string) =>
    value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();

function parseWeekdays(day: string): number[] {
    if (/tous les jours|chaque jour|quotidien/.test(day)) return [0, 1, 2, 3, 4, 5, 6];

    const names = WEEKDAYS.join("|");
    const range = day.match(new RegExp(`(${names})s?\\s*(?:au|a|-|–|—)\\s*(${names})`));
    if (range) {
        const from = WEEKDAYS.indexOf(range[1]);
        const length = (WEEKDAYS.indexOf(range[2]) - from + 7) % 7;
        return Array.from({ length: length + 1 }, (_, i) => (from + i) % 7);
    }
    return WEEKDAYS.flatMap((name, index) => (day.includes(name) ? [index] : []));
}

/** Rang dans le mois : 1 à 4, -1 pour « dernier », null si c'est chaque semaine. */
function parseMonthlyRank(day: string): number | null {
    if (/\bdernier/.test(day)) return -1;
    if (/\b1 ?er\b|\bpremier/.test(day)) return 1;
    if (/\b2 ?(?:e|eme|nd)\b|\bdeuxieme|\bsecond/.test(day)) return 2;
    if (/\b3 ?(?:e|eme)\b|\btroisieme/.test(day)) return 3;
    if (/\b4 ?(?:e|eme)\b|\bquatrieme/.test(day)) return 4;
    return null;
}

function parseSlots(hours: string): Slot[] {
    const times = [...normalize(hours).matchAll(/(\d{1,2}) ?(?:h|:) ?(\d{2})?/g)]
        .map((m) => ({ minutes: Number(m[1]) * 60 + Number(m[2] ?? 0), label: `${m[1].padStart(2, "0")}h${m[2] ?? "00"}` }))
        .filter((t) => t.minutes <= DAY_MINUTES);

    const slots: Slot[] = [];
    for (let i = 0; i < times.length; i += 2) {
        const start = times[i].minutes;
        const last = times[i + 1];
        if (!last) slots.push({ start, end: start + DEFAULT_DURATION, endsAt: null });
        // Une fin avant le début signifie que le programme passe minuit (veillée).
        else slots.push({ start, end: last.minutes > start ? last.minutes : last.minutes + DAY_MINUTES, endsAt: last.label });
    }
    return slots;
}

function happensOn(item: ProgramItem, date: Date): { slots: Slot[]; monthly: boolean } | null {
    const day = normalize(item.day);
    if (!parseWeekdays(day).includes(date.getUTCDay())) return null;

    const rank = parseMonthlyRank(day);
    if (rank !== null) {
        const dayOfMonth = date.getUTCDate();
        const matches = rank === -1
            ? new Date(date.getTime() + 7 * DAY_MS).getUTCMonth() !== date.getUTCMonth()
            : Math.ceil(dayOfMonth / 7) === rank;
        if (!matches) return null;
    }
    return { slots: parseSlots(item.hours), monthly: rank !== null };
}

/**
 * Programmes en cours à l'instant donné. Le Burkina Faso est à l'heure UTC
 * toute l'année : les heures UTC sont donc celles de Ouagadougou.
 */
export function findCurrentPrograms(items: (ProgramItem & { id: string })[], now = new Date()): CurrentProgram[] {
    const minutes = now.getUTCHours() * 60 + now.getUTCMinutes();
    const current: CurrentProgram[] = [];

    // La veille compte aussi, pour les programmes qui passent minuit.
    for (const daysAgo of [0, 1]) {
        const date = new Date(now.getTime() - daysAgo * DAY_MS);
        const clock = minutes + daysAgo * DAY_MINUTES;
        const planned = items.flatMap((item) => {
            const found = happensOn(item, date);
            return found ? [{ item, ...found }] : [];
        });
        const special = planned.filter((p) => p.monthly).flatMap((p) => p.slots);

        for (const { item, slots, monthly } of planned) {
            // Un rendez-vous mensuel remplace l'hebdomadaire sur le même créneau
            // (culte en commun du 1er dimanche à la place des cultes habituels).
            const replaced = !monthly && slots.some((s) => special.some((x) => s.start < x.end && x.start < s.end));
            const slot = slots.find((s) => clock >= s.start && clock < s.end);
            if (!replaced && slot && !current.some((c) => c.id === item.id)) {
                current.push({ id: item.id, day: item.day, title: item.title, hours: item.hours, endsAt: slot.endsAt });
            }
        }
    }
    return current;
}
