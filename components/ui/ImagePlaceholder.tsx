import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

const SHAPE_CLASSES = {
  rect: "rounded-none",
  rounded: "rounded-[28px]",
  circle: "rounded-full",
} as const;

export function ImagePlaceholder({
  caption,
  shape = "rounded",
  src,
  alt = "",
  className,
}: {
  caption: string;
  shape?: keyof typeof SHAPE_CLASSES;
  src?: string;
  alt?: string;
  className?: string;
}) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden", SHAPE_CLASSES[shape], className)}>
        <Image src={src} alt={alt} fill className="object-cover" />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 bg-blue-tint px-4 text-center",
        SHAPE_CLASSES[shape],
        className
      )}
    >
      <Icon name="image" size={30} className="text-blue/50" />
      <span className="text-xs font-medium text-ink-muted">{caption}</span>
    </div>
  );
}
