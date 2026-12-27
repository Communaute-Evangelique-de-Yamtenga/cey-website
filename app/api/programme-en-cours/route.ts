import { findCurrentPrograms } from "@/lib/current-program";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
    try {
        const supabase = await createClient();
        const { data, error } = await supabase
            .from("programme")
            .select("id, day, title, hours")
            .order("ordre", { ascending: true });
        if (error) throw new Error(error.message);

        return Response.json(
            { current: findCurrentPrograms(data ?? []) },
            { headers: { "Cache-Control": "public, s-maxage=30" } }
        );
    } catch (error) {
        console.error("[programme-en-cours]:", error instanceof Error ? error.message : error);
        return Response.json({ current: [] });
    }
}
