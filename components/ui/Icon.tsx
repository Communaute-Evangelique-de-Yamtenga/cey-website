import type { SVGProps } from "react";
import {
  ArrowDown2,
  ArrowRight,
  Book1,
  Calendar,
  Call,
  Clock,
  CloseCircle,
  ExportSquare,
  Gallery,
  Global,
  HamburgerMenu,
  Heart,
  Location,
  Microphone2,
  Pause,
  People,
  Play,
  SearchNormal1,
  TickCircle,
  Timer1,
  VolumeHigh,
} from "iconsax-reactjs";

/** Jeu d'icônes unique du site : Iconsax. */
const ICONS = {
  arrow: ArrowRight,
  chevron: ArrowDown2,
  search: SearchNormal1,
  menu: HamburgerMenu,
  close: CloseCircle,
  play: Play,
  pause: Pause,
  pin: Location,
  external: ExportSquare,
  book: Book1,
  calendar: Calendar,
  clock: Clock,
  heart: Heart,
  music: Microphone2,
  people: People,
  announce: VolumeHigh,
  tick: TickCircle,
  timer: Timer1,
  phone: Call,
  network: Global,
  image: Gallery,
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({
  name,
  size = 20,
  variant = "Linear",
  className,
}: {
  name: IconName;
  size?: number;
  variant?: "Linear" | "Bold" | "Bulk" | "Outline";
  className?: string;
}) {
  const Glyph = ICONS[name];
  return <Glyph size={size} variant={variant} color="currentColor" className={className} aria-hidden="true" />;
}

/** Croix : absente d'Iconsax, dessinée avec le même trait arrondi. */
export function CrossIcon({ size = 24, ...rest }: { size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" {...rest}>
      <path d="M12 3v18M6 9h12" />
    </svg>
  );
}
