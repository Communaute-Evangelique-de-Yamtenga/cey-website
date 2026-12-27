import { cn } from "@/lib/cn";

export interface Activite {
  id: string;
  title: string;
  date: string;
  description: string;
  photo?: string | null;
}

/** Activité à venir. `wide` : photo à côté du texte, quand elle est seule. */
export function ActivityCard({ activity, wide = false }: { activity: Activite; wide?: boolean }) {
  return (
    <article className={cn("reveal group flex h-full flex-col overflow-hidden rounded-[28px] bg-white", wide && activity.photo && "lg:grid lg:grid-cols-2")}>
      {activity.photo ? (
        <div className={cn("aspect-[3/2] overflow-hidden", wide && "lg:aspect-auto lg:min-h-[380px]")}>
          <img
            src={activity.photo}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
          />
        </div>
      ) : null}
      <div className={cn("p-7 sm:p-8", wide && "lg:self-center lg:p-12")}>
        {activity.date ? <p className="font-num text-base font-semibold text-red">{activity.date}</p> : null}
        <h3 className={cn("mt-2 font-display text-2xl font-semibold leading-tight text-ink", wide && "sm:text-[34px]")}>{activity.title}</h3>
        <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-ink-muted">{activity.description}</p>
      </div>
    </article>
  );
}
