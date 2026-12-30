"use server";

import { headers } from "next/headers";
import { createClient as createAdmin } from "@supabase/supabase-js";
import { checkAuthRateLimit, hashRateLimitKey } from "@/lib/auth-rate-limit";
import { formatAmount, MAX_AMOUNT_DIGITS } from "@/lib/mobile-money";
import { isMoneySupport, PAYMENT_METHODS, SUPPORT_TYPES, type PaymentMethod, type SupportType } from "@/lib/support";

export interface SupportPayload {
  type: SupportType;
  /** Chiffres seulement, pour un don d'argent. */
  montant?: string;
  moyen?: PaymentMethod;
  /** Matériaux proposés, ou aide proposée. */
  details?: string;
  nom: string;
  tel: string;
  honeypot?: string; // champ caché anti-spam
}

export type SupportResult = { ok: true } | { ok: false; error: string };

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW = 600; // 10 minutes
const SEND_FAILED = "L'envoi n'a pas marché. Réessayez dans un moment, ou écrivez-nous depuis la page Contact.";

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");

/** Le soutien part uniquement par e-mail, à l'adresse de l'église : rien n'est gardé dans le dashboard. */
export async function submitSupport(data: SupportPayload): Promise<SupportResult> {
  if (data.honeypot) return { ok: true };

  const type = SUPPORT_TYPES.find((t) => t === data.type);
  if (!type) return { ok: false, error: "Veuillez choisir un type de soutien." };

  const rows: [string, string][] = [["Type de soutien", type]];
  if (isMoneySupport(type)) {
    const moyen = PAYMENT_METHODS.find((m) => m === data.moyen);
    if (typeof data.montant !== "string" || !new RegExp(`^[1-9]\\d{0,${MAX_AMOUNT_DIGITS - 1}}$`).test(data.montant)) {
      return { ok: false, error: "Veuillez indiquer le montant de votre don." };
    }
    if (!moyen) return { ok: false, error: "Veuillez choisir un moyen de paiement." };
    rows.push([type === "Don mensuel" ? "Montant par mois" : "Montant", formatAmount(data.montant)], ["Moyen de paiement", moyen]);
  } else {
    const details = clean(data.details, 1000);
    if (details) rows.push([type === "Matériaux" ? "Matériaux proposés" : "Aide proposée", details]);
  }

  const nom = clean(data.nom, 100);
  const tel = clean(data.tel, 30);
  if (!nom || !tel) return { ok: false, error: "Veuillez renseigner votre nom et votre téléphone." };
  if (!/^\+?[\d\s().-]+$/.test(tel) || tel.replace(/\D/g, "").length < 8) {
    return { ok: false, error: "Ce numéro de téléphone semble incomplet." };
  }
  rows.push(["Nom complet", nom], ["Téléphone", tel]);

  try {
    const forwarded = (await headers()).get("x-forwarded-for") ?? "unknown";
    const admin = createAdmin(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
    const limit = await checkAuthRateLimit(admin, `support:${hashRateLimitKey(forwarded.split(",")[0].trim())}`, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW);
    if (!limit.allowed) return { ok: false, error: "Trop de messages envoyés. Réessayez plus tard." };

    await sendToChurch(`Soutien au temple : ${type}, ${nom}`, rows);
    return { ok: true };
  } catch (e) {
    // Sans copie en base, un échec d'envoi doit se voir : la personne pourra recommencer.
    console.error("[soutien] envoi impossible :", e instanceof Error ? e.message : "erreur inconnue");
    return { ok: false, error: SEND_FAILED };
  }
}

async function sendToChurch(subject: string, rows: [string, string][]) {
  const { BREVO_API_KEY, PASSWORD_RESET_FROM_EMAIL, CONTACT_EMAIL } = process.env;
  if (!BREVO_API_KEY || !PASSWORD_RESET_FROM_EMAIL || !CONTACT_EMAIL) {
    throw new Error("BREVO_API_KEY, PASSWORD_RESET_FROM_EMAIL et CONTACT_EMAIL sont requis");
  }

  const cells = rows
    .map(([label, value]) => `<tr><th align="left" valign="top" style="padding:8px 24px 8px 0;font-weight:normal;color:#555">${escapeHtml(label)}</th><td style="padding:8px 0;font-weight:bold">${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://cey-website.vercel.app";
  const header = `<table cellspacing="0" style="margin-bottom:24px"><tr><td><img src="${siteUrl}/logo-mail.png" width="72" height="72" alt="Logo CEY" style="display:block"></td><td style="padding-left:16px;font-size:18px;font-weight:bold;color:#272f8f">Communauté Évangélique<br>de Yamtenga</td></tr></table>`;

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { accept: "application/json", "api-key": BREVO_API_KEY, "content-type": "application/json" },
    body: JSON.stringify({
      sender: { name: "CEY Website", email: PASSWORD_RESET_FROM_EMAIL },
      to: [{ email: CONTACT_EMAIL }],
      subject,
      textContent: rows.map(([label, value]) => `${label} : ${value}`).join("\n"),
      htmlContent: `<div style="font-family:Arial,sans-serif;font-size:15px;color:#11143b">${header}<h2 style="margin:0 0 12px;font-size:20px">Soutien au nouveau temple</h2><table cellspacing="0">${cells}</table><p style="margin-top:24px;color:#555">Envoyé depuis la page « Soutenir le projet ». Aucun paiement n'a été prélevé par le site.</p></div>`,
    }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`Brevo a répondu ${response.status}`);
}
