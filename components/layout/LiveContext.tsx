"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { CurrentProgram } from "@/lib/current-program";

type LiveData = { live: false } | { live: true; platform: string; title: string; url: string };

const LiveContext = createContext<LiveData>({ live: false });
/** null tant que la première vérification n'est pas revenue. */
const ProgramContext = createContext<CurrentProgram[] | null>(null);

export function LiveProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<LiveData>({ live: false });
  const [programs, setPrograms] = useState<CurrentProgram[] | null>(null);

  useEffect(() => {
    const check = () => {
      fetch("/api/live").then((r) => r.json()).then(setData).catch(() => {});
      fetch("/api/programme-en-cours")
        .then((r) => r.json())
        .then((d: { current: CurrentProgram[] }) => setPrograms(d.current))
        .catch(() => {});
    };
    check();
    const id = setInterval(check, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <LiveContext.Provider value={data}>
      <ProgramContext.Provider value={programs}>{children}</ProgramContext.Provider>
    </LiveContext.Provider>
  );
}

export function useLive() {
  return useContext(LiveContext);
}

export function useCurrentPrograms() {
  return useContext(ProgramContext);
}
