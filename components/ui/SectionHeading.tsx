import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Titre de section à deux graisses : `lead` en léger, `title` en gras. */
export function SectionHeading({
  lead,
  title,
  description,
  tone = "light",
  align = "left",
  className,
}: {
  lead?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={cn(align === "center" && "mx-auto max-w-2xl text-center", className)}>
      <h2
        className={cn(
          "font-display text-[34px] leading-[1.08] tracking-[-0.02em] sm:text-[46px] lg:text-[54px]",
          dark ? "text-white" : "text-ink"
        )}
      >
        {lead ? <span className="block font-light">{lead}</span> : null}
        <span className="block font-bold">{title}</span>
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 max-w-[60ch] text-base leading-relaxed sm:text-[17px]",
            align === "center" && "mx-auto",
            dark ? "text-on-dark-muted" : "text-ink-muted"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
