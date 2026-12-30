import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StructureTabs } from "@/components/structures/StructureTabs";
import { StructureCard, structurePhoto } from "@/components/structures/StructureCard";
import { ActivityCard, type Activite } from "@/components/structures/ActivityCard";
import { PhotoPlaceholder } from "@/components/structures/PhotoPlaceholder";
import { cn } from "@/lib/cn";
import { bureauRoles } from "@/lib/content/structures";
import { filled, getStructures, isPastDate } from "@/lib/structures";
import { createClient } from "@/lib/supabase/server";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const structure = (await getStructures(await createClient())).find((s) => s.slug === slug);
  return structure
    ? { title: `${structure.sigle} — ${structure.name}`, description: structure.description ?? undefined }
    : { title: "Structures" };
}

export default async function StructurePage({ params }: Params) {
  const { slug } = await params;
  const supabase = await createClient();

  const [structures, { data: activites }, { data: bureau }, { data: galerie }] = await Promise.all([
    getStructures(supabase),
    supabase.from("structure_activites").select("*").eq("structure_slug", slug).order("ordre"),
    supabase.from("structure_bureau").select("*").eq("structure_slug", slug).order("ordre"),
    supabase.from("structure_galerie").select("*").eq("structure_slug", slug).order("ordre"),
  ]);

  const index = structures.findIndex((s) => s.slug === slug);
  if (index < 0) notFound();
  const structure = structures[index];
  const next = structures.length > 1 ? structures[(index + 1) % structures.length] : null;

  // Une activité « à venir » dont la date est passée rejoint les souvenirs.
  const isPast = (a: Activite & { type: string }) => a.type === "past" || isPastDate(a.date);
  const upcoming: Activite[] = (activites ?? []).filter((a) => !isPast(a));
  const past: Activite[] = (activites ?? []).filter(isPast);
  const photos = galerie ?? [];
  // Toutes les structures ont les mêmes blocs : une liste vide garde sa place, en attendant d'être remplie.
  // Une lecture en erreur (null) n'est pas une liste vide : on n'annonce alors rien.
  const members = bureau?.length === 0 ? bureauRoles.map((r) => ({ ...r, id: r.role, nom: "Nom à venir", photo: null })) : (bureau ?? []);
  const awaitingPast = activites !== null && past.length === 0;
  const awaitingPhotos = galerie !== null && photos.length === 0;

  return (
    <div>
      <section className="on-dark overflow-hidden bg-linear-to-b from-blue to-navy text-white">
        <Container className="pb-16 pt-8 sm:pb-24 sm:pt-10">
          <StructureTabs structures={structures} activeSlug={slug} />
          <div className="mt-12 grid grid-cols-1 items-center gap-12 sm:mt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <div>
              <h1 className="font-display">
                <span className="block text-[72px] font-bold leading-[0.9] tracking-[-0.03em] sm:text-[120px]">{structure.sigle}</span>
                <span className="mt-5 block max-w-[24ch] text-balance text-[26px] font-light leading-tight sm:text-[36px]">{structure.name}</span>
              </h1>
              {structure.description ? (
                <p className="mt-7 max-w-[56ch] text-base leading-relaxed text-on-dark-muted sm:text-lg">{structure.description}</p>
              ) : null}
              {structure.audience || structure.schedule ? (
                <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
                  {structure.audience ? <Fact icon="people" label="Pour qui">{structure.audience}</Fact> : null}
                  {structure.schedule ? <Fact icon="calendar" label="Rendez-vous">{structure.schedule}</Fact> : null}
                </dl>
              ) : null}
              <Button href={`/contact?structure=${slug}`} arrow className="mt-11">Rejoindre la structure</Button>
            </div>
            <div className="aspect-[5/4] overflow-hidden rounded-[28px]">
              <img src={structurePhoto(structure)} alt={structure.photo ? `Photo de la structure ${structure.sigle}` : ""} className="h-full w-full object-cover" />
            </div>
          </div>
        </Container>
      </section>

      {structure.mission ? (
        <Container className="py-20 sm:py-28">
          <h2 className="font-display text-2xl font-light text-red sm:text-[30px]">Notre mission</h2>
          <p
            className={cn(
              "mt-4 max-w-[34em] whitespace-pre-line text-pretty font-display text-ink",
              structure.mission.length <= 320
                ? "text-[26px] font-medium leading-[1.3] tracking-[-0.01em] sm:text-[38px]"
                : "text-lg leading-relaxed sm:text-[22px] sm:leading-relaxed"
            )}
          >
            {structure.mission}
          </p>
        </Container>
      ) : null}

      {upcoming.length > 0 ? (
        <section className="bg-blue-tint">
          <Container className="py-20 sm:py-28">
            <SectionHeading lead="Les activités" title="à venir" />
            <div
              className={cn(
                "mt-10 grid grid-cols-1 gap-6",
                upcoming.length > 1 && "sm:grid-cols-2",
                upcoming.length > 2 && upcoming.length !== 4 && "lg:grid-cols-3"
              )}
            >
              {upcoming.map((a) => (
                <ActivityCard key={a.id} activity={a} wide={upcoming.length === 1} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {members.length > 0 || structure.boardPhoto ? (
        <Container className="py-20 sm:py-28">
          <SectionHeading lead="Ils la conduisent," title="le bureau" />
          {structure.boardPhoto ? (
            <div className="photo-open mt-10 overflow-hidden rounded-[28px]">
              <img src={structure.boardPhoto} alt={`Le bureau de la structure ${structure.sigle}`} loading="lazy" className="h-[280px] w-full object-cover sm:h-[480px]" />
            </div>
          ) : (
            <PhotoPlaceholder label="Photo du bureau à venir" className="mt-10 h-[280px] rounded-[28px] sm:h-[480px]" />
          )}
          {members.length > 0 ? (
            <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {members.map((m) => {
                const name = filled(m.nom);
                return (
                  <li key={m.id} className="flex items-center gap-5">
                    {m.photo ? (
                      <img src={m.photo} alt="" loading="lazy" className="h-24 w-24 flex-none rounded-full object-cover" />
                    ) : (
                      <span className="flex h-24 w-24 flex-none items-center justify-center rounded-full bg-blue-tint text-blue">
                        <Icon name="people" variant="Bold" size={32} />
                      </span>
                    )}
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-semibold leading-tight text-ink">{name ?? m.role}</h3>
                      {name ? <p className="mt-1 text-[15px] font-medium text-red">{m.role}</p> : null}
                      {filled(m.mission) ? <p className="mt-1 text-[15px] leading-relaxed text-ink-muted">{m.mission}</p> : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </Container>
      ) : null}

      {past.length > 0 || photos.length > 0 || awaitingPast || awaitingPhotos ? (
        <section className="on-dark bg-navy text-white">
          <Container className="py-20 sm:py-28">
            <SectionHeading lead="Ce que nous avons vécu," title="nos souvenirs" tone="dark" />
            {past.length > 0 ? (
              <ul className="mt-10 border-t border-white/20">
                {past.map((a) => (
                  <li key={a.id} className="grid grid-cols-[88px_1fr] items-center gap-x-5 gap-y-1 border-b border-white/20 py-5 sm:grid-cols-[140px_1fr_auto] sm:gap-x-8">
                    {a.photo ? (
                      <img src={a.photo} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
                    ) : (
                      <span className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-navy-soft text-on-dark-muted">
                        <Icon name="calendar" variant="Bold" size={24} />
                      </span>
                    )}
                    <div>
                      <h3 className="font-display text-xl font-semibold leading-tight sm:text-2xl">{a.title}</h3>
                      <p className="mt-1.5 max-w-[60ch] text-[15px] leading-relaxed text-on-dark-muted">{a.description}</p>
                    </div>
                    {filled(a.date) ? <p className="font-num text-[15px] text-on-dark-muted max-sm:col-start-2">{a.date}</p> : null}
                  </li>
                ))}
              </ul>
            ) : null}
            {awaitingPast ? (
              <ul className="mt-10 border-t border-white/20">
                {[1, 2].map((n) => (
                  <li key={n} className="grid grid-cols-[88px_1fr] items-center gap-x-5 border-b border-white/20 py-5 sm:grid-cols-[140px_1fr] sm:gap-x-8">
                    <span className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-navy-soft text-on-dark-muted">
                      <Icon name="calendar" variant="Bold" size={24} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold leading-tight sm:text-2xl">Souvenir à venir</h3>
                      <p className="mt-1.5 max-w-[60ch] text-[15px] leading-relaxed text-on-dark-muted">Le récit de cette activité sera publié ici.</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : null}
            {awaitingPhotos ? (
              <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                {[1, 2, 3].map((n) => (
                  <PhotoPlaceholder key={n} label="Photo à venir" tone="dark" className={cn("aspect-[4/3] rounded-[20px] sm:rounded-[24px]", n === 3 && "max-lg:col-span-2 max-lg:aspect-[8/3]")} />
                ))}
              </div>
            ) : null}
            {photos.length > 0 ? (
              <div className="mt-12 columns-2 gap-3 sm:gap-4 lg:columns-3">
                {photos.map((p) => (
                  <img key={p.id} src={p.url} alt="" loading="lazy" className="mb-3 w-full break-inside-avoid rounded-[20px] sm:mb-4 sm:rounded-[24px]" />
                ))}
              </div>
            ) : null}
          </Container>
        </section>
      ) : null}

      <Container className="grid grid-cols-1 gap-6 py-20 sm:py-28 lg:grid-cols-2">
        <div className="flex flex-col items-start justify-center rounded-[28px] bg-blue-tint p-8 sm:p-12">
          <h2 className="font-display text-[34px] leading-[1.08] tracking-[-0.02em] text-ink sm:text-[46px]">
            <span className="block font-light">Envie de</span>
            <span className="block font-bold">nous rejoindre&nbsp;?</span>
          </h2>
          <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-ink-muted sm:text-[17px]">
            Laissez-nous un message : nous vous mettrons en lien avec la structure {structure.sigle}.
          </p>
          <Button href={`/contact?structure=${slug}`} arrow className="mt-7">Écrire un message</Button>
        </div>
        {next ? <StructureCard structure={next} lead="Découvrir aussi" className="min-h-[380px]" /> : null}
      </Container>
    </div>
  );
}

function Fact({ icon, label, children }: { icon: IconName; label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-white text-blue">
        <Icon name={icon} variant="Bold" size={22} />
      </span>
      <div>
        <dt className="text-sm text-on-dark-muted">{label}</dt>
        <dd className="text-base font-semibold">{children}</dd>
      </div>
    </div>
  );
}
