import { getDailyBread } from "@/lib/daily-bread";

export async function GET() {
    return Response.json(await getDailyBread());
}
