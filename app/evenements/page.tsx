import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProgramList } from "@/components/events/ProgramList";
import { PageHero } from "@/components/ui/PageHero";
import { EventCard } from "@/components/events/EventCard";

export const metadata: Metadata = { title: "Événements" };

export default async function EvenementsPage() {
  const supabase = await createClient();
  const [{ data: weeklyProgram }, { data: upcomingEvents }] = await Promise.all([
    supabase.from("programme").select("id, day, title, hours").order("ordre", { ascending: true }),
    supabase.from("evenements").select("id, title, description, date, tag, tag_accent").order("date", { ascending: true }),
  ]);

  return (
    <div>
      <PageHero
        title={<><span className="font-light">Événements</span> &amp; programme</>}
        description="Le rythme de la semaine, les grands rendez-vous et les programmes spéciaux."
        image="/photos/ecoute.webp"
      />

      <section className="bg-blue-tint">
        <Container className="grid grid-cols-1 gap-10 py-20 sm:py-28 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          {/* Le titre ne colle que dans sa propre colonne : il ne peut pas passer sous les cartes. */}
          <div>
            <SectionHeading lead="Les prochains" title="grands rendez-vous" className="lg:sticky lg:top-36" />
          </div>
          <div className="flex flex-col gap-4">
            {(!upcomingEvents || upcomingEvents.length === 0) ? (
              <p className="text-ink-muted">Aucun événement à venir.</p>
            ) : upcomingEvents.map((event) => (
              <div key={event.id} className="reveal">
                <EventCard event={{
                  day: new Date(event.date).getDate().toString().padStart(2, "0"),
                  month: new Date(event.date).toLocaleDateString("fr-FR", { month: "short" }).toUpperCase().replace(".", ""),
                  title: event.title,
                  description: event.description,
                  tag: event.tag,
                  tagAccent: event.tag_accent,
                }} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-20 sm:py-28">
        <SectionHeading lead="Chaque semaine," title="le programme standard" />
        <div className="mt-11">
          <ProgramList items={weeklyProgram} />
        </div>
        <div className="mt-11 flex items-start gap-5 rounded-[28px] bg-red p-7 text-white sm:items-center sm:p-8">
          <Icon name="announce" variant="Bold" size={38} className="flex-none" />
          <div>
            <h3 className="font-display text-[22px] font-semibold">Programmes imprévus</h3>
            <p className="mt-1 max-w-[70ch] text-[15px] leading-relaxed">
              Les changements de dernière minute sont annoncés sur le bandeau d&apos;annonces de
              l&apos;accueil et sur nos réseaux.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
