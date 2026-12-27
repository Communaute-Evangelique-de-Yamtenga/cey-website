"use client";

import { useState } from "react";
import Image from "next/image";
import { useCurrentPrograms, useLive } from "@/components/layout/LiveContext";
import { VideoModal } from "@/components/media/VideoModal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { LiveDot } from "@/components/ui/LiveDot";
import type { CurrentProgram } from "@/lib/current-program";

export function NowPlayingClient({ initial }: { initial: CurrentProgram[] }) {
  const programs = useCurrentPrograms() ?? initial;
  const live = useLive();
  const [watching, setWatching] = useState(false);

  const [program, ...others] = programs;
  if (!program) return null;

  return (
    <section id="en-ce-moment" className="scroll-mt-31 bg-blue-tint">
      <Container className="grid grid-cols-1 items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="font-display text-ink">
            <span className="flex items-center gap-3.5 text-2xl font-light text-red sm:text-[30px]">
              <LiveDot className="h-3 w-3" />
              En ce moment
            </span>
            <span className="mt-3 block text-[40px] font-bold leading-[1.05] tracking-[-0.025em] sm:text-[60px]">{program.title}</span>
          </h2>
          <p className="mt-5 flex items-center gap-2.5 font-num text-lg font-medium text-ink-muted">
            <Icon name="clock" variant="Bold" size={22} className="flex-none text-blue" />
            {program.hours}
          </p>
          {others.length > 0 ? (
            <p className="mt-3 text-[15px] text-ink-muted">Également en cours : {others.map((o) => o.title).join(", ")}</p>
          ) : null}
          <div className="mt-8 flex flex-wrap gap-3.5">
            {live.live ? <Button onClick={() => setWatching(true)} arrow>Regarder le direct</Button> : null}
            <Button href="#Annexe_localisaion" variant={live.live ? "outline" : "primary"} arrow={!live.live}>
              Nous rejoindre sur place
            </Button>
          </div>
        </div>

        {live.live ? (
          <button
            type="button"
            onClick={() => setWatching(true)}
            aria-label={`Regarder le direct : ${live.title}`}
            className="group relative isolate block aspect-video w-full cursor-pointer overflow-hidden rounded-[28px] text-left text-white"
          >
            <Image src="/photos/musiciens.webp" alt="" fill sizes="(min-width: 1024px) 600px, 100vw" className="-z-20 object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
            <span className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/40 to-navy/25" />
            <span className="absolute left-5 top-5 inline-flex items-center gap-2.5 rounded-full bg-red px-4 py-2 text-sm font-semibold">
              <LiveDot className="h-2 w-2" />
              En direct
            </span>
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-red transition-transform duration-300 ease-out-expo group-hover:scale-110">
                <Icon name="play" size={30} className="ml-1 [&_path]:fill-current" />
              </span>
            </span>
            <span className="absolute inset-x-6 bottom-5 line-clamp-2 font-display text-lg font-semibold leading-snug sm:text-xl">{live.title}</span>
          </button>
        ) : (
          <div className="relative aspect-video overflow-hidden rounded-[28px]">
            <Image src="/photos/assemblee.webp" alt="L'assemblée réunie au temple" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover object-[50%_35%]" />
          </div>
        )}
      </Container>

      {watching && live.live ? (
        <VideoModal
          videoId={live.platform === "youtube" ? new URL(live.url).searchParams.get("v") ?? "" : ""}
          source={live.platform === "youtube" ? "youtube" : "facebook"}
          url={live.url}
          title={live.title}
          onClose={() => setWatching(false)}
        />
      ) : null}
    </section>
  );
}
