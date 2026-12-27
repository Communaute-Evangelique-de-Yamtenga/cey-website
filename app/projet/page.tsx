import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { OrangeMoneyCard } from "@/components/projet/OrangeMoneyCard";
import { SupportForm } from "@/components/projet/SupportForm";
import { PhotoRail } from "@/components/projet/PhotoRail";
import { VideoPlayer } from "@/components/projet/VideoPlayer";
import { chantier, etapes, facade, videos, vues } from "@/lib/content/construction";
import { createClient } from "@/lib/supabase/server";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Bâtissons le nouveau temple",
  description: "Découvrez la maquette et l'avancement du nouveau temple de la Communauté Évangélique de Yamtenga, et contribuez par Orange Money.",
};

export default async function ProjetPage() {
  const supabase = await createClient();
  const [{ data: chantierPhotos }, { data: templeData }] = await Promise.all([
    supabase.from("chantier_photos").select("id, url, caption").order("ordre", { ascending: true }),
    supabase.from("temple_image").select("url, caption").order("updated_at", { ascending: false }).limit(1),
  ]);
  // Image et photos ajoutées depuis le dashboard, en complément des visuels du site.
  const temple = templeData?.[0] ?? null;
  const photos = [...(chantierPhotos ?? []).map((p) => ({ url: p.url, caption: p.caption ?? "" })), ...chantier];

  return (
    <div>
      <section className="on-dark bg-navy">
        <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-24">
          <div>
            <h1 className="font-display text-[46px] font-bold leading-[1.02] tracking-[-0.025em] text-white sm:text-[64px] xl:text-[76px]">
              <span className="block font-light">Bâtissons</span>le nouveau temple
            </h1>
            <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-on-dark-muted sm:text-lg">
              Le chantier a commencé à Yamtenga. Chaque don, petit ou grand, nous rapproche du jour où nous y louerons Dieu ensemble.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Button href="#soutenir" arrow>Contribuer maintenant</Button>
              <TextLink href="#visite" tone="dark">Visiter le futur temple</TextLink>
            </div>
          </div>
          <figure>
            <Image
              src={temple?.url ?? facade.url}
              alt={temple ? temple.caption || "Nouveau temple" : facade.alt}
              width={1600}
              height={900}
              priority
              sizes="(min-width: 1024px) 680px, 100vw"
              className="aspect-[16/11] w-full rounded-[28px] object-cover"
            />
            <figcaption className="mt-3 text-[15px] text-on-dark-muted">{temple?.caption || "Le futur temple, en image de synthèse"}</figcaption>
          </figure>
        </Container>
      </section>

      <section className="bg-red text-white">
        <Container className="py-16 sm:py-24">
          <figure className="reveal mx-auto max-w-[980px] text-center">
            <blockquote className="text-balance font-display text-[30px] font-light leading-[1.2] tracking-[-0.015em] sm:text-[44px] lg:text-[54px]">
              «&nbsp;Montez sur la montagne, apportez du bois, <strong className="font-bold">et bâtissez la maison</strong>&nbsp;: j&apos;en aurai de la joie, et je serai glorifié, dit l&apos;Éternel.&nbsp;»
            </blockquote>
            <figcaption className="mt-7 text-lg font-semibold">Aggée 1:8</figcaption>
          </figure>
        </Container>
      </section>

      <section id="chantier" className="scroll-mt-20">
        <Container className="py-20 sm:py-28">
          <SectionHeading lead="Aujourd'hui," title="le chantier avance" description="Au sol, on reconnaît déjà la forme du futur temple. Voici le terrain, vu du ciel." />
          <PhotoRail label="Photos du chantier" photos={photos} className="mt-10" />

          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {etapes.map((etape) => {
              const current = etape.status === "current";
              return (
                <li key={etape.label} className={cn("rounded-[28px] p-7", current ? "bg-blue text-white" : "bg-blue-tint text-ink")}>
                  <p className={cn("flex items-center gap-2.5 text-[15px] font-medium", current ? "text-white" : "text-ink-muted")}>
                    <Icon name={current ? "timer" : "clock"} variant="Bold" size={24} />
                    {current ? "En cours" : "À venir"}
                  </p>
                  <h3 className="mt-7 font-display text-[26px] font-semibold leading-tight">{etape.label}</h3>
                  <p className={cn("mt-2 text-base leading-relaxed", current ? "text-on-dark-muted" : "text-ink-muted")}>{etape.detail}</p>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <section id="visite" className="on-dark scroll-mt-20 overflow-hidden bg-navy">
        <Container className="py-20 sm:py-28">
          <SectionHeading tone="dark" lead="Demain," title="la maison que nous bâtissons" description="Entrez, avancez dans l'allée, montez à la tribune : voici le temple tel qu'il sera une fois terminé." />
          <VideoPlayer video={videos.temple} className="mt-10" />
          <PhotoRail tone="dark" label="Vues du futur temple" photos={vues} className="mt-14" />
          <div className="mt-20 grid items-center gap-8 border-t border-white/20 pt-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h3 className="font-display text-[30px] leading-[1.1] tracking-[-0.02em] text-white sm:text-[40px]">
                <span className="block font-light">Et aussi,</span>
                <span className="block font-bold">un centre de formation</span>
              </h3>
              <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-on-dark-muted sm:text-[17px]">
                Un bâtiment sur deux niveaux accompagnera le temple.
              </p>
              <Button href="#soutenir" arrow className="mt-7">Contribuer maintenant</Button>
            </div>
            <VideoPlayer video={videos.formation} />
          </div>
        </Container>
      </section>

      <section id="soutenir" className="scroll-mt-20 bg-blue-tint">
        <Container className="py-20 sm:py-28">
          <SectionHeading lead="Apportez" title="votre pierre" description="Envoyez votre don directement au numéro Orange Money de l'église, du montant que vous voulez." />
          <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
            <div className="lg:sticky lg:top-36"><OrangeMoneyCard /></div>
            <div className="rounded-[28px] bg-white p-6 sm:p-10"><SupportForm /></div>
          </div>
        </Container>
      </section>
    </div>
  );
}
