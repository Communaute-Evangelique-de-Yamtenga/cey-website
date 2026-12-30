import { cn } from "@/lib/cn";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ThematicStudyPanel } from "@/components/home/ThematicStudyToggle";
import { Icon } from "@/components/ui/Icon";
import { VersePassage } from "@/components/home/VersePassage";
import type { VerseLine } from "@/lib/verse-post";
import { getDailyBread } from "@/lib/daily-bread";
import { annualReadingGuide } from "@/lib/content/daily-bread";

function formatDay(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Ouagadougou",
  }).format(date);
}

export async function DailyBread() {
  const verse = await getDailyBread();
  const verses: VerseLine[] = verse.verses;

  // Rien de publié sur Facebook : on n'affiche rien plutôt qu'un faux contenu du jour.
  if (verses.length === 0 && !verse.studyTitle && !verse.guideReading) return null;

  // La date affichée est celle de la publication. Facebook la donne toujours ; seule la démo n'en a pas.
  const today = formatDay(new Date());
  const dayOf = (date: string | null) => (date ? formatDay(new Date(date)) : today);
  const day = dayOf(verse.verseDate ?? verse.studyDate ?? verse.guideDate);
  const guideDay = dayOf(verse.guideDate);

  return (
    <section id="pain-quotidien" className="on-dark scroll-mt-20 bg-navy">
      <Container className="py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading lead="La nourriture du jour," title="le pain quotidien" tone="dark" />
          <p className="font-num text-[15px] text-on-dark-muted first-letter:uppercase">{day === today ? day : `Dernière publication : ${day}`}</p>
        </div>

        {/* Verset calendaire */}
        {verses.length > 0 ? (
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <VersePassage verses={verses} reference={verse.reference} />
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="font-num text-lg font-semibold text-white">{verse.reference}</span>
              <span className="text-sm text-on-dark-faint">Version LSG</span>
              {verse.url ? (
                <a
                  href={verse.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-white underline-offset-[6px] hover:underline"
                >
                  Lire sur Bible.com
                  <Icon name="external" size={17} />
                </a>
              ) : null}
            </div>
          </div>
          {verse.image ? (
            // Visuel publié sur Facebook : il peut contenir du texte, on ne le recadre pas.
            <img src={verse.image} alt="Verset du jour" className="w-full rounded-[28px]" />
          ) : (
            <div className="photo-open relative aspect-[5/4] overflow-hidden rounded-[28px]">
              <Image src="/photos/bible.webp" alt="Un fidèle lit sa Bible pendant le culte" fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover object-[12%_50%]" />
            </div>
          )}
        </div>
        ) : null}

        {/* Guide annuel + étude thématique */}
        <div className={cn("mt-14 grid grid-cols-1 gap-6", verse.guideReading && verse.studyTitle && "lg:grid-cols-[1fr_1.6fr]")}>
          {verse.guideReading ? (
          <div className="flex flex-col justify-between gap-8 rounded-[28px] bg-red p-8 text-white">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-[15px] font-medium">Guide annuel du lecteur de la Bible</h3>
              <Icon name="book" variant="Bold" size={34} className="flex-none" />
            </div>
            <div>
              <p className="text-[15px]">{guideDay === today ? annualReadingGuide.label : `Lecture du ${guideDay}`}</p>
              <p className="mt-1 font-display text-[36px] font-bold leading-tight sm:text-[42px]">{verse.guideReading}</p>
              <p className="mt-4 text-[15px] leading-relaxed">{annualReadingGuide.note}</p>
            </div>
          </div>
          ) : null}

          {verse.studyTitle ? (
          <div className="flex flex-col gap-4 rounded-[28px] bg-navy-soft p-8">
            <p className="text-[15px] text-on-dark-muted">Étude thématique · La Bonne Semence</p>
            <h3 className="font-display text-[28px] font-semibold leading-tight text-white sm:text-[32px]">{verse.studyTitle}</h3>
            {verse.studyParagraphs?.[0] && (
              <p className="line-clamp-3 max-w-[68ch] text-[15px] leading-relaxed text-on-dark-muted">{verse.studyParagraphs[0]}</p>
            )}
            <div className="mt-auto pt-2">
              <ThematicStudyPanel
                dateLabel={dayOf(verse.studyDate)}
                studyTitle={verse.studyTitle}
                studyVerses={verse.studyVerses}
                studyParagraphs={verse.studyParagraphs}
                studySource={verse.studySource}
              />
            </div>
          </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
