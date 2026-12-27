export type VerseLine = { number: string | null; text: string };

const REFERENCE = /^(?:[1-3]\s*)?[A-ZÀ-Ü][^\d[\]]{1,30}\d+\s*[:.,]\s*\d+[\d\s:.,;–-]*(?:\(?LSG\)?)?$/;

function isEndOfPassage(line: string) {
    return REFERENCE.test(line) || line === "LSG" || /^https?:\/\//.test(line);
}

/**
 * Lit une publication « Verset calendaire ». Le passage peut tenir sur un ou
 * plusieurs versets, marqués [1], [2]…, chacun sur sa ligne ou à la suite.
 */
export function parseVerseMessage(message: string) {
    const lines = message.split("\n").map((l) => l.trim()).filter(Boolean);

    const start = lines.findIndex((l) => l.startsWith("["));
    let passage: string[] = [];
    if (start >= 0) {
        const end = lines.findIndex((l, i) => i > start && isEndOfPassage(l));
        // Sans fin identifiable, on ne garde que les lignes numérotées : le reste peut être une salutation.
        passage = end > 0 ? lines.slice(start, end) : lines.slice(start).filter((l) => l.startsWith("["));
    }

    const verses: VerseLine[] = passage
        .join(" ")
        .split(/(?=\[\d+\])/)
        .map((part) => {
            const match = part.trim().match(/^\[(\d+)\]\s*([\s\S]*)$/);
            return match ? { number: match[1], text: match[2].trim() } : { number: null, text: part.trim() };
        })
        .filter((v) => v.text);

    const reference =
        lines.find((l) => REFERENCE.test(l)) ??
        lines.find((l) => !passage.includes(l) && /^[A-ZÀ-Ü]/.test(l) && !l.includes("VERSET") && !l.includes("Béni") && l !== "LSG") ??
        null;

    return {
        text: verses.map((v) => v.text).join(" ") || null,
        verses,
        reference,
        url: lines.find((l) => l.startsWith("https://bible.com")) ?? null,
    };
}
