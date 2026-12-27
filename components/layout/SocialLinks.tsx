import { SocialIcon, type SocialNetwork } from "@/components/ui/SocialIcon";
import { cn } from "@/lib/cn";

const NETWORKS: { name: SocialNetwork; href?: string }[] = [
  { name: "Facebook", href: "https://www.facebook.com/communauteevangeliquedeyamtenga" },
  { name: "YouTube", href: "https://www.youtube.com/@egliseadcey" },
  { name: "TikTok", href: undefined },
];

export function SocialLinks({ size = "sm", liveUrl }: { size?: "sm" | "md"; liveUrl?: string }) {
  return (
    <div className={cn("flex items-center", size === "sm" ? "-mr-2 gap-1" : "gap-2.5")}>
      {NETWORKS.map((n) => (
        <a
          key={n.name}
          href={liveUrl ?? n.href ?? "#"}
          target="_blank"
          rel="noreferrer"
          aria-label={liveUrl ? `Voir le live sur ${n.name}` : n.name}
          className={cn(
            "inline-flex flex-none items-center justify-center rounded-full text-white transition-colors duration-300 hover:bg-white hover:text-red",
            size === "sm" ? "h-9 w-9" : "h-12 w-12 bg-white/12"
          )}
        >
          <SocialIcon name={n.name} size={size === "sm" ? 18 : 21} />
        </a>
      ))}
    </div>
  );
}
