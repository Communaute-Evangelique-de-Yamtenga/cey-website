import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/** Cadre réservé à une photo que la structure n'a pas encore ajoutée. */
export function PhotoPlaceholder({ label, tone = "light", className }: { label: string; tone?: "light" | "dark"; className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 border-2 border-dashed p-5 text-center text-[15px] font-medium",
        tone === "dark" ? "border-white/20 bg-navy-soft text-on-dark-muted" : "border-blue-tint-border bg-blue-tint text-ink-muted",
        className
      )}
    >
      <Icon name="image" variant="Bold" size={32} className={tone === "dark" ? undefined : "text-blue"} />
      {label}
    </div>
  );
}
