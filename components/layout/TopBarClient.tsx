"use client";

import Link from "next/link";
import { useCurrentPrograms, useLive } from "./LiveContext";
import { Container } from "@/components/ui/Container";
import { LiveDot } from "@/components/ui/LiveDot";
import { SocialLinks } from "@/components/layout/SocialLinks";

const LINK = "min-w-0 truncate font-medium underline-offset-4 hover:underline";

export function TopBarClient() {
  const data = useLive();
  const program = useCurrentPrograms()?.[0];

  if (!data.live && !program) return null;

  // Hauteur fixe : l'en-tête se cale juste dessous (top-11).
  return (
    <div className="on-dark sticky top-0 z-60 h-11 bg-red text-sm text-white">
      <Container className="flex h-full items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <LiveDot />
          {data.live ? (
            <a href={data.url} target="_blank" rel="noreferrer" className={LINK}>
              En direct · {program?.title ?? data.title}
            </a>
          ) : program ? (
            <Link href="/#en-ce-moment" className={LINK}>
              En ce moment · {program.title}
              {program.endsAt ? ` · jusqu'à ${program.endsAt}` : ""}
            </Link>
          ) : null}
        </div>
        <div className="hidden flex-none sm:block">
          <SocialLinks size="sm" liveUrl={data.live ? data.url : undefined} />
        </div>
      </Container>
    </div>
  );
}
