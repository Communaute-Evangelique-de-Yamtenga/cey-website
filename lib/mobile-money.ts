/**
 * Réseaux de paiement mobile proposés sur la page Projet. `menu` est le parcours
 * du transfert d'argent : Orange *144# puis 2 puis 1, Moov *555# puis 2 puis 1.
 */
export const mobileMoney = [
  { id: "orange", name: "Orange Money", menu: "*144*2*1", ussd: "*144#", number: "76540124", color: "#ff7900" },
  // Numéro Moov de l'église à renseigner ici (8 chiffres). Tant qu'il est vide, aucun code n'est proposé.
  { id: "moov", name: "Moov Money", menu: "*555*2*1", ussd: "*555#", number: "", color: "#0066b3" },
] as const;

export type MobileMoney = (typeof mobileMoney)[number];

export const MAX_AMOUNT_DIGITS = 7;

/** Ne garde que les chiffres d'un montant saisi, sans zéro au début. */
export const amountDigits = (value: string) => value.replace(/\D/g, "").replace(/^0+/, "").slice(0, MAX_AMOUNT_DIGITS);

/** « 25000 » devient « 25 000 F CFA ». */
export const formatAmount = (amount: number | string) => `${String(amount).replace(/\B(?=(\d{3})+$)/g, "\u00a0")}\u00a0F\u00a0CFA`;

/** « 76540124 » devient « 76 54 01 24 ». */
export const formatNumber = (digits: string) => digits.replace(/(\d{2})(?=\d)/g, "$1 ");

/** Code à composer pour envoyer ce montant à l'église, ou null s'il manque le numéro ou le montant. */
export function transferCode(network: Pick<MobileMoney, "menu" | "number">, amount: string) {
  return /^\d{8}$/.test(network.number) && /^[1-9]\d*$/.test(amount) ? `${network.menu}*${network.number}*${amount}#` : null;
}

/** Le # doit être encodé, sinon le téléphone coupe le code juste avant. */
export const dialHref = (code: string) => `tel:${code.replace(/#/g, "%23")}`;
