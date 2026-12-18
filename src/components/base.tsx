"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { useLoja } from "@/store/loja";

export function Provedores({ children }: { children: ReactNode }) {
  useEffect(() => {
    void useLoja.persist.rehydrate();
    const f = (e: StorageEvent) => { if (e.key === "verite") void useLoja.persist.rehydrate(); };
    window.addEventListener("storage", f);
    return () => window.removeEventListener("storage", f);
  }, []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** <dialog> nativo: prende o foco, fecha com Esc e com clique fora. Animações no globals.css. */
export function Gaveta({ aberta, fechar, tipo, rotulo, children, className = "" }: { aberta: boolean; fechar: () => void; tipo: "gaveta direita" | "gaveta esquerda" | "topo"; rotulo: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (aberta && !d.open) d.showModal();
    if (!aberta && d.open) d.close();
  }, [aberta]);
  return (
    <dialog ref={ref} className={`${tipo} ${className}`} aria-label={rotulo} onClose={fechar} onClick={(e) => { if (e.target === e.currentTarget) fechar(); }}>
      {children}
    </dialog>
  );
}
