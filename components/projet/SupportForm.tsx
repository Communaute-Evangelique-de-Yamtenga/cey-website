"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { Pill } from "@/components/ui/Pill";
import { submitSupport } from "@/lib/actions/support";
import { amountDigits, formatAmount } from "@/lib/mobile-money";
import { isMoneySupport, PAYMENT_METHODS, SUPPORT_TYPES, type PaymentMethod, type SupportType } from "@/lib/support";

const AMOUNTS = ["10000", "25000", "50000", "100000"];
const OTHER = "Autre";

/** Ce que chaque type de soutien change dans le formulaire. */
const TEXTS: Record<SupportType, { intro: string; amount?: string; details?: string; example?: string; note: string }> = {
  "Don unique": {
    intro: "Vous donnez une seule fois, du montant que vous voulez.",
    amount: "Montant du don",
    note: "Ce formulaire ne prélève rien : il prévient l'équipe du projet de votre don.",
  },
  "Don mensuel": {
    intro: "Vous vous engagez à donner chaque mois. C'est vous qui envoyez chaque don.",
    amount: "Montant par mois",
    note: "Ce formulaire ne prélève rien, ni aujourd'hui, ni les mois suivants.",
  },
  Matériaux: {
    intro: "Vous offrez du ciment, du fer, du sable ou autre chose pour le chantier.",
    details: "Quels matériaux proposez-vous ? (facultatif)",
    example: "Exemple : 20 sacs de ciment",
    note: "L'équipe du projet vous appellera pour organiser la livraison.",
  },
  Bénévolat: {
    intro: "Vous offrez de votre temps ou votre savoir-faire.",
    details: "Comment souhaitez-vous aider ? (facultatif)",
    example: "Exemple : maçon, disponible le samedi",
    note: "L'équipe du projet vous appellera pour fixer un jour.",
  },
};

export function SupportForm() {
  const [type, setType] = useState<SupportType>(SUPPORT_TYPES[0]);
  const [montant, setMontant] = useState(AMOUNTS[1]);
  const [montantLibre, setMontantLibre] = useState("");
  const [moyen, setMoyen] = useState<PaymentMethod>(PAYMENT_METHODS[0]);
  const [details, setDetails] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [nom, setNom] = useState("");
  const [tel, setTel] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();

  const isMoney = isMoneySupport(type);
  const text = TEXTS[type];
  const montantFinal = montant === OTHER ? montantLibre : montant;
  const recap = isMoney
    ? `${type} de ${formatAmount(montantFinal)} (${moyen}). Nous vous appellerons au ${tel}.`
    : `${type} : nous vous appellerons au ${tel}.`;

  function handleSubmit() {
    setError("");
    if (isMoney && !montantFinal) {
      setError("Veuillez indiquer le montant de votre don.");
      return;
    }
    startTransition(async () => {
      const result = await submitSupport({
        type,
        montant: isMoney ? montantFinal : undefined,
        moyen: isMoney ? moyen : undefined,
        details: isMoney ? undefined : details,
        nom,
        tel,
        honeypot,
      });
      if (result.ok) setDone(true);
      else setError(result.error);
    });
  }

  if (done) {
    return (
      <FormSuccess
        title="Merci pour votre soutien !"
        action="Nouvel engagement"
        onAction={() => {
          setDone(false);
          setNom("");
          setTel("");
          setDetails("");
        }}
      >
        {recap}
      </FormSuccess>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}
    >
      <h3 className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em] text-ink sm:text-[34px]">
        Dites-nous comment vous contribuez
      </h3>
      <p className="mt-3 text-base leading-relaxed text-ink-muted">
        Choisissez votre soutien et laissez-nous vos coordonnées : l&apos;équipe du projet vous recontactera.
      </p>
      {/* Honeypot anti-spam : champ invisible pour les humains */}
      <input
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", opacity: 0 }}
      />

      <Choices
        legend="Type de soutien"
        options={SUPPORT_TYPES}
        value={type}
        onChange={(value) => {
          setType(value);
          // Le détail d'un don de matériaux n'a pas de sens pour du bénévolat.
          setDetails("");
          setError("");
        }}
      />
      <p aria-live="polite" className="mt-3 text-[15px] leading-relaxed text-ink-muted">{text.intro}</p>
      {isMoney ? (
        <>
          <Choices legend={text.amount ?? ""} options={[...AMOUNTS, OTHER]} format={(v) => (v === OTHER ? v : formatAmount(v))} value={montant} onChange={(value) => { setMontant(value); setError(""); }} />
          {montant === OTHER ? (
            <Field label="Votre montant, en francs CFA" inputMode="numeric" className="mt-4" value={montantLibre} onChange={(e) => { setMontantLibre(amountDigits(e.target.value)); setError(""); }} />
          ) : null}
          <Choices legend="Moyen de paiement" options={PAYMENT_METHODS} value={moyen} onChange={setMoyen} />
        </>
      ) : (
        <Field multiline label={text.details ?? ""} placeholder={text.example} rows={3} maxLength={1000} className="mt-7" value={details} onChange={(e) => setDetails(e.target.value)} />
      )}

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field
          label="Votre nom complet"
          autoComplete="name"
          maxLength={100}
          value={nom}
          onChange={(e) => {
            setNom(e.target.value);
            setError("");
          }}
        />
        <Field
          label="Téléphone"
          type="tel"
          autoComplete="tel"
          maxLength={30}
          value={tel}
          onChange={(e) => {
            setTel(e.target.value);
            setError("");
          }}
        />
      </div>

      {error ? <p role="alert" className="mt-4 text-[15px] font-semibold text-red">{error}</p> : null}

      <Button type="submit" disabled={pending} arrow className="mt-7 w-full">
        {pending ? "Envoi…" : "Envoyer"}
      </Button>
      <p className="mt-4 text-center text-sm text-ink-muted">{text.note}</p>
    </form>
  );
}

function Choices<T extends string>({
  legend,
  options,
  value,
  onChange,
  format = (option) => option,
}: {
  legend: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  format?: (option: T) => string;
}) {
  return (
    <fieldset className="mt-7">
      <legend className="text-[15px] font-medium text-ink">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {options.map((option) => (
          <Pill key={option} active={option === value} aria-pressed={option === value} onClick={() => onChange(option)}>
            {format(option)}
          </Pill>
        ))}
      </div>
    </fieldset>
  );
}
