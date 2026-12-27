import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { createClient } from "@/lib/supabase/server";

export async function PastorsTeaser() {
  const supabase = await createClient();
  const { data: pastors } = await supabase
    .from("pasteurs")
    .select("id, name, role, photo, ordre, created_at")
    .order("ordre", { ascending: true })
    .order("created_at", { ascending: true })
    .order("id", { ascending: true });

  return (
    <Container className="py-20 text-center sm:py-28">
      <SectionHeading lead="Ils veillent sur l'église," title="nos pasteurs" align="center" />
      <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-10">
        {(pastors ?? []).map((p) => (
          <div key={p.id} className="group w-[150px] sm:w-[184px]">
            <div className="aspect-[4/5] overflow-hidden rounded-[24px] bg-blue-tint">
              {p.photo ? (
                <img
                  src={p.photo}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-105"
                />
              ) : (
                <ImagePlaceholder caption="Photo" className="h-full w-full" />
              )}
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-tight text-ink">{p.name}</h3>
            <p className="mt-1 text-sm text-ink-muted">{p.role}</p>
          </div>
        ))}
      </div>
      <TextLink href="/pasteurs" className="mt-9">Faire connaissance</TextLink>
    </Container>
  );
}
