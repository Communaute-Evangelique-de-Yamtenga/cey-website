import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

const VARIANT_CLASSES = {
  primary: "bg-red text-white hover:bg-red-dark",
  secondary: "bg-blue text-white hover:bg-blue-dark",
  outline: "bg-transparent text-ink border border-border-strong hover:border-ink",
  dark: "bg-navy text-white hover:bg-navy-soft",
  light: "bg-white text-ink hover:bg-blue-tint",
  ghost: "border border-white/35 text-white hover:border-white hover:bg-white/10",
} as const;

const SIZE_CLASSES = {
  md: "min-h-[52px] px-7 py-3 text-[15px]",
  sm: "min-h-[44px] px-5 py-2 text-sm",
} as const;

type Variant = keyof typeof VARIANT_CLASSES;
type Size = keyof typeof SIZE_CLASSES;

interface SharedProps {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  children,
  href,
  ...rest
}: SharedProps &
  (
    | ({ href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "className">)
    | ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">)
  )) {
  const classes = cn(
    "group/btn inline-flex whitespace-nowrap cursor-pointer items-center justify-center gap-2.5 rounded-full font-sans font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  const content = (
    <>
      {children}
      {arrow ? (
        <Icon name="arrow" className="transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-1" />
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
