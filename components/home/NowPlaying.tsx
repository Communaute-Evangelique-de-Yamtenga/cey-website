import { NowPlayingClient } from "@/components/home/NowPlayingClient";
import { findCurrentPrograms } from "@/lib/current-program";
import { createClient } from "@/lib/supabase/server";

/** Calculé dès le serveur pour que le bloc soit là au premier affichage. */
export async function NowPlaying() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("programme")
    .select("id, day, title, hours")
    .order("ordre", { ascending: true });

  return <NowPlayingClient initial={findCurrentPrograms(data ?? [])} />;
}
