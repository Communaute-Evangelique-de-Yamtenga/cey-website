import type { ReactNode } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

const SIZES = {
  never: { box: "py-20 sm:py-28", title: "text-[42px] sm:text-[64px]", text: "mt-5 max-w-[56ch] sm:text-lg" },
  always: { box: "py-8 sm:py-10", title: "text-[34px] sm:text-[44px]", text: "mt-2" },
  desktop: {
    box: "py-20 sm:py-28 lg:py-6",
    title: "text-[42px] sm:text-[64px] lg:text-[44px]",
    text: "mt-5 max-w-[56ch] sm:text-lg lg:mt-2 lg:max-w-none lg:text-base",
  },
} as const;

export function PageHero({
  title,
  description,
  image,
  imagePosition = "50% 30%",
  compact = "never",
}: {
  title: ReactNode;
  description?: ReactNode;
  image: string;
  imagePosition?: string;
  /** Bandeau bas, quand le contenu doit se voir dès l'arrivée : partout, ou sur ordinateur seulement. */
  compact?: keyof typeof SIZES;
}) {
  const size = SIZES[compact];
  // Étirée sur toute la largeur, la photo ne laisserait voir que des torses dans un bandeau bas :
  // sur ordinateur, elle se place à droite, plus petite, et se fond dans le bleu.
  const aside = compact !== "never";
  return (
    <div className="relative isolate overflow-hidden bg-navy">
      <div className={cn("absolute inset-0 -z-10", aside && "lg:left-[54%] lg:mask-[linear-gradient(to_right,transparent,black_40%)]")}>
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes={aside ? "(min-width: 1024px) 46vw, 100vw" : "100vw"}
          style={{ objectPosition: imagePosition }}
          className={cn("object-cover opacity-75", aside && "lg:opacity-90")}
        />
      </div>
      <div className={cn("absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/80 to-navy/10", aside && "lg:hidden")} />
      <Container className={size.box}>
        <h1 className={cn("font-display font-bold leading-[1.05] tracking-[-0.025em] text-white", size.title)}>{title}</h1>
        {description ? <p className={cn("text-base leading-relaxed text-on-dark-muted", size.text)}>{description}</p> : null}
      </Container>
    </div>
  );
}
