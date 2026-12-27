"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { orangeMoney } from "@/lib/content/construction";

const STEPS = [
  <>Composez <strong className="whitespace-nowrap font-num font-semibold text-white">*144#</strong> ou ouvrez l&apos;application Orange Money.</>,
  <>Choisissez le transfert d&apos;argent, puis entrez le numéro et le montant.</>,
  <>Vérifiez le nom du bénéficiaire, puis validez avec votre code secret.</>,
];

export function OrangeMoneyCard() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(orangeMoney.digits);
      setStatus("copied");
      setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="on-dark rounded-[28px] bg-navy p-7 text-white sm:p-10">
      <h3 className="inline-block rounded-full bg-[#ff7900] px-4 py-1.5 text-[15px] font-semibold text-black">Orange Money</h3>
      <p className="mt-6 text-base text-on-dark-muted">Numéro de l&apos;église</p>
      <p className="mt-1 whitespace-nowrap font-num text-[38px] font-bold leading-tight tracking-[-0.02em] min-[400px]:text-[44px] sm:text-[60px] lg:text-[52px] xl:text-[60px]">{orangeMoney.display}</p>
      <Button variant="light" className="mt-5 max-sm:w-full" onClick={() => void copy()}>
        {status === "copied" ? "Numéro copié" : "Copier le numéro"}
      </Button>
      <p role="status" className="text-[15px] text-on-dark-muted">
        {status === "failed" ? <span className="mt-3 block">La copie n&apos;a pas marché : recopiez le numéro à la main.</span> : null}
        {status === "copied" ? <span className="sr-only">Numéro copié</span> : null}
      </p>
      <ol className="mt-8 border-t border-white/20">
        {STEPS.map((step, i) => (
          <li key={i} className="flex gap-5 border-b border-white/20 py-4 text-base leading-relaxed text-on-dark-muted last:border-0 last:pb-0">
            <span className="font-num text-xl font-bold text-white">{i + 1}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
