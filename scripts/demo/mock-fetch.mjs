// Préchargé par start.mjs : intercepte les appels serveur vers Supabase,
// YouTube, Facebook et les services d'email, et répond avec data.mjs.
import { facebookPosts, facebookVideos, tables, youtubePlaylists } from "./data.mjs";

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

/** Reproduit le sous-ensemble de l'API REST Supabase utilisé par le site. */
function supabase(url, method, headers) {
  if (url.pathname === "/rest/v1/rpc/check_auth_rate_limit") {
    return json([{ allowed: true, retry_after_seconds: 0 }]);
  }
  if (!url.pathname.startsWith("/rest/v1/")) {
    return json({ message: "Connexion indisponible en mode démo" }, 401);
  }

  const table = url.pathname.slice("/rest/v1/".length);
  if (method !== "GET") {
    console.log(`[demo] ${method} ${table} : simulé, rien n'est enregistré`);
    return new Response(null, { status: method === "POST" ? 201 : 204 });
  }
  if (!tables[table]) {
    console.warn(`[demo] table "${table}" absente de scripts/demo/data.mjs`);
    return json([]);
  }

  const source = tables[table];
  let rows = [...(typeof source === "function" ? source() : source)];
  for (const [column, condition] of url.searchParams) {
    if (["select", "order", "limit", "offset"].includes(column)) continue;
    const [, operator, value] = condition.match(/^(\w+)\.(.*)$/s) ?? [];
    if (operator === "eq") rows = rows.filter((r) => String(r[column]) === value);
    else if (operator === "gte") rows = rows.filter((r) => String(r[column]) >= value);
    else console.warn(`[demo] filtre non simulé : ${column}=${condition}`);
  }

  const order = (url.searchParams.get("order") ?? "").split(",").filter(Boolean);
  rows.sort((a, b) => {
    for (const rule of order) {
      const [column, direction] = rule.split(".");
      if (a[column] === b[column] || a[column] == null || b[column] == null) continue;
      return (a[column] < b[column] ? -1 : 1) * (direction === "desc" ? -1 : 1);
    }
    return 0;
  });

  const limit = url.searchParams.get("limit");
  if (limit) rows = rows.slice(0, Number(limit));

  if (headers.get("accept")?.includes("vnd.pgrst.object")) {
    return rows.length === 1
      ? json(rows[0])
      : json({ code: "PGRST116", message: "Une seule ligne attendue" }, 406);
  }
  return json(rows);
}

function youtube(url) {
  if (url.pathname.endsWith("/playlistItems")) {
    const videos = youtubePlaylists[url.searchParams.get("playlistId")] ?? [];
    return json({
      items: videos.map((v) => ({
        snippet: {
          title: v.title,
          resourceId: { videoId: v.id },
          thumbnails: { medium: { url: v.thumbnail } },
        },
      })),
    });
  }
  if (url.pathname.endsWith("/videos")) {
    const ids = (url.searchParams.get("id") ?? "").split(",");
    const videos = Object.values(youtubePlaylists).flat().filter((v) => ids.includes(v.id));
    return json({
      items: videos.map((v) => ({
        id: v.id,
        snippet: { publishedAt: v.publishedAt },
        contentDetails: { duration: v.duration },
      })),
    });
  }
  // Recherche de direct
  if (process.env.DEMO_LIVE === "0") return json({ items: [] });
  return json({ items: [{ id: { videoId: "demo-direct" }, snippet: { title: "Direct fictif : culte de démonstration" } }] });
}

function facebook(url) {
  if (url.pathname.endsWith("/videos")) return json({ data: facebookVideos });
  if (url.pathname.endsWith("/posts")) return json({ data: facebookPosts });
  return json({ data: [] }); // aucun direct en cours
}

const realFetch = globalThis.fetch;

globalThis.fetch = async function demoFetch(input, init) {
  const isRequest = input instanceof Request;
  let url;
  try {
    url = new URL(isRequest ? input.url : String(input));
  } catch {
    return realFetch(input, init);
  }
  const method = (init?.method ?? (isRequest ? input.method : "GET")).toUpperCase();
  const headers = new Headers(init?.headers ?? (isRequest ? input.headers : undefined));

  switch (url.hostname) {
    case "demo-supabase.invalid":
      return supabase(url, method, headers);
    case "www.googleapis.com":
      return youtube(url);
    case "graph.facebook.com":
      return facebook(url);
    case "api.resend.com":
    case "api.brevo.com":
      console.log("[demo] email simulé, rien n'est envoyé");
      return json({ id: "demo", messageId: "demo" });
    default:
      return realFetch(input, init);
  }
};
