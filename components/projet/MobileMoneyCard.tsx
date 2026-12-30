"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { amountDigits, dialHref, formatAmount, formatNumber, mobileMoney, transferCode, type MobileMoney } from "@/lib/mobile-money";

type Copy = { what: "code" | "number"; ok: boolean } | null;

export function MobileMoneyCard() {
  const [network, setNetwork] = useState<MobileMoney>(mobileMoney[0]);
  const [amount, setAmount] = useState("");
  const [copied, setCopied] = useState<Copy>(null);
  const code = transferCode(network, amount);

  async function copy(what: "code" | "number", text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied({ what, ok: true });
    } catch {
      setCopied({ what, ok: false });
    }
  }

  return (
    <div className="on-dark rounded-[28px] bg-navy p-6 text-white sm:p-10">
      <h3 className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em] sm:text-[34px]">Envoyez votre don</h3>

      <fieldset className="mt-6">
        <legend className="text-[15px] font-medium">Votre réseau</legend>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {mobileMoney.map((n) => {
            const active = n.id === network.id;
            return (
              <button
                key={n.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setNetwork(n);
                  setCopied(null);
                }}
                className={cn(
                  "flex min-h-14 cursor-pointer items-center justify-center gap-2.5 rounded-2xl border px-3 text-[15px] font-semibold transition-colors",
                  active ? "border-white bg-white text-ink" : "border-white/35 text-white hover:border-white"
                )}
              >
                <span className="size-3.5 flex-none rounded-full ring-2 ring-white" style={{ backgroundColor: n.color }} />
                {n.name}
              </button>
            );
          })}
        </div>
      </fieldset>

      {network.number ? (
        <>
          <label className="mt-6 block text-[15px] font-medium">
            Montant de votre don
            <span className="mt-3 flex items-center rounded-2xl bg-white pr-5 text-ink focus-within:ring-4 focus-within:ring-white/50">
              <input
                inputMode="numeric"
                autoComplete="off"
                placeholder="5000"
                value={amount}
                onChange={(e) => {
                  setAmount(amountDigits(e.target.value));
                  setCopied(null);
                }}
                className="w-full min-w-0 bg-transparent px-5 py-3.5 font-num text-[26px] font-bold outline-none! placeholder:font-medium placeholder:text-ink-faint/60"
              />
              <span className="flex-none text-[15px] font-semibold text-ink-muted">F CFA</span>
            </span>
          </label>

          <div className="mt-6 rounded-3xl bg-navy-soft p-5 sm:p-6">
            {code ? (
              <>
                <p className="text-[15px] text-on-dark-muted">Votre code pour envoyer {formatAmount(amount)}</p>
                <p className="mt-2 break-all font-num text-[22px] font-bold leading-snug sm:text-[26px]">{code}</p>
                <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <Button href={dialHref(code)} className="w-full">
                    <Icon name="phone" variant="Bold" />
                    Composer le code
                  </Button>
                  <Button variant="light" className="w-full" onClick={() => void copy("code", code)}>
                    {copied?.what === "code" && copied.ok ? "Code copié" : "Copier le code"}
                  </Button>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-on-dark-muted">
                  Rien ne s&apos;ouvre, ou vous avez un iPhone ? Copiez le code et collez-le dans l&apos;application Téléphone.
                </p>
              </>
            ) : (
              <p className="text-base leading-relaxed text-on-dark-muted">Entrez un montant : votre code de transfert s&apos;affichera ici.</p>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
            <p>
              <span className="block text-[15px] text-on-dark-muted">Numéro {network.name} de l&apos;église</span>
              <span className="font-num text-[24px] font-bold leading-tight">{formatNumber(network.number)}</span>
            </p>
            <Button variant="ghost" size="sm" onClick={() => void copy("number", network.number)}>
              {copied?.what === "number" && copied.ok ? "Numéro copié" : "Copier le numéro"}
            </Button>
          </div>
          <p role="status" className={cn("text-[15px]", copied && !copied.ok ? "mt-3" : "sr-only")}>
            {copied ? (copied.ok ? "Copié" : "La copie n'a pas marché : recopiez à la main.") : null}
          </p>

          <ol className="mt-6 space-y-3 border-t border-white/20 pt-6 text-base leading-relaxed text-on-dark-muted">
            {[
              "Composez le code depuis le téléphone qui envoie le don.",
              "Vérifiez le nom du bénéficiaire et le montant.",
              "Validez avec votre code secret.",
            ].map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="font-num text-lg font-bold text-white">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </>
      ) : (
        <p className="mt-6 rounded-3xl bg-navy-soft p-5 text-base leading-relaxed text-on-dark-muted sm:p-6">
          Le numéro {network.name} de l&apos;église sera bientôt disponible ici. En attendant, laissez-nous vos coordonnées dans le formulaire : l&apos;équipe du projet vous rappellera.
        </p>
      )}

      <div className="mt-6 flex gap-4 rounded-3xl border border-white/20 p-5">
        <Icon name="tick" variant="Bold" size={26} className="flex-none" />
        <p className="text-[15px] leading-relaxed text-on-dark-muted">
          <strong className="block text-base font-semibold text-white">Tout est manuel, rien n&apos;est prélevé automatiquement.</strong>
          Ce site prépare seulement le code. C&apos;est vous qui lancez l&apos;appel et qui validez. Ne donnez votre code secret à personne.
        </p>
      </div>
    </div>
  );
}
