"use client";

import { useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

/** Panneau de lecture plein écran en hauteur, pour les textes longs. */
export function ReaderDialog({
  trigger,
  label,
  children,
}: {
  trigger: string;
  /** Intitulé court affiché en haut du panneau, toujours visible. */
  label: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <>
      <Button size="sm" variant="light" arrow onClick={() => ref.current?.showModal()}>
        {trigger}
      </Button>
      <dialog
        ref={ref}
        aria-label={label}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="reader-dialog on-light m-0 ml-auto h-dvh max-h-none w-full max-w-[760px] bg-white text-left text-ink sm:rounded-l-[28px]"
      >
        <div className="flex h-full flex-col">
          <div className="flex flex-none items-center justify-between gap-4 border-b border-border px-6 py-4 sm:px-12">
            <p className="text-[15px] font-medium text-ink-muted">{label}</p>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="inline-flex min-h-11 flex-none cursor-pointer items-center gap-2 rounded-full bg-blue-tint px-5 text-[15px] font-semibold text-ink transition-colors hover:bg-blue-tint-border"
            >
              <Icon name="close" size={20} />
              Fermer
            </button>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-10 sm:px-12 sm:py-14">{children}</div>
        </div>
      </dialog>
    </>
  );
}
