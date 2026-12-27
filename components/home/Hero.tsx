import type { CSSProperties } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/** Trois photos dont les bords courbes s'emboîtent, comme les pages d'une Bible ouverte. */
function PhotoMosaic() {
  const panel = "panel-in absolute overflow-hidden";
  return (
    <div className="relative mx-auto aspect-[620/580] w-full max-w-[620px]">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="hero-left" clipPathUnits="objectBoundingBox" transform="scale(0.0033333 0.0022727)">
            <path d="M28,0H240Q262,0 266,22C285,95 300,155 300,220C300,285 285,345 266,418Q262,440 240,440H28Q0,440 0,412V28Q0,0 28,0Z" />
          </clipPath>
          <clipPath id="hero-top" clipPathUnits="objectBoundingBox" transform="scale(0.0027933 0.0035336)">
            <path d="M30,0H330Q358,0 358,28V255Q358,283 330,283H76Q54,283 52,262C49,195 34,130 5,32Q-3,0 30,0Z" />
          </clipPath>
          <clipPath id="hero-bottom" clipPathUnits="objectBoundingBox" transform="scale(0.0027933 0.0035336)">
            <path d="M30,283H330Q358,283 358,255V28Q358,0 330,0H76Q54,0 52,21C49,88 34,153 5,251Q-3,283 30,283Z" />
          </clipPath>
        </defs>
      </svg>

      <div
        className={`${panel} left-0 top-[12.07%] h-[75.86%] w-[48.39%]`}
        style={{ clipPath: "url(#hero-left)", "--from-x": "-60px" } as CSSProperties}
      >
        <Image src="/photos/lecture.webp" alt="Un fidèle lit sa Bible debout pendant le culte" fill priority sizes="(min-width: 1024px) 300px, 48vw" className="object-cover object-[70%_40%]" />
      </div>
      <div
        className={`${panel} right-0 top-0 h-[48.79%] w-[57.74%]`}
        style={{ clipPath: "url(#hero-top)", "--from-y": "-50px", "--delay": "0.12s" } as CSSProperties}
      >
        <Image src="/photos/adoration.webp" alt="L'assemblée debout, en adoration" fill priority sizes="(min-width: 640px) 640px, 105vw" className="object-cover object-[48%_50%]" />
      </div>
      <div
        className={`${panel} bottom-0 right-0 h-[48.79%] w-[57.74%]`}
        style={{ clipPath: "url(#hero-bottom)", "--from-y": "50px", "--delay": "0.24s" } as CSSProperties}
      >
        <Image src="/photos/louange.webp" alt="La chorale chante devant l'assemblée" fill priority sizes="(min-width: 640px) 640px, 105vw" className="object-cover object-[58%_50%]" />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="on-dark overflow-hidden bg-linear-to-b from-blue to-navy">
      <Container className="grid grid-cols-1 items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:pb-20">
        <div>
          <h1 className="font-display text-[42px] leading-[1.05] tracking-[-0.03em] text-white sm:text-[60px] xl:text-[70px]">
            <span className="block font-light">L&apos;Évangile est une puissance</span>
            <span className="block font-bold">pour le salut de quiconque croit&nbsp;!</span>
          </h1>
          <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-on-dark-muted sm:text-[17px]">
            Communauté Évangélique de Yamtenga — Une Église locale membre des Églises des Assemblées de Dieu du
            Burkina-Faso, dont la vision est axée sur l&apos;évangélisation, vous accueille pour adorer, apprendre et
            servir.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Button href="/evenements" arrow>Programme de la semaine</Button>
            <Button href="/contact" variant="ghost">Nous contacter</Button>
          </div>
        </div>
        <PhotoMosaic />
      </Container>
    </section>
  );
}
