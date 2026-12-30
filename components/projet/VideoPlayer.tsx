"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

type Video = { src: string; poster: string; title: string; duration: string };

/** Rien n'est téléchargé avant le clic, pour ménager les forfaits mobiles. */
export function VideoPlayer({ video, className }: { video: Video; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <div className={cn("relative overflow-hidden rounded-[28px] bg-black", className)}>
      <video
        ref={ref}
        src={video.src}
        poster={video.poster}
        preload="none"
        playsInline
        controls={started}
        aria-label={video.title}
        onPlay={() => setStarted(true)}
        className={cn("aspect-video w-full", started && "max-h-[calc(100dvh-8rem)]")}
      />
      {started ? null : (
        <button
          type="button"
          onClick={() => {
            setStarted(true);
            void ref.current?.play();
            ref.current?.focus();
          }}
          className="group absolute inset-0 flex cursor-pointer items-end bg-linear-to-t from-navy/85 via-navy/10 to-transparent p-5 text-left text-white sm:p-8"
        >
          <span className="flex items-center gap-4 sm:gap-5">
            <span className="flex size-14 flex-none items-center justify-center rounded-full bg-red transition-transform duration-300 ease-out-expo group-hover:scale-110 sm:size-[72px]">
              <Icon name="play" variant="Bold" size={30} />
            </span>
            <span>
              <span className="block font-display text-xl font-semibold leading-tight sm:text-[28px]">{video.title}</span>
              <span className="mt-1 block text-[15px] text-on-dark-muted">Vidéo · {video.duration}</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
