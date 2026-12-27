"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { MediaItem } from "@/lib/types";
import { VideoModal } from "./VideoModal";

function PlayThumbnail({
  duration,
  category,
  showCategory,
  height,
}: {
  duration: string;
  category: string;
  showCategory?: boolean;
  height: string;
}) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-2xl border border-white/10",
        height
      )}
      style={{
        backgroundImage:
          "repeating-linear-gradient(135deg, #28324A 0 12px, #222B40 12px 24px)",
      }}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 pl-0.5 text-ink">
        ▶
      </span>
      <span className="absolute bottom-2.5 right-2.5 rounded-md bg-navy/85 px-2 py-1 text-[10.5px] font-bold text-on-dark-muted">
        {duration}
      </span>
      {showCategory ? (
        <span className="absolute left-3 top-3 rounded-md bg-white/92 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-ink">
          {category}
        </span>
      ) : null}
    </div>
  );
}

export function MediaCard({ item, tone = "light" }: { item: MediaItem; tone?: "light" | "dark" }) {
  return (
    <div className="cursor-pointer">
      <PlayThumbnail duration={item.duration} category={item.category} showCategory height="h-[150px]" />
      <div
        className={cn(
          "mt-3 text-[13.5px] font-semibold leading-snug",
          tone === "dark" ? "text-on-dark" : "text-ink"
        )}
      >
        {item.title}
      </div>
    </div>
  );
}

export function MediaCardEmpty({ category }: { category: string }) {
  return (
    <div>
      <PlayThumbnail duration="" category={category} showCategory={false} height="h-[180px]" />
      <div className="mt-3.5 text-[13px] font-semibold text-ink-faint">Bientôt disponible</div>
    </div>
  );
}

export function MediaCardLarge({ item }: { item: MediaItem }) {
  const [open, setOpen] = useState(false);

  const canPlay = !!(item.videoId && item.source);

  const handleClick = () => {
    if (canPlay) setOpen(true);
    else if (item.url) window.open(item.url, "_blank");
  };

  return (
    <article>
      <button
        type="button"
        onClick={handleClick}
        aria-label={`Lire la vidéo : ${item.title}`}
        className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-[24px] bg-navy-soft"
      >
        {item.thumbnail ? (
          <img
            src={item.thumbnail}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
          />
        ) : null}
        <span className="absolute inset-0 bg-navy/15 transition-colors group-hover:bg-navy/35" />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-red transition-transform duration-300 ease-out-expo group-hover:scale-110">
            <Icon name="play" size={24} className="ml-0.5 [&_path]:fill-current" />
          </span>
        </span>
        {item.duration ? (
          <span className="absolute bottom-3 right-3 rounded-full bg-navy px-3 py-1 font-num text-sm font-medium text-white">
            {item.duration}
          </span>
        ) : null}
      </button>
      <h3 className="mt-4 line-clamp-2 font-display text-xl font-semibold leading-snug text-ink">{item.title}</h3>
      {item.url && (
        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="mt-1 inline-flex min-h-10 items-center gap-1.5 text-[15px] font-medium text-blue underline-offset-[5px] hover:underline"
        >
          {item.source === "facebook" ? "Voir sur Facebook" : "Voir sur YouTube"}
          <Icon name="external" size={16} />
        </a>
      )}

      {open && canPlay && (
        <VideoModal
          videoId={item.videoId!}
          source={item.source!}
          url={item.url ?? ""}
          title={item.title}
          onClose={() => setOpen(false)}
        />
      )}
    </article>
  );
}
