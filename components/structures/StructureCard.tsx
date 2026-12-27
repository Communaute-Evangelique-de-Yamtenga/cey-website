import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { StructureSummary } from "@/lib/structures";

/** Photos d'église utilisées tant que la structure n'a pas la sienne. */
const FALLBACK_PHOTOS: Record<string, string> = {
  jad: "/photos/jeunes.webp",
  mheb: "/photos/lecture.webp",
  asc: "/photos/adoration.webp",
  denad: "/photos/bible.webp",
};

export const structurePhoto = (s: StructureSummary) => s.photo ?? FALLBACK_PHOTOS[s.slug] ?? "/photos/assemblee.webp";

export function StructureCard({ structure, className, lead }: { structure: StructureSummary; className?: string; lead?: string }) {
  const facts = [structure.audience, structure.schedule].filter(Boolean);
  return (
    <Link
      href={`/structures/${structure.slug}`}
      className={cn(
        "on-dark group relative isolate flex flex-col justify-end overflow-hidden rounded-[28px] bg-navy p-7 text-white sm:p-9",
        className
      )}
    >
      <img
        src={structurePhoto(structure)}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
      />
      <span className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/65 via-45% to-navy/5" />
      {lead ? <span className="mb-auto self-start rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink">{lead}</span> : null}
      <span className="flex items-end justify-between gap-5">
        <span className="min-w-0">
          <span className="block font-display text-[44px] font-bold leading-none tracking-[-0.025em] sm:text-[60px]">{structure.sigle}</span>
          <span className="mt-3 block max-w-[30ch] text-balance font-display text-xl font-light leading-snug sm:text-2xl">{structure.name}</span>
          {facts.length > 0 ? <span className="mt-3 block text-[15px] text-on-dark-muted">{facts.join(" · ")}</span> : null}
        </span>
        <span className="flex h-13 w-13 flex-none items-center justify-center rounded-full bg-white text-red transition-colors duration-300 group-hover:bg-red group-hover:text-white">
          <Icon name="arrow" size={21} />
        </span>
      </span>
    </Link>
  );
}
