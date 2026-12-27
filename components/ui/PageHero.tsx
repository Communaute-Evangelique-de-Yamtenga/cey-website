import type { ReactNode } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";

export function PageHero({
  title,
  description,
  image,
}: {
  title: ReactNode;
  description?: ReactNode;
  image: string;
}) {
  return (
    <div className="relative isolate overflow-hidden bg-navy">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-10 object-cover object-[50%_30%] opacity-75" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/80 to-navy/10" />
      <Container className="py-20 sm:py-28">
        <h1 className="font-display text-[42px] font-bold leading-[1.05] tracking-[-0.025em] text-white sm:text-[64px]">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-on-dark-muted sm:text-lg">{description}</p>
        ) : null}
      </Container>
    </div>
  );
}
