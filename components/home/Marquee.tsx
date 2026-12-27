import { CrossIcon } from "@/components/ui/Icon";

const WORDS = ["Adorer", "Apprendre", "Servir", "Prier", "Évangéliser"];

export function Marquee() {
  // Deux moitiés identiques : la boucle se fait à -50 %.
  const half = [...WORDS, ...WORDS];
  return (
    <div className="overflow-hidden bg-red py-5 text-white sm:py-6">
      <p className="sr-only">{WORDS.join(", ")}</p>
      <div aria-hidden="true" className="marquee-track flex w-max">
        {[...half, ...half].map((word, i) => (
          <span key={i} className="flex items-center font-display text-2xl font-semibold sm:text-[32px]">
            <span className="px-7 sm:px-10">{word}</span>
            <CrossIcon size={26} />
          </span>
        ))}
      </div>
    </div>
  );
}
