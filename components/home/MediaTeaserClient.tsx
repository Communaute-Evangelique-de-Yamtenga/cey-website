"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { TextLink } from "@/components/ui/TextLink";
import { cn } from "@/lib/cn";
import { VideoModal } from "@/components/media/VideoModal";

type YTVideo = { videoId: string; title: string; date: string; thumbnail: string; url: string; source?: string };

const SECTIONS = [
  { key: "culte",   label: "Cultes de dimanche",   cat: "Cultes de dimanche" },
  { key: "louange", label: "Louanges & Adoration",  cat: "Louanges & Adoration" },
  { key: "etude",   label: "Études bibliques",       cat: "Études bibliques" },
  { key: "priere",  label: "Mois de prière",         cat: "Mois de prière" },
] as const;

function PlayBadge({ large }: { large?: boolean }) {
  return (
    <span className="absolute inset-0 flex items-center justify-center">
      <span
        className={cn(
          "flex items-center justify-center rounded-full bg-white text-red transition-transform duration-300 ease-out-expo group-hover:scale-110",
          large ? "h-20 w-20" : "h-14 w-14"
        )}
      >
        <Icon name="play" size={large ? 30 : 22} className="ml-0.5 [&_path]:fill-current" />
      </span>
    </span>
  );
}

function VideoTile({ video, large, onClick }: { video: YTVideo | null; large?: boolean; onClick: () => void }) {
  const frame = cn(
    "group relative block w-full overflow-hidden rounded-[24px] bg-navy-soft",
    large ? "aspect-video lg:aspect-auto lg:min-h-[480px] lg:flex-1" : "aspect-video lg:w-[200px] lg:flex-none"
  );
  if (!video) {
    return (
      <div className={cn(frame, "flex items-center justify-center text-[15px] font-medium text-on-dark-muted")}>
        Bientôt disponible
      </div>
    );
  }
  return (
    <button type="button" onClick={onClick} aria-label={`Lire la vidéo : ${video.title}`} className={cn(frame, "cursor-pointer")}>
      {video.thumbnail ? (
        <img
          src={video.thumbnail}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
        />
      ) : null}
      <span className="absolute inset-0 bg-navy/20 transition-colors group-hover:bg-navy/35" />
      <PlayBadge large={large} />
    </button>
  );
}

type Props = { culte: YTVideo | null; louange: YTVideo | null; etude: YTVideo | null; priere: YTVideo | null };

export function MediaTeaserClient({ culte, louange, etude, priere }: Props) {
  const [active, setActive] = useState<YTVideo | null>(null);
  const videos = { culte, louange, etude, priere };

  return (
    <section className="on-dark bg-navy">
      <Container className="py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading lead="Revivre" title="les moments forts" tone="dark" />
          <TextLink href="/medias" tone="dark">Toute la médiathèque</TextLink>
        </div>

        <div className="mt-11 grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-[1.45fr_1fr] lg:gap-x-10 lg:gap-y-8">
          {SECTIONS.map(({ key, label, cat }, i) => {
            const video = videos[key];
            const large = i === 0;
            return (
              <div key={key} className={cn("flex flex-col", large ? "sm:col-span-3 lg:col-span-1 lg:row-span-3" : "lg:flex-row lg:items-center lg:gap-6")}>
                <VideoTile video={video} large={large} onClick={() => setActive(video)} />
                <div className="min-w-0">
                {video ? (
                  <h3 className={cn("mt-4 line-clamp-2 font-display font-semibold leading-snug text-white", large ? "text-2xl" : "text-lg lg:mt-0")}>
                    {video.title}
                  </h3>
                ) : null}
                <Link
                  href={`/medias?categorie=${encodeURIComponent(cat)}`}
                  className="mt-1 inline-flex min-h-9 items-center self-start text-sm text-on-dark-muted underline-offset-4 hover:text-white hover:underline"
                >
                  {label}
                </Link>
                </div>
              </div>
            );
          })}
        </div>
      </Container>

      {active && (
        <VideoModal
          videoId={active.videoId}
          source={(active.source as "youtube" | "facebook") ?? "youtube"}
          url={active.url}
          title={active.title}
          onClose={() => setActive(null)}
        />
      )}
    </section>
  );
}
