import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { PageHero } from "@/components/ui/PageHero";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Pasteurs" };

function Portrait({ photo, name, sizes, main = false }: { photo?: string | null; name: string; sizes: string; main?: boolean }) {
  return photo ? (
    <Image
      src={photo}
      alt={name}
      fill
      sizes={sizes}
      preload={main}
      // Un hébergeur non déclaré dans next.config ferait échouer la page : sa photo est servie telle quelle.
      unoptimized={!/^(\/|https:\/\/res\.cloudinary\.com\/)/.test(photo)}
      className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-105"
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
        imagePosition="50% 0%"
        compact="always"
      />

      <Container className="pb-20 pt-8 sm:pb-24">
        {!first ? (
          <p className="text-ink-muted">Aucun pasteur pour le moment.</p>
        ) : (
          <article className="group grid grid-cols-1 items-center gap-5 md:grid-cols-[auto_1fr] md:gap-12">
            {/* La hauteur suit la fenêtre, pour que le portrait se voie en entier sans défiler. */}
            <div className="relative aspect-[4/5] h-60 overflow-hidden rounded-[28px] bg-blue-tint max-md:w-48 md:h-[clamp(14rem,calc(100dvh-19rem),26rem)]">
              <Portrait photo={first.photo} name={first.name} sizes="(min-width: 768px) 333px, 192px" main />
            </div>
            <div>
              <h2 className="font-display text-[32px] leading-[1.05] tracking-[-0.025em] text-ink sm:text-[48px]">
                <span className="block font-light">{first.role}</span>
                <span className="block font-bold">{first.name}</span>
              </h2>
              <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink-muted sm:text-lg">{first.description}</p>
            </div>
          </article>
        )}

        {others.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-border pt-12 md:grid-cols-2">
            {others.map((p) => (
              <article key={p.id} className="reveal group flex items-center gap-5 sm:gap-7">
                <div className="relative aspect-[4/5] w-28 flex-none overflow-hidden rounded-[20px] bg-blue-tint sm:w-40 sm:rounded-[24px]">
                  <Portrait photo={p.photo} name={p.name} sizes="(min-width: 640px) 160px, 112px" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-[22px] font-semibold leading-tight text-ink sm:text-[26px]">{p.name}</h3>
                  <p className="mt-1 text-[15px] font-medium text-red">{p.role}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{p.description}</p>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </Container>
    </div>
  );
}
