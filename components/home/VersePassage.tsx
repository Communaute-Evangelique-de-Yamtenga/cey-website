import { ReaderDialog } from "@/components/ui/ReaderDialog";
import { cn } from "@/lib/cn";
import type { VerseLine } from "@/lib/verse-post";

/** Au-delà, l'accueil montre un extrait et le passage complet s'ouvre dans le panneau. */
const EXCERPT_LENGTH = 520;

function excerpt(verses: VerseLine[]): { shown: VerseLine[]; truncated: boolean } {
  const total = verses.reduce((n, v) => n + v.text.length, 0);
  if (total <= EXCERPT_LENGTH) return { shown: verses, truncated: false };

  const shown: VerseLine[] = [];
  let length = 0;
  for (const verse of verses) {
    if (length + verse.text.length > EXCERPT_LENGTH) break;
    shown.push(verse);
    length += verse.text.length;
  }
  if (shown.length === 0) {
    // Un seul verset très long : coupé à la fin d'un mot.
    const cut = verses[0].text.slice(0, EXCERPT_LENGTH).replace(/\s+\S*$/, "");
    shown.push({ ...verses[0], text: `${cut}…` });
  }
  return { shown, truncated: true };
}

function Verses({ verses }: { verses: VerseLine[] }) {
  const numbered = verses.length > 1;
  return verses.map((v, i) => (
    <span key={i}>
      {numbered && v.number ? (
        <sup className="mr-1 font-num text-[0.55em] font-semibold text-blue-muted">{v.number}</sup>
      ) : null}
      {v.text}{" "}
    </span>
  ));
}

export function VersePassage({ verses, reference }: { verses: VerseLine[]; reference: string | null }) {
  const { shown, truncated } = excerpt(verses);
  const length = shown.reduce((n, v) => n + v.text.length, 0);

  return (
    <>
      <blockquote
        className={cn(
          "font-display font-light text-white",
          length <= 180
            ? "text-[27px] leading-[1.3] tracking-[-0.01em] sm:text-[38px]"
            : length <= 340
              ? "text-[23px] leading-[1.4] sm:text-[30px]"
              : "text-xl leading-normal sm:text-2xl sm:leading-normal"
        )}
      >
        <Verses verses={shown} />
      </blockquote>
      {truncated ? (
        <div className="mt-6">
          <ReaderDialog trigger="Lire le passage en entier" label="Verset calendaire · LSG">
            {reference ? (
              <h3 className="font-display text-[34px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[46px]">{reference}</h3>
            ) : null}
            <div className="mt-8 max-w-[60ch] space-y-3">
              {verses.map((v, i) => (
                <p key={i} className="font-display text-xl leading-relaxed sm:text-[22px]">
                  {v.number ? <sup className="mr-1.5 font-num text-[0.6em] font-semibold text-red">{v.number}</sup> : null}
                  {v.text}
                </p>
              ))}
            </div>
          </ReaderDialog>
        </div>
      ) : null}
    </>
  );
}
