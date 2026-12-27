import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createClient } from "@/lib/supabase/server";

export async function AnnouncementsBanner() {
  const supabase = await createClient();
  const [{ data: announcements }, { data: heroImage }] = await Promise.all([
    supabase
      .from("annonces")
      .select("id, text, date")
      .eq("active", true)
      .order("created_at", { ascending: false })
      .limit(6),
    supabase.from("hero_image").select("*").order("created_at", { ascending: false }).limit(1).single(),
  ]);

  return (
    <Container className="py-20 sm:py-28">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        {heroImage ? (
          <figure>
            {/* Affiche gérée depuis l'administration : jamais recadrée. */}
            <img
              src={heroImage.url}
              alt={heroImage.caption || "Affiche à la une"}
              className="w-full rounded-[28px] shadow-[0_30px_60px_-24px_rgba(17,20,61,0.45)]"
            />
            {heroImage.caption ? (
              <figcaption className="mt-4 text-[15px] text-ink-muted">{heroImage.caption}</figcaption>
            ) : null}
          </figure>
        ) : null}
        <div className={heroImage ? undefined : "lg:col-span-2"}>
          <SectionHeading lead="À la une" title="Les annonces" />
          {!announcements || announcements.length === 0 ? (
            <p className="mt-6 text-ink-muted">Aucune annonce pour le moment.</p>
          ) : (
            <ul className="mt-7 divide-y divide-border">
              {announcements.map((a) => (
                <li key={a.id} className="reveal flex items-start gap-4 py-5">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-red-tint text-red">
                    <Icon name="announce" variant="Bold" size={22} />
                  </span>
                  <div>
                  <p className="text-[17px] font-medium leading-snug text-ink">{a.text}</p>
                  <p className="mt-1.5 font-num text-sm text-ink-faint">{a.date}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Container>
  );
}
