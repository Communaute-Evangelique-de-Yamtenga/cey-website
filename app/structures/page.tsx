import type { Metadata } from "next";
import { StructureCard } from "@/components/structures/StructureCard";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { getStructures } from "@/lib/structures";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Nos structures" };

export default async function StructuresPage() {
  const structures = await getStructures(await createClient());

  return (
    <div>
      <PageHero
        title="Nos structures"
        description="Enfants, jeunes, femmes et hommes : chacun trouve dans l'église une structure pour grandir, servir et être accompagné."
        image="/photos/jeunes.webp"
      />
      <Container className="py-16 sm:py-24">
        {structures.length === 0 ? (
          <p className="text-ink-muted">Les structures ne sont pas disponibles pour le moment.</p>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {structures.map((s) => (
              <StructureCard key={s.slug} structure={s} className="reveal aspect-[4/5] sm:aspect-[4/3] md:aspect-square lg:aspect-[5/4]" />
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
