import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { TextLink } from "@/components/ui/TextLink";
import { PageHero } from "@/components/ui/PageHero";
import { MediaCardLarge } from "@/components/media/MediaCard";
import { cn } from "@/lib/cn";
import { mediaCategories, mediaItems } from "@/lib/content/media";
import type { MediaItem } from "@/lib/types";

export const metadata: Metadata = { title: "Médias" };

const ALL = "Tout";

type YTVideo = { videoId: string; title: string; date: string; thumbnail: string; url: string; source?: string };

function ytToMediaItem(v: YTVideo, category: string): MediaItem {
  return { title: v.title, category, duration: "", date: v.date, videoId: v.videoId, thumbnail: v.thumbnail, url: v.url, source: (v.source as MediaItem["source"]) ?? "youtube" };
}

export default async function MediasPage({
  searchParams,
}: {
  searchParams: Promise<{ categorie?: string }>;
}) {
  const { categorie } = await searchParams;
  const active = categorie && (mediaCategories as readonly string[]).includes(categorie) ? categorie : ALL;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "https://cey-website.vercel.app";
  const res = await fetch(`${siteUrl}/api/youtube`, { cache: "no-store" });
  const ytData = res.ok ? await res.json() : { error: `API médias indisponible (${res.status})` };

  const ytItems: MediaItem[] = [
    ...(ytData.culte ?? []).map((v: YTVideo) => ytToMediaItem(v, "Cultes de dimanche")),
    ...(ytData.louange ?? []).map((v: YTVideo) => ytToMediaItem(v, "Louanges & Adoration")),
    ...(ytData.etude ?? []).map((v: YTVideo) => ytToMediaItem(v, "Études bibliques")),
    ...(ytData.priere ?? []).map((v: YTVideo) => ytToMediaItem(v, "Mois de prière")),
    ...(ytData.enseignement ?? []).map((v: YTVideo) => ytToMediaItem(v, "Enseignements")),
    ...(ytData.autres ?? []).map((v: YTVideo) => ytToMediaItem(v, "Autres")),
  ];

  const ytCategories = new Set(ytItems.map((i) => i.category));
  const fallbackItems = mediaItems.filter((m) => !ytCategories.has(m.category));
  const seen = new Set<string>();
  const allItems = [...ytItems, ...fallbackItems].filter((i) => {
    const keyId = i.videoId ?? "";
    const keyTitle = i.title.trim().toLowerCase();
    if (keyId && seen.has(keyId)) return false;
    if (keyTitle && seen.has(keyTitle)) return false;
    if (keyId) seen.add(keyId);
    if (keyTitle) seen.add(keyTitle);
    return true;
  });

  const items = active === ALL ? allItems : allItems.filter((m) => m.category === active);

  return (
    <div>
      <PageHero
        title="Médias"
        description="Cultes, louange, études bibliques, prières et enseignements — revivez chaque moment, où que vous soyez."
        image="/photos/louange.webp"
      />

      <Container className="py-12 sm:py-16">
        <nav aria-label="Catégories de vidéos" className="-mx-5 flex gap-2.5 overflow-x-auto px-5 py-1.5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {[ALL, ...mediaCategories].map((cat) => {
            const isActive = cat === active;
            return (
              <Link
                key={cat}
                href={cat === ALL ? "/medias" : `/medias?categorie=${encodeURIComponent(cat)}`}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 flex-none items-center rounded-full border px-5 text-[15px] font-medium transition-colors",
                  isActive
                    ? "border-blue bg-blue text-white"
                    : "border-border-strong bg-white text-ink hover:border-ink"
                )}
              >
                {cat}
              </Link>
            );
          })}
        </nav>

        <div className="mt-14 space-y-20">
          {active === ALL ? (
            mediaCategories.map((key) => {
              const sectionItems = allItems.filter((m) => m.category === key);
              if (sectionItems.length === 0) return null;

              const displayItems = sectionItems.slice(0, key === "Autres" ? 6 : 3);

              return (
                <section key={key}>
                  <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
                    <h2 className="font-display text-[30px] font-bold leading-tight tracking-[-0.02em] text-ink sm:text-[38px]">{key}</h2>
                    <TextLink href={`/medias?categorie=${encodeURIComponent(key)}`}>
                      Voir tout<span className="sr-only"> : {key}</span>
                    </TextLink>
                  </div>
                  <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {displayItems.map((item) => <MediaCardLarge key={item.videoId ?? item.title} item={item} />)}
                  </div>
                </section>
              );
            })
          ) : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => <MediaCardLarge key={item.videoId ?? item.title} item={item} />)}
            </div>
          )}
        </div>

        {active !== ALL && items.length === 0 ? (
          <p className="mt-10 text-center text-ink-muted">
            Aucun média dans cette catégorie pour le moment.
          </p>
        ) : null}

        <div className="on-dark mt-20 flex flex-col items-start justify-between gap-7 rounded-[28px] bg-navy p-8 sm:p-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-[30px] font-bold leading-tight text-white sm:text-[36px]">Suivez-nous pour ne rien manquer</h2>
            <p className="mt-2 text-base text-on-dark-muted">
              Les directs et les nouvelles vidéos sont publiés sur nos réseaux.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="https://www.facebook.com/communauteevangeliquedeyamtenga" variant="light" size="sm"><SocialIcon name="Facebook" size={18} />Facebook</Button>
            <Button href="https://www.youtube.com/@egliseadcey" size="sm"><SocialIcon name="YouTube" size={18} />YouTube</Button>
            <Button href="#" variant="ghost" size="sm"><SocialIcon name="TikTok" size={18} />TikTok</Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
