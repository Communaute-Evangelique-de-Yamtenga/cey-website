import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import type { ChurchEvent } from "@/lib/types";

export function EventCard({ event, size = "md" }: { event: ChurchEvent; size?: "sm" | "md" }) {
  return (
    <article
      className={cn(
        "group flex h-full gap-4 sm:gap-6 rounded-[28px] bg-white p-6 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(17,20,61,0.35)] sm:p-7",
        size === "sm" ? "flex-col justify-between" : "items-center border border-border"
      )}
    >
      <div className={cn("flex flex-none items-start justify-between gap-4", size === "md" && "w-26 sm:w-30")}>
        <div className="flex items-end gap-2 font-num text-blue transition-colors group-hover:text-red">
          <span className={cn("font-bold leading-[0.85] tracking-[-0.04em]", size === "sm" ? "text-[64px]" : "text-[48px]")}>
            {event.day}
          </span>
          <span className="text-base font-semibold leading-none">{event.month}</span>
        </div>
        {size === "sm" && event.tag ? <Badge accent={event.tagAccent} variant="tint">{event.tag}</Badge> : null}
      </div>
      <div className="min-w-0">
        {size === "md" && event.tag ? <Badge accent={event.tagAccent} variant="tint" className="mb-2">{event.tag}</Badge> : null}
        <h3 className="font-display text-[22px] font-semibold leading-tight text-ink">{event.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{event.description}</p>
      </div>
    </article>
  );
}
