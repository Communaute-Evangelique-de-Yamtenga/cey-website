import { cn } from "@/lib/cn";

/** Point rouge animé : « en ce moment ». */
export function LiveDot({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("relative inline-flex h-2.5 w-2.5 flex-none rounded-full bg-current", className)}>
      <span className="absolute inset-0 rounded-full bg-current opacity-70 motion-safe:animate-ping" />
    </span>
  );
}
