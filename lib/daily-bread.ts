import { parseStudyMessage } from "@/lib/study-post";
import { parseVerseMessage } from "@/lib/verse-post";

type FacebookPost = {
    message?: string;
    created_time?: string;
    attachments?: { data: { media?: { image?: { src: string } } }[] };
};

/** Les vidéos et événements s'intercalent : 25 publications (valeur par défaut) ne suffisent pas. */
const POSTS_LIMIT = 100;

async function fetchPosts(): Promise<FacebookPost[]> {
    const token = process.env.FACEBOOK_ACCESS_TOKEN;
    const pageId = process.env.FACEBOOK_PAGE_ID;
    if (!token || !pageId) {
        console.error("[pain quotidien] configuration Facebook absente");
        return [];
    }

    try {
        const url = `https://graph.facebook.com/${pageId}/posts?fields=message,created_time,attachments{media}&limit=${POSTS_LIMIT}&access_token=${token}`;
        const res = await fetch(url, { next: { revalidate: 60 }, signal: AbortSignal.timeout(10_000) });
        const body = await res.json();
        if (!Array.isArray(body.data)) {
            console.error("[pain quotidien] réponse Facebook refusée, code", body.error?.code ?? res.status);
            return [];
        }
        return body.data;
    } catch (error) {
        // Le nom seul : le message pourrait contenir l'adresse, donc la clé.
        console.error("[pain quotidien] Facebook injoignable :", error instanceof Error ? error.name : "erreur inconnue");
        return [];
    }
}

/**
 * Dernières publications « Verset calendaire », « Étude thématique » et
 * « Guide annuel » de la page Facebook, avec leur vraie date. Aucun contenu de
 * secours : ce qui n'est pas publié vaut null, et l'accueil ne l'affiche pas.
 */
export async function getDailyBread() {
    const posts = await fetchPosts();
    const latest = (label: string) => posts.find((p) => p.message?.toLowerCase().includes(label));

    const versePost = latest("verset calendaire");
    const studyPost = latest("étude thématique");
    const guidePost = latest("guide annuel");
    const guideLines = guidePost?.message?.split("\n").map((l) => l.trim()).filter(Boolean) ?? [];

    return {
        ...parseVerseMessage(versePost?.message ?? ""),
        image: versePost?.attachments?.data?.[0]?.media?.image?.src ?? null,
        verseDate: versePost?.created_time ?? null,
        ...parseStudyMessage(studyPost?.message ?? ""),
        studyDate: studyPost?.created_time ?? null,
        guideReading: guideLines.length > 1 ? guideLines[guideLines.length - 1] : null,
        guideDate: guidePost?.created_time ?? null,
    };
}
