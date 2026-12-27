import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { EventCard } from "@/components/events/EventCard";
import { createClient } from "@/lib/supabase/server";
import { cn } from "@/lib/cn";
import type { ChurchEvent } from "@/lib/types";

export async function UpcomingEvents() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("evenements")
    .select("id, title, description, date, tag, tag_accent")
    .gte("date", new Date().toISOString().split("T")[0])
    .order("date", { ascending: true })
    .limit(6);

  const events: ChurchEvent[] = (data ?? []).map((e) => {
    const d = new Date(e.date);
    return {
      day: String(d.getDate()).padStart(2, "0"),
      month: d.toLocaleDateString("fr-FR", { month: "short" }).toUpperCase().replace(".", ""),
      title: e.title,
      description: e.description ?? "",
      tag: e.tag ?? "",
      tagAccent: (e.tag_accent as ChurchEvent["tagAccent"]) ?? "blue",
    };
  });

  return (
    <section className="bg-blue-tint">
      <Container className="py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading lead="À venir," title="nos événements" />
          <TextLink href="/evenements">Voir tout</TextLink>
        </div>
        <div className={cn("mt-11 grid grid-cols-1 gap-5 sm:grid-cols-2", events.length !== 2 && events.length !== 4 && "lg:grid-cols-3")}>
          {events.length === 0 ? (
            <p className="text-ink-muted col-span-full">Aucun événement à venir.</p>
          ) : events.map((event) => (
            <EventCard key={event.title + event.day} event={event} size="sm" />
          ))}
        </div>
      </Container>
    </section>
  );
}
