"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

interface DropdownItem {
  label: string;
  sub?: string;
  href: string;
}

export function NavDropdown({
  label,
  href,
  items,
  active,
}: {
  label: string;
  href: string;
  items: DropdownItem[];
  active: boolean;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <Link
        href={href}
        className={cn(
          "flex items-center gap-1 rounded-full px-3 py-2.5 text-[15px] font-medium transition-colors",
          active ? "bg-blue-tint text-blue" : "text-ink hover:text-red"
        )}
      >
        {label}
        <Icon name="chevron" size={16} className={cn("transition-transform duration-300", open && "rotate-180")} />
      </Link>
      {open ? (
        <div className="absolute left-0 top-full z-60 pt-3">
          <div className="min-w-[200px] animate-fade-up rounded-3xl bg-white p-2.5 shadow-[0_24px_60px_-12px_rgba(17,20,61,0.3)]">
          {items.map((item) => (
            <Link
              key={item.label + item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 rounded-2xl px-4 py-3 hover:bg-blue-tint",
                pathname === item.href && "bg-blue-tint"
              )}
            >
              {item.sub ? (
                <span>
                  <span className="block whitespace-nowrap text-[15px] font-medium text-ink">{item.label}</span>
                  <span className="mt-0.5 block whitespace-nowrap text-[13px] text-ink-faint">{item.sub}</span>
                </span>
              ) : (
                <span className="text-[15px] font-medium text-ink">{item.label}</span>
              )}
            </Link>
          ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
