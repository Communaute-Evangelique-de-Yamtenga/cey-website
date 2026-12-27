import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { ProgramList } from "@/components/events/ProgramList";
import { createClient } from "@/lib/supabase/server";

export async function WeeklyProgram() {
  const supabase = await createClient();
  const { data: weeklyProgram } = await supabase
    .from("programme")
    .select("id, day, title, hours")
    .order("ordre", { ascending: true });

  return (
    <Container className="py-20 sm:py-28">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <div className="lg:sticky lg:top-36">
          <SectionHeading lead="Chaque semaine," title="on se retrouve" />
          <TextLink href="/evenements" className="mt-4">Tous les événements</TextLink>
          <div className="photo-open relative mt-6 hidden aspect-[4/3] overflow-hidden rounded-[28px] lg:block">
            <Image src="/photos/jeunes.webp" alt="Des membres de l'assemblée suivent la lecture" fill sizes="480px" className="object-cover" />
          </div>
          </div>
        </div>
        <ProgramList items={weeklyProgram} />
      </div>
    </Container>
  );
}
