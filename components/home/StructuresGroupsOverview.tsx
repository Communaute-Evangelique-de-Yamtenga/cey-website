import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { structuresMenu, groupesMenu } from "@/lib/content/nav";

// Même ordre que groupesMenu : intercession, louange, action sociale.
const GROUP_PHOTOS: { src: string; position: string; icon: IconName }[] = [
  { src: "/photos/priere.webp", position: "50% 70%", icon: "heart" },
  { src: "/photos/musiciens.webp", position: "62% 50%", icon: "music" },
  { src: "/photos/ecoute.webp", position: "50% 60%", icon: "people" },
];

export function StructuresGroupsOverview() {
  return (
    <section className="overflow-hidden bg-blue text-white on-dark">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          lead="Chacun a sa place :"
          title="structures & groupes"
          description="Jeunesse, familles, intercession, louange et action sociale."
          tone="dark"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {groupesMenu.map((g, i) => (
            <Link
              key={g.label}
              href={g.href}
              className="reveal group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[28px] p-7 sm:max-md:aspect-video"
            >
              <Image
                src={GROUP_PHOTOS[i].src}
                alt=""
                fill
                sizes="(min-width: 768px) 1000px, 250vw"
                style={{ objectPosition: GROUP_PHOTOS[i].position }}
                className="-z-20 object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
              />
              <span className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/45 via-40% to-transparent" />
              <span className="mb-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-blue">
                <Icon name={GROUP_PHOTOS[i].icon} variant="Bold" size={26} />
              </span>
              <span className="flex items-end justify-between gap-4">
                <span>
                  <span className="block font-display text-[26px] font-semibold leading-tight">{g.label}</span>
                  <span className="mt-1.5 block text-[15px] text-on-dark-muted">{g.sub}</span>
                </span>
                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-white text-red transition-colors duration-300 group-hover:bg-red group-hover:text-white">
                  <Icon name="arrow" size={20} />
                </span>
              </span>
            </Link>
          ))}
        </div>

        <h3 className="mt-14 font-display text-2xl font-semibold">Nos structures</h3>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {structuresMenu.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group flex items-start justify-between gap-3 rounded-3xl border border-white/30 px-6 py-5 transition-colors duration-300 hover:border-white hover:bg-white hover:text-blue"
            >
              <span>
                <span className="block font-display text-xl font-semibold">{s.label}</span>
                <span className="mt-1 block text-sm leading-snug opacity-85">{s.sub}</span>
              </span>
              <Icon name="arrow" size={19} className="mt-1 flex-none transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
