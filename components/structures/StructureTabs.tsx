import Link from "next/link";
import { cn } from "@/lib/cn";
import type { StructureSummary } from "@/lib/structures";

/** Passage rapide d'une structure à l'autre, sur fond sombre. */
export function StructureTabs({ structures, activeSlug }: { structures: StructureSummary[]; activeSlug: string }) {
  return (
    <nav aria-label="Nos structures" className="flex flex-wrap items-center gap-2">
      <Link
        href="/structures"
        className="inline-flex min-h-11 items-center mr-4 text-[15px] font-medium text-on-dark-muted underline-offset-4 hover:text-white hover:underline max-sm:w-full"
      >
        Toutes les structures
      </Link>
      {structures.map((s) => {
        const active = s.slug === activeSlug;
        return (
          <Link
            key={s.slug}
            href={`/structures/${s.slug}`}
            title={s.name}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center rounded-full border px-4 font-display text-base font-semibold transition-colors sm:px-5",
              active ? "border-white bg-white text-ink" : "border-white/30 text-white hover:border-white"
            )}
          >
            {s.sigle}
          </Link>
        );
      })}
    </nav>
  );
}
