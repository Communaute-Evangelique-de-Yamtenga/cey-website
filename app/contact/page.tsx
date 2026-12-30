import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { SocialIcon, type SocialNetwork } from "@/components/ui/SocialIcon";
import { structures } from "@/lib/content/structures";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Contact" };

function InfoRow({ icon, label, children }: { icon: IconName; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-5 lg:gap-4">
      <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-red">
        <Icon name={icon} variant="Bold" size={22} />
      </span>
      <div>
        <dt className="text-[15px] text-on-dark-muted">{label}</dt>
        <dd className="mt-1 text-[17px] font-medium leading-relaxed lg:mt-0 lg:text-base lg:leading-normal">{children}</dd>
      </div>
    </div>
  );
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ structure?: string | string[] }> }) {
  const { structure: slug } = await searchParams;
  const structure = structures.find((s) => s.slug === slug);
  const supabase = await createClient();
  const { data: infos } = await supabase.from("infos_contact").select("*").limit(1).single();
  const { data: localisations } = await supabase.from("localisations").select("*").eq("type", "principal").limit(1).single();

  const networks = ([
    { name: "Facebook", href: infos?.facebook },
    { name: "YouTube", href: infos?.youtube },
    { name: "TikTok", href: infos?.tiktok },
  ] satisfies { name: SocialNetwork; href?: string }[]).filter((n) => n.href && n.href !== "#");

  return (
    <div>
      <PageHero
        title="Nous contacter"
        description="Une question, une demande de prière, une visite ? Écrivez-nous ou passez nous voir."
        image="/photos/adoration.webp"
        imagePosition="50% 15%"
        compact="desktop"
      />

      <Container className="grid grid-cols-1 gap-14 py-20 sm:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:pb-20 lg:pt-7">
        <ContactForm
          key={structure?.slug}
          defaultMessage={structure ? `Bonjour, je souhaite rejoindre la structure ${structure.id} (${structure.full}).\n\n` : ""}
        />

        <div className="on-dark self-start rounded-[28px] bg-navy p-8 text-white sm:p-10 lg:p-5">
          <dl className="space-y-8 lg:space-y-3.5">
            {infos?.adresse && (
              <InfoRow icon="pin" label="Adresse">
                {infos.adresse}
                <Link href="/#Annexe_localisaion" className="mt-1 flex min-h-10 items-center lg:mt-0 lg:min-h-8 text-[15px] font-medium underline underline-offset-[5px]">
                  Voir les annexes
                </Link>
              </InfoRow>
            )}
            {infos?.telephone && <InfoRow icon="phone" label="Téléphone">{infos.telephone}</InfoRow>}
            {infos?.horaires && (
              <InfoRow icon="clock" label="Horaires d'accueil">
                <span className="whitespace-pre-line">{infos.horaires}</span>
              </InfoRow>
            )}
            {networks.length > 0 && (
              <InfoRow icon="network" label="Réseaux">
                <span className="mt-2 flex flex-wrap gap-2.5">
                  {networks.map((n) => (
                    <Button key={n.name} href={n.href} variant="ghost" size="sm">
                      <SocialIcon name={n.name} size={18} />
                      {n.name}
                    </Button>
                  ))}
                </span>
              </InfoRow>
            )}
          </dl>
        </div>
      </Container>

      {localisations?.iframe_url && (
        <Container className="pb-20 sm:pb-28">
          <iframe
            src={localisations.iframe_url}
            title="Carte du temple principal"
            className="h-[380px] w-full rounded-[28px] bg-blue-tint sm:h-[520px]"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </Container>
      )}
    </div>
  );
}
