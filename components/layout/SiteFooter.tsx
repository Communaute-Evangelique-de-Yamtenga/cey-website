import Image from "next/image";
import Link from "next/link";
import { Logo, Logofooter } from "@/components/layout/Logo";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const churchLinks = [
  { label: "Structures", href: "/structures" },
  { label: "Groupes & chorales", href: "/groupes" },
  { label: "Pasteurs", href: "/pasteurs" },
  { label: "Localisation & annexes", href: "/contact" },
];

const liveLinks = [
  { label: "Événements", href: "/evenements" },
  { label: "Médias", href: "/medias" },
  { label: "Projet de construction", href: "/projet" },
  { label: "Étude thématique", href: "/#pain-quotidien" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <div className="font-display text-lg font-semibold text-white">
        {title}
      </div>
      <div className="mt-3 flex flex-col">
        {links.map((l) => (
          <Link
            key={l.href + l.label}
            href={l.href}
            className="inline-flex min-h-10 items-center text-[15px] text-on-dark-muted underline-offset-4 hover:text-white hover:underline"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="on-dark bg-navy">
      <div className="relative isolate overflow-hidden">
        <Image src="/photos/choeur.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-[50%_25%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-red via-red/90 to-red/45" />
        <Container className="py-20 sm:py-24">
          <h2 className="max-w-[16ch] font-display text-[40px] leading-[1.05] tracking-[-0.025em] text-white sm:text-[60px]">
            <span className="block font-light">Bienvenue à tous,</span>
            <span className="block font-bold">aucune invitation nécessaire</span>
          </h2>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <Button href="/evenements" variant="light" arrow>Programme de la semaine</Button>
            <Button href="/contact" variant="ghost">Nous contacter</Button>
          </div>
        </Container>
      </div>
      <Container className="pt-16">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-11 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logofooter />
              <span className="font-display text-base font-bold leading-tight whitespace-nowrap text-on-dark">
                Communauté Évangélique
                <br />
                de Yamtenga
              </span>
            </div>
            <p className="mt-4 max-w-[300px] text-[15px] leading-relaxed text-on-dark-muted">
              Église des Assemblées de Dieu — L&apos;Évangile est une puissance pour le salut de quiconque croit.
            </p>
            <div className="mt-[18px]">
              <SocialLinks size="md" />
            </div>
          </div>

          <FooterColumn title="L'église" links={churchLinks} />
          <FooterColumn title="Vivre l'église" links={liveLinks} />

          <div>
            <div className="font-display text-lg font-semibold text-white">
              Contact
            </div>
            <div className="mt-4 text-[15px] leading-relaxed text-on-dark-muted">
              Quartier Yamtenga
              <br />
              Ouagadougou, Burkina Faso
              <br />
              <span className="font-num text-white">+226 — 76-54-01-24</span>
            </div>
            <Button href="/contact" variant="primary" size="sm" className="mt-4">
              Nous écrire
            </Button>
          </div>
        </div>

        <div className="py-5 text-center sm:text-left">
          <span className="text-sm text-on-dark-faint">
            © {new Date().getFullYear()} Communauté Évangélique de Yamtenga — Assemblées de Dieu
          </span>
        </div>
      </Container>
    </footer>
  );
}
