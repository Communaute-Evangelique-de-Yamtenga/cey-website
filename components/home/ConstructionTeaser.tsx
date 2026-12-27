import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { facade } from "@/lib/content/construction";
import { createClient } from "@/lib/supabase/server";

export async function ConstructionTeaser() {
  const supabase = await createClient();
  const { data } = await supabase.from("temple_image").select("url, caption").order("updated_at", { ascending: false }).limit(1);
  const image = data?.[0] ?? { url: facade.url, caption: facade.alt };

  return (
    <Container className="py-20 sm:py-28">
      <div className="grid grid-cols-1 items-end gap-x-16 gap-y-7 lg:grid-cols-2">
        <SectionHeading lead="Bâtissons" title="le nouveau temple" />
        <div>
          <p className="max-w-[52ch] text-base leading-relaxed text-ink-muted sm:text-[17px]">
            Chaque don, chaque sac de ciment et chaque heure de travail rapproche la
            communauté de son nouveau lieu de culte.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Button href="/projet#soutenir" arrow>Soutenir le projet</Button>
            <TextLink href="/projet">Découvrir le chantier</TextLink>
          </div>
        </div>
      </div>
      <div className="photo-open mt-12 overflow-hidden rounded-[28px]">
        <img
          src={image.url}
          alt={image.caption || "Nouveau temple"}
          loading="lazy"
          className="h-[300px] w-full object-cover sm:h-[520px]"
        />
      </div>
    </Container>
  );
}
