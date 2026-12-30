/** Choix du formulaire de soutien, partagés entre la page et le contrôle fait par le serveur. */
export const SUPPORT_TYPES = ["Don unique", "Don mensuel", "Matériaux", "Bénévolat"] as const;
export const PAYMENT_METHODS = ["Orange Money", "Moov Money", "Virement", "Sur place"] as const;

export type SupportType = (typeof SUPPORT_TYPES)[number];
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

/** Montant et moyen de paiement n'ont de sens que pour un don d'argent. */
export const isMoneySupport = (type: SupportType) => type === "Don unique" || type === "Don mensuel";
