"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { CURVA } from "./movimento";
import { Monograma } from "./marca";

/** Abertura da primeira visita da sessão: o monograma se desenha, a palavra surge e a cortina sobe. */
export function Abertura() {
  const [mostrar, setMostrar] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("verite-abertura")) return;
    sessionStorage.setItem("verite-abertura", "1");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- só no navegador, depois de ler a sessão
    setMostrar(true);
  }, []);
  // temporizador separado: sobrevive ao efeito rodar duas vezes no modo de desenvolvimento
  useEffect(() => {
    if (!mostrar) return;
    const t = setTimeout(() => setMostrar(false), 2300);
    return () => clearTimeout(t);
  }, [mostrar]);
  return (
    <AnimatePresence>
      {mostrar && (
        <motion.div
          key="abertura"
          aria-hidden
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-7 bg-noir text-ivoire"
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.1, ease: CURVA }}
        >
          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: CURVA }}>
            <Monograma className="size-16 text-laiton-claro" />
          </motion.div>
          <div className="overflow-hidden">
            <motion.p className="font-serifa text-3xl tracking-[0.5em] [margin-right:-0.5em]" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.2, ease: CURVA, delay: 0.35 }}>VÉRITÉ</motion.p>
          </div>
          <motion.span className="h-px w-24 origin-left bg-laiton" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.4, ease: CURVA, delay: 0.5 }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
