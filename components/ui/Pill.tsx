"use client";

import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Pill({
  active,
  className,
  ...rest
}: { active?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cn(
        "cursor-pointer rounded-full min-h-11 border px-5 text-[15px] font-medium transition-colors",
        active
          ? "border-blue bg-blue text-white"
          : "border-border-strong bg-white text-ink hover:border-ink",
        className
      )}
      {...rest}
    />
  );
}
