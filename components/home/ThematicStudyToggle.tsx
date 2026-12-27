import { Icon } from "@/components/ui/Icon";
import { ReaderDialog } from "@/components/ui/ReaderDialog";

type Props = {
  dateLabel: string;
  studyTitle: string;
  studyVerses?: string[];
  studyParagraphs?: string[];
  studySource?: string | null;
};

export function ThematicStudyPanel({ dateLabel, studyTitle, studyVerses, studyParagraphs, studySource }: Props) {
  return (
    <ReaderDialog trigger="Lire l'étude du jour" label="Étude thématique · La Bonne Semence">
      <p className="font-num text-[15px] text-red first-letter:uppercase">{dateLabel}</p>
      <h3 className="mt-3 font-display text-[34px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[46px]">{studyTitle}</h3>
      {studyVerses && studyVerses.length > 0 ? (
        <div className="mt-8 space-y-4 rounded-3xl bg-blue-tint p-6 sm:p-8">
          {studyVerses.map((v, i) => (
            <p key={i} className="font-display text-lg leading-relaxed sm:text-xl">{v}</p>
          ))}
        </div>
      ) : null}
      <div className="mt-8 max-w-[65ch] space-y-5">
        {studyParagraphs?.map((p, i) => (
          <p key={i} className="text-[17px] leading-[1.8] text-ink-muted">{p}</p>
        ))}
      </div>
      {studySource ? (
        <a
          href="https://editeurbpc.com/calendriers/la-bonne-semence"
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-blue underline-offset-[6px] hover:underline"
        >
          D&apos;autres messages sur editeurbpc.com
          <Icon name="external" size={17} />
        </a>
      ) : null}
    </ReaderDialog>
  );
}
