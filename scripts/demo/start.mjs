// Lance le site en local SANS clés, avec des données fictives : `pnpm dev:demo`
// Sans direct : `DEMO_LIVE=0 pnpm dev:demo` — sans programme en cours : `DEMO_PROGRAMME=0 pnpm dev:demo`
// Port personnalisé : `PORT=3005 pnpm dev:demo`
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const port = process.env.PORT || "3000";
const siteUrl = `http://localhost:${port}`;
const mockUrl = new URL("./mock-fetch.mjs", import.meta.url).href;
const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");

// Clé différente à chaque lancement : évite que Next.js resserve les anciennes vidéos en cache.
const mediaKey = `demo-${Date.now()}`;
// Ajoutée aussi aux adresses des styles et scripts : le navigateur ne peut pas garder ceux du lancement précédent.

// Ces valeurs sont prioritaires sur .env.local : la démo n'utilise jamais les vraies clés.
const demoEnv = {
  NEXT_DEPLOYMENT_ID: mediaKey,
  NEXT_PUBLIC_SITE_URL: siteUrl,
  SITE_URL: siteUrl,
  NEXT_PUBLIC_SUPABASE_URL: "http://demo-supabase.invalid",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "demo",
  SUPABASE_SERVICE_ROLE_KEY: "demo",
  FACEBOOK_PAGE_ID: "demo",
  FACEBOOK_ACCESS_TOKEN: mediaKey,
  YOUTUBE_API_KEY: mediaKey,
  CLOUDINARY_CLOUD_NAME: "demo",
  CLOUDINARY_API_KEY: "demo",
  CLOUDINARY_API_SECRET: "demo",
  BREVO_API_KEY: "demo",
  PASSWORD_RESET_FROM_EMAIL: "demo@example.com",
  RESEND_API_KEY: "demo",
  CONTACT_EMAIL: "demo@example.com",
};

console.log(`[demo] Données fictives, aucun service réel contacté — ${siteUrl}`);

const child = spawn(process.execPath, [nextBin, "dev", "-p", port], {
  stdio: "inherit",
  env: {
    ...process.env,
    ...demoEnv,
    NODE_OPTIONS: `${process.env.NODE_OPTIONS ?? ""} --import=${mockUrl}`.trim(),
  },
});

for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => child.kill(signal));
child.on("exit", (code) => process.exit(code ?? 0));
