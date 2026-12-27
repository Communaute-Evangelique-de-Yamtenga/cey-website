import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { cn } from "@/lib/cn";
import { chorales, prayerCell, socialAction } from "@/lib/content/groups";

export const metadata: Metadata = { title: "Groupes" };

const FEATURES = [
  { ...prayerCell, id: "intercession", photo: "/photos/intercession.webp", alt: "Une femme à genoux prie au micro", position: "50% 45%" },
  { ...socialAction, id: "action-sociale", photo: "/photos/fidele.webp", alt: "Des membres de l'assemblée pendant le culte", position: "60% 60%" },
];

export default function GroupesPage() {
  return (
    <div>
      <PageHero
        title="Nos groupes"
        description="Prière, louange et solidarité : trois manières de servir Dieu et le quartier."
        image="/photos/musiciens.webp"
      />

      <Container className="space-y-20 py-20 sm:space-y-28 sm:py-28">
        {FEATURES.map((f, i) => (
          <section key={f.id} id={f.id} className="grid scroll-mt-28 grid-cols-1 items-center gap-9 lg:grid-cols-2 lg:gap-20">
            <div className={cn("photo-open relative aspect-[5/4] overflow-hidden rounded-[28px]", i % 2 === 1 && "lg:order-2")}>
              <Image src={f.photo} alt={f.alt} fill sizes="(min-width: 1024px) 600px, 100vw" style={{ objectPosition: f.position }} className="object-cover" />
            </div>
            <div>
              <SectionHeading lead={f.label} title={f.title} description={f.description} />
              <p className="mt-7 flex items-start gap-3 rounded-3xl bg-blue-tint p-5 text-[15px] font-medium leading-relaxed text-ink">
                <Icon name="calendar" variant="Bold" size={24} className="flex-none text-blue" />
                {f.schedule}
              </p>
            </div>
          </section>
        ))}
      </Container>

      <section id="louange" className="on-dark scroll-mt-20 bg-navy">
        <Container className="py-20 sm:py-28">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHeading lead="Louange & adoration" title="chorales et groupes" tone="dark" />
            <TextLink href="/medias?categorie=Louanges+%26+Adoration" tone="dark">Écouter leurs prestations</TextLink>
          </div>
          <div className="photo-open relative mt-12 aspect-[4/3] overflow-hidden rounded-[28px] sm:aspect-[21/9]">
            <Image src="/photos/louange.webp" alt="La chorale chante devant l'assemblée" fill sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover object-[50%_40%]" />
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-x-12 sm:grid-cols-2">
            {chorales.map((c) => (
              <li key={c.name} className="flex items-center gap-5 border-b border-white/15 py-6 text-white">
                <Icon name="music" variant="Bold" size={26} className="flex-none text-blue-muted" />
                <span className="flex-1 font-display text-2xl font-semibold leading-tight sm:text-[28px]">{c.name}</span>
                <span className="text-sm text-on-dark-muted">{c.kind}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}
