"use client";

import { useEffect } from "react";
import { Icon } from "@/components/ui/Icon";

type Props = {
  videoId: string;
  source: "youtube" | "facebook";
  url: string;
  title: string;
  onClose: () => void;
};

export function VideoModal({ videoId, source, url, title, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const src =
    source === "youtube"
      ? `https://www.youtube.com/embed/${videoId}?autoplay=1`
      : `https://www.facebook.com/plugins/video.php?height=314&href=${encodeURIComponent(url)}&show_text=false&width=560&t=0`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="on-dark fixed inset-0 z-100 flex animate-fade-up items-center justify-center bg-navy/92 p-4"
      onClick={onClose}
    >
      {/* 7.5rem : marges du fond et titre. La largeur suit la hauteur, pour que la vidéo tienne en entier. */}
      <div className="w-[min(100%,64rem,calc((100dvh-7.5rem)*16/9))]" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between gap-5">
          <p className="line-clamp-2 text-left font-display text-lg font-semibold text-white sm:text-2xl">{title}</p>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            className="inline-flex min-h-11 flex-none cursor-pointer items-center gap-2 rounded-full bg-white px-5 text-[15px] font-semibold text-ink hover:bg-blue-tint"
          >
            <Icon name="close" size={20} />
            Fermer
          </button>
        </div>
        <div className="relative aspect-video w-full overflow-hidden rounded-[24px] bg-black">
          <iframe
            src={src}
            title={title}
            width="100%"
            height="100%"
            scrolling="no"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            style={{ border: "none", overflow: "hidden", borderRadius: "6px" }}
            className="absolute inset-0 h-full w-full"
          />
        </div>
      </div>
    </div>
  );
}
