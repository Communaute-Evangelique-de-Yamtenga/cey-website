"use client";

import { useCurrentPrograms } from "@/components/layout/LiveContext";
import { Icon } from "@/components/ui/Icon";
import { LiveDot } from "@/components/ui/LiveDot";
import { cn } from "@/lib/cn";
import type { ProgramItem } from "@/lib/types";

export function ProgramList({ items }: { items: (ProgramItem & { id: string })[] | null }) {
  const current = useCurrentPrograms();

  if (!items || items.length === 0) {
    return <p className="text-ink-muted">Aucun programme pour le moment.</p>;
  }
  return (
    <ul className="border-t border-border-strong">
      {items.map((item) => {
        const active = current?.some((c) => c.id === item.id) ?? false;
        return (
          <li
            key={item.id}
            aria-current={active ? "time" : undefined}
            className="group relative isolate grid grid-cols-1 gap-x-8 gap-y-1 border-b border-border-strong py-6 sm:grid-cols-[150px_1fr_auto] sm:items-center sm:py-8"
          >
            <span
              className={cn(
                "absolute -inset-x-4 inset-y-0 -z-10 origin-left rounded-2xl transition-transform duration-500 ease-out-expo",
                active ? "bg-blue" : "scale-x-0 bg-blue-tint group-hover:scale-x-100"
              )}
            />
            <span className={cn("text-[15px] font-semibold", active ? "text-white" : "text-red")}>{item.day}</span>
            <span className={cn("flex flex-wrap items-center gap-x-3 gap-y-2 font-display text-[22px] font-semibold leading-tight sm:text-[26px]", active ? "text-white" : "text-ink")}>
              {item.title}
              {active ? (
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 font-sans text-sm font-semibold text-red">
                  <LiveDot className="h-2 w-2" />
                  En cours
                </span>
              ) : null}
            </span>
            <span className={cn("flex items-center gap-2 font-num text-base font-medium", active ? "text-white" : "text-ink-muted")}>
              <Icon name="clock" variant="Bold" size={19} className={cn("flex-none", active ? "text-white" : "text-blue")} />
              {item.hours}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
