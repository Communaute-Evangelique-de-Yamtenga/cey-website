"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { submitContact } from "@/lib/actions/contact";

export function ContactForm({ defaultMessage = "" }: { defaultMessage?: string }) {
  const [nom, setNom] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState(defaultMessage);
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();

  function handleSubmit() {
    setError("");
    startTransition(async () => {
      const result = await submitContact({ nom, contact, message, honeypot });
      if (result.ok) setDone(true);
      else setError(result.error);
    });
  }

  if (done) {
    return (
      <FormSuccess
        title="Message envoyé"
        action="Écrire un autre message"
        onAction={() => {
          setDone(false);
          setMessage("");
        }}
      >
        Merci {nom} — nous vous répondrons très vite.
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
      <h2 className="font-display text-[34px] font-bold leading-tight tracking-[-0.02em] text-ink sm:text-[42px] lg:text-[32px]">Écrivez-nous</h2>
      {/* Honeypot anti-spam : champ invisible pour les humains */}
        <input
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
        />
      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-4">
        <Field
          label="Votre nom"
          autoComplete="name"
          value={nom}
          onChange={(e) => {
            setNom(e.target.value);
            setError("");
          }}
          maxLength={100}
        />
        <Field
          label="Téléphone ou e-mail"
          value={contact}
          onChange={(e) => {
            setContact(e.target.value);
            setError("");
          }}
          maxLength={150}
        />
      </div>
      {/* Sur ordinateur, la zone de texte suit la hauteur de la fenêtre : le bouton d'envoi reste visible. */}
      <Field
        multiline
        label="Votre message ou demande de prière"
        className="mt-5 lg:mt-4 lg:[&_textarea]:h-[clamp(5rem,calc(100dvh-32rem),15rem)]"
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          setError("");
        }}
        rows={7}
        maxLength={3000}
      />
      {error ? <p role="alert" className="mt-4 text-[15px] font-semibold text-red">{error}</p> : null}
      <Button type="submit" disabled={pending} arrow className="mt-6 lg:mt-4">
        {pending ? "Envoi…" : "Envoyer le message"}
      </Button>
    </form>
  );
}
