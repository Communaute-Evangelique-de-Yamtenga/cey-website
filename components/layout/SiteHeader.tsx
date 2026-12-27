"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/layout/Logo";
import { NavDropdown } from "@/components/layout/NavDropdown";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/ui/Container";
import { primaryNav, structuresMenu, groupesMenu } from "@/lib/content/nav";
import { useCurrentPrograms, useLive } from "@/components/layout/LiveContext";

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-full px-3 py-2.5 text-[15px] font-medium transition-colors",
        active ? "bg-blue-tint text-blue" : "text-ink hover:text-red"
      )}
    >
      {label}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { live } = useLive();
  const currentPrograms = useCurrentPrograms();
  const hasTopBar = live || Boolean(currentPrograms?.length);

  const isStructures = pathname.startsWith("/structures");
  const isGroupes = pathname.startsWith("/groupes");

  return (
    <>
      <div
        className={cn(
          "sticky z-60 border-b border-border-soft bg-white",
          hasTopBar ? "top-11" : "top-0"
        )}
      >
        <Container className="flex items-center gap-3 sm:gap-5">
          <Link href="/" className="flex min-w-0 items-center gap-2 py-3 sm:gap-3">
            <Logo />
            <span>
              <span className="block font-display text-[13.5px] font-bold sm:text-[15px] leading-tight whitespace-nowrap text-ink">
                Communauté Évangélique
                <br />
                de Yamtenga
              </span>
              <span className="mt-0.5 hidden whitespace-nowrap text-[11px] font-medium text-red sm:block xl:hidden 2xl:block">
                Assemblées de Dieu · Ouagadougou
              </span>
            </span>
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-0.5 xl:flex">
            <NavLink href="/" label="Accueil" active={pathname === "/"} />
            <NavLink
              href="/evenements"
              label="Événements"
              active={pathname === "/evenements"}
            />
            <NavLink href="/medias" label="Médias" active={pathname === "/medias"} />
            <NavDropdown label="Structures" href="/structures" items={structuresMenu.map(({ label, href }) => ({ label, href }))} active={isStructures} />
            <NavDropdown label="Groupes" href="/groupes" items={groupesMenu} active={isGroupes} />
            <NavLink href="/pasteurs" label="Pasteurs" active={pathname === "/pasteurs"} />
            <NavLink href="/contact" label="Contact" active={pathname === "/contact"} />
          </nav>

          <div className="ml-auto flex flex-none items-center gap-2 sm:gap-3 py-3 xl:ml-0">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Rechercher"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-strong text-ink transition-colors hover:border-ink"
            >
              <Icon name="search" size={19} />
            </button>
            <Button href="/projet" size="sm" className="max-sm:hidden">
              Soutenir le projet
            </Button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-navy text-white xl:hidden"
            >
              <Icon name={mobileOpen ? "close" : "menu"} size={20} />
            </button>
          </div>
        </Container>

        {mobileOpen ? (
          <div className="max-h-[calc(100dvh-132px)] animate-fade-up overflow-y-auto border-t border-border bg-white px-5 py-4 xl:hidden">
            <nav className="flex flex-col gap-1">
              {primaryNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-3 font-display text-lg font-medium text-ink hover:bg-blue-tint"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 border-t border-border-soft pt-2 px-3 text-sm text-ink-faint">
                Structures
              </div>
              <Link
                href="/structures"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-3 font-display text-lg font-medium text-ink hover:bg-blue-tint"
              >
                Toutes les structures
              </Link>
              {structuresMenu.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-3 font-display text-lg font-medium text-ink hover:bg-blue-tint"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 border-t border-border-soft pt-2 px-3 text-sm text-ink-faint">
                Groupes
              </div>
              <Link
                href="/groupes"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-3 font-display text-lg font-medium text-ink hover:bg-blue-tint"
              >
                Nos groupes &amp; chorales
              </Link>
              <div className="mt-2 border-t border-border-soft pt-2" />
              <Link
                href="/pasteurs"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-3 font-display text-lg font-medium text-ink hover:bg-blue-tint"
              >
                Pasteurs
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-3 font-display text-lg font-medium text-ink hover:bg-blue-tint"
              >
                Contact
              </Link>
              <Button href="/projet" size="sm" className="mt-3 justify-center" onClick={() => setMobileOpen(false)}>
                Soutenir le projet
              </Button>
            </nav>
          </div>
        ) : null}
      </div>

      {searchOpen ? <SearchOverlay onClose={() => setSearchOpen(false)} /> : null}
    </>
  );
}
