"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { Photo } from "@/lib/content/construction";

const DELAY = 3500;

/** Galerie qui défile seule ; s'arrête au survol, au toucher, hors de l'écran ou avec le bouton pause. */
export function PhotoRail({ label, photos, tone = "light", className }: { label: string; photos: Photo[]; tone?: "light" | "dark"; className?: string }) {
  const rail = useRef<HTMLUListElement>(null);
  const held = useRef(false);
  const [playing, setPlaying] = useState(true);
  const dark = tone === "dark";

  function move(direction: 1 | -1) {
    const el = rail.current;
    const item = el?.firstElementChild as HTMLElement | null;
    if (!el || !item) return;
    const step = item.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    const end = el.scrollWidth - el.clientWidth;
    const left =
      direction === 1
        ? el.scrollLeft >= end - 4 ? 0 : el.scrollLeft + step
        : el.scrollLeft <= 4 ? end : el.scrollLeft - step;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left, behavior: reduce ? "instant" : "smooth" });
  }

  useEffect(() => {
    const el = rail.current;
    if (!el || !playing || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.4 });
    observer.observe(el);
    const timer = setInterval(() => {
      if (visible && !held.current && !document.hidden) move(1);
    }, DELAY);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [playing]);

  const hold = () => { held.current = true; };
  const release = () => { held.current = false; };

  return (
    <section aria-label={label} className={className}>
      <ul
        ref={rail}
        tabIndex={0}
        aria-label={label}
        onMouseEnter={hold}
        onMouseLeave={release}
        onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) hold(); }}
        onBlur={release}
        onTouchStart={hold}
        onTouchEnd={release}
        onTouchCancel={release}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:scroll-px-0 sm:gap-5 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((photo) => (
          <li key={photo.url} className="w-[84%] flex-none snap-start sm:w-[62%] lg:w-[46%]">
            <figure>
              <Image src={photo.url} alt={photo.caption || label} width={1200} height={750} sizes="(min-width: 1024px) 560px, 84vw" className="aspect-[16/10] w-full rounded-[24px] object-cover" />
              {photo.caption ? <figcaption className={cn("mt-3 text-[15px]", dark ? "text-on-dark-muted" : "text-ink-muted")}>{photo.caption}</figcaption> : null}
            </figure>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex gap-2.5">
        <RailButton icon="arrow" label="Photo précédente" dark={dark} flip onClick={() => move(-1)} />
        <RailButton icon="arrow" label="Photo suivante" dark={dark} onClick={() => move(1)} />
        <RailButton icon={playing ? "pause" : "play"} label={playing ? "Arrêter le défilement" : "Relancer le défilement"} dark={dark} onClick={() => setPlaying(!playing)} />
      </div>
    </section>
  );
}

function RailButton({ icon, label, dark, flip, onClick }: { icon: IconName; label: string; dark: boolean; flip?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "flex size-12 cursor-pointer items-center justify-center rounded-full border transition-colors",
        dark ? "border-white/35 text-white hover:bg-white/10" : "border-border-strong text-ink hover:border-ink"
      )}
    >
      <Icon name={icon} className={flip ? "rotate-180" : undefined} />
    </button>
  );
}
