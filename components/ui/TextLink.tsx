import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

export function TextLink({
  href,
  children,
  tone = "light",
  className,
}: {
  href: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group/link inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold underline-offset-[6px] hover:underline",
        tone === "dark" ? "text-white" : "text-blue",
        className
      )}
    >
      {children}
      <Icon name="arrow" size={17} className="transition-transform duration-300 ease-out-expo group-hover/link:translate-x-1" />
    </Link>
  );
}
