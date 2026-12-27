import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { PageHero } from "@/components/ui/PageHero";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Pasteurs" };

function Portrait({ photo, name }: { photo?: string | null; name: string }) {
  return photo ? (
    <img
      src={photo}
      alt={name}
      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-105"
    />
  ) : (
    <ImagePlaceholder caption="Photo" className="h-full w-full" />
  );
}

export default async function PasteursPage() {
  const supabase = await createClient();
  const { data: pastors } = await supabase
    .from("pasteurs")
    .select("*")
    .order("ordre", { ascending: true })
    .order("created_at", { ascending: true })
    .order("id", { ascending: true });

  const [first, ...others] = pastors ?? [];

  return (
    <div>
      <PageHero
        title="Nos pasteurs"
        description="Des bergers au service de la communauté — enseignement, accompagnement et prière."
        image="/photos/bible.webp"
      />

      <Container className="py-20 sm:py-28">
        {!first ? (
          <p className="text-ink-muted">Aucun pasteur pour le moment.</p>
        ) : (
          <article className="group grid grid-cols-1 items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <div className="aspect-[4/5] overflow-hidden rounded-[28px] bg-blue-tint">
              <Portrait photo={first.photo} name={first.name} />
            </div>
            <div>
              <h2 className="font-display text-[40px] leading-[1.05] tracking-[-0.025em] text-ink sm:text-[60px]">
                <span className="block font-light">{first.role}</span>
                <span className="block font-bold">{first.name}</span>
              </h2>
              <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-ink-muted sm:text-lg">{first.description}</p>
            </div>
          </article>
        )}

        {others.length > 0 ? (
          <div className="mt-20 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <article key={p.id} className="reveal group">
                <div className="aspect-[4/5] overflow-hidden rounded-[28px] bg-blue-tint">
                  <Portrait photo={p.photo} name={p.name} />
                </div>
                <h3 className="mt-5 font-display text-[26px] font-semibold leading-tight text-ink">{p.name}</h3>
                <p className="mt-1 text-[15px] font-medium text-red">{p.role}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{p.description}</p>
              </article>
            ))}
          </div>
        ) : null}
      </Container>
    </div>
  );
}
