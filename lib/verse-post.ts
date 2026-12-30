export type VerseLine = { number: string | null; text: string };

const REFERENCE = /^(?:[1-3]\s*)?[A-ZÀ-Ü][^\d[\]]{1,30}\d+\s*[:.,]\s*\d+[\d\s:.,;–-]*(?:\(?LSG\)?)?$/;
/** Début d'un passage numéroté ; l'église ouvre souvent un guillemet avant [1]. */
const NUMBERED = /^["“«]?\s*\[\d+\]/;

function isEndOfPassage(line: string) {
    return REFERENCE.test(line) || line === "LSG" || /^https?:\/\//.test(line);
}

/** Retire le guillemet ouvrant du passage, et le fermant s'il n'a pas d'ouvrant. */
function stripOuterQuotes(passage: string) {
    const text = passage.replace(/^["“«]\s*/, "");
    const count = (quotes: RegExp) => text.match(quotes)?.length ?? 0;
    const unmatched =
        (/”$/.test(text) && count(/”/g) > count(/“/g)) ||
        (/»$/.test(text) && count(/»/g) > count(/«/g)) ||
        (/"$/.test(text) && count(/"/g) % 2 === 1);
    return unmatched ? text.slice(0, -1).trimEnd() : text;
}

/**
 * Lit une publication « Verset calendaire ». Le passage peut tenir sur un ou
 * plusieurs versets, marqués [1], [2]…, chacun sur sa ligne ou à la suite,
 * ou être écrit sans numéro juste après la référence.
 */
export function parseVerseMessage(message: string) {
    const lines = message.split("\n").map((l) => l.trim()).filter(Boolean);

    const start = lines.findIndex((l) => NUMBERED.test(l));
    const referenceIndex = lines.findIndex((l) => REFERENCE.test(l));
    let passage: string[] = [];
    if (start >= 0) {
        const end = lines.findIndex((l, i) => i > start && isEndOfPassage(l));
        // Sans fin identifiable, on ne garde que les lignes numérotées : le reste peut être une salutation.
        passage = end > 0 ? lines.slice(start, end) : lines.slice(start).filter((l) => NUMBERED.test(l));
    } else if (referenceIndex >= 0) {
        // Sans numéro ni fin identifiable, on ne devine pas : le texte peut être une salutation.
        const end = lines.findIndex((l, i) => i > referenceIndex && isEndOfPassage(l));
        passage = end > 0 ? lines.slice(referenceIndex + 1, end) : [];
    }

    const verses: VerseLine[] = stripOuterQuotes(passage.join(" "))
        .split(/(?=\[\d+\])/)
        .map((part) => {
            const match = part.trim().match(/^\[(\d+)\]\s*([\s\S]*)$/);
            return match ? { number: match[1], text: match[2].trim() } : { number: null, text: part.trim() };
        })
        .filter((v) => v.text);

    const reference =
        lines[referenceIndex] ??
        lines.find((l) => !passage.includes(l) && /^[A-ZÀ-Ü]/.test(l) && !l.includes("VERSET") && !l.includes("Béni") && l !== "LSG") ??
        null;

    return {
        text: verses.map((v) => v.text).join(" ") || null,
        verses,
        reference,
        url: lines.find((l) => /^https:\/\/(www\.)?bible\.com\//.test(l)) ?? null,
    };
}
