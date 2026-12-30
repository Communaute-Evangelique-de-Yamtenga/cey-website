/** Référence seule sur sa ligne : « Job 33. 12-13 ». */
const REFERENCE_LINE = /^(?:[1-3]\s*)?[A-ZÀ-Ü][^\d()]{1,30}\d+\s*[.:]\s*\d+[\d\s.,:;–-]*$/;
/** Verset suivi de sa référence : « … (Hébreux 10. 23) ». */
const QUOTED_VERSE = /\([^()]*\d+\s*[.:]\s*\d+[^()]*\)\.?$/;
/** Fin de la date de l'en-tête, parfois rejetée à la ligne : « Octobre 2026 ». */
const DATE_LINE = /^(?:\d{1,2}\s+)?\p{L}+\s+\d{4}$/u;

/**
 * Lit une publication « Étude thématique » : un en-tête, un ou plusieurs
 * versets, le titre, puis le texte de l'étude.
 */
export function parseStudyMessage(message: string) {
    const lines = message.split("\n").map((l) => l.trim()).filter(Boolean);

    const studyVerses: string[] = [];
    let i = 1;
    while (i < lines.length) {
        if (DATE_LINE.test(lines[i])) {
            i += 1;
        } else if (QUOTED_VERSE.test(lines[i])) {
            studyVerses.push(lines[i]);
            i += 1;
        } else if (REFERENCE_LINE.test(lines[i + 1] ?? "")) {
            studyVerses.push(`${lines[i]} (${lines[i + 1]})`);
            i += 2;
        } else {
            break;
        }
    }

    const isSource = (l: string) => l.includes("editeurbpc.com");
    const title = lines[i] && !isSource(lines[i]) ? lines[i].replace(/^\*+|\*+$/g, "") : null;

    return {
        studyTitle: title,
        studyVerses,
        studyParagraphs: title ? lines.slice(i + 1).filter((l) => !isSource(l)) : [],
        studySource: lines.find(isSource) ?? null,
    };
}
