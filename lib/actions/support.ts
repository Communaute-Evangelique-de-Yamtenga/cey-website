"use server";

import { submitContact } from "@/lib/actions/contact";

export interface SupportPayload {
  type: string;
  montant?: string;
  moyen?: string;
  nom: string;
  tel: string;
}

export type SupportResult = { ok: true } | { ok: false; error: string };

/** Arrive avec les messages de contact : dashboard, rubrique Messages, et e-mail de l'église. */
export async function submitSupport(data: SupportPayload): Promise<SupportResult> {
  if (!data.nom.trim() || !data.tel.trim()) {
    return { ok: false, error: "Veuillez renseigner votre nom et votre téléphone." };
  }

  const lines = [
    "Soutien au nouveau temple",
    `Type : ${data.type}`,
    data.montant && `Montant : ${data.montant}`,
    data.moyen && `Moyen : ${data.moyen}`,
  ].filter(Boolean);

  return submitContact({ nom: data.nom, contact: data.tel, message: lines.join("\n") });
}
