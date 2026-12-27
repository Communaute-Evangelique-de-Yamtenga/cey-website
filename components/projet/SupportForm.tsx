"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { Pill } from "@/components/ui/Pill";
import { submitSupport } from "@/lib/actions/support";

const DON_TYPES = ["Don unique", "Don mensuel", "Matériaux", "Bénévolat"];
const DON_MONTANTS = ["10 000 F", "25 000 F", "50 000 F", "100 000 F", "Autre"];
const DON_MOYENS = ["Orange Money", "Moov Money", "Virement", "Sur place"];

export function SupportForm() {
  const [type, setType] = useState(DON_TYPES[0]);
  const [montant, setMontant] = useState(DON_MONTANTS[1]);
  const [montantLibre, setMontantLibre] = useState("");
  const [moyen, setMoyen] = useState(DON_MOYENS[0]);
  const [nom, setNom] = useState("");
  const [tel, setTel] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();

  const isMoney = type === "Don unique" || type === "Don mensuel";
  const montantFinal = montant === "Autre" ? `${montantLibre.trim()} F` : montant;
  const recap = isMoney
    ? `${type} de ${montantFinal} CFA (${moyen}) — nous contacterons ${nom || "vous"} au ${tel}.`
    : `Engagement « ${type} » — nous contacterons ${nom || "vous"} au ${tel}.`;

  function handleSubmit() {
    setError("");
    if (isMoney && montant === "Autre" && !montantLibre.trim()) {
      setError("Veuillez indiquer le montant de votre don.");
      return;
    }
    startTransition(async () => {
      const result = await submitSupport({
        type,
        montant: isMoney ? `${montantFinal} CFA` : undefined,
        moyen: isMoney ? moyen : undefined,
        nom,
        tel,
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
        Vous avez envoyé un don, ou vous souhaitez offrir des matériaux ou de votre temps ?
        Laissez-nous vos coordonnées, l&apos;équipe du projet vous recontactera.
      </p>

      <Choices legend="Type de soutien" options={DON_TYPES} value={type} onChange={setType} />
      {isMoney ? (
        <>
          <Choices legend="Montant" options={DON_MONTANTS} value={montant} onChange={setMontant} />
          {montant === "Autre" ? (
            <Field label="Votre montant, en francs CFA" inputMode="numeric" className="mt-4" value={montantLibre} maxLength={15} onChange={(e) => { setMontantLibre(e.target.value); setError(""); }} />
          ) : null}
          <Choices legend="Moyen de paiement" options={DON_MOYENS} value={moyen} onChange={setMoyen} />
        </>
      ) : null}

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
          label="Téléphone (WhatsApp)"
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
      <p className="mt-4 text-center text-sm text-ink-faint">
        Ce formulaire ne prélève rien : le don se fait par Orange Money ou sur place.
      </p>
    </form>
  );
}

function Choices({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="mt-7">
      <legend className="text-[15px] font-medium text-ink">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {options.map((label) => (
          <Pill key={label} active={label === value} aria-pressed={label === value} onClick={() => onChange(label)}>
            {label}
          </Pill>
        ))}
      </div>
    </fieldset>
  );
}
