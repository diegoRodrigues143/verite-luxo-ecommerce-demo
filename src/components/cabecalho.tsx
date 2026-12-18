"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { useLoja, usePronto, useUI } from "@/store/loja";
import { IconeBusca, IconeCoracao, IconeMenu, IconeSacola } from "./icones";
import { Logo } from "./marca";
import { CURVA } from "./movimento";

/** Cabeçalho fixo: transparente sobre o hero da home, marfim no resto; some ao descer e volta ao subir. */
export function Cabecalho() {
  const inicio = usePathname() === "/";
  const [topo, setTopo] = useState(true);
  const [oculto, setOculto] = useState(false);
  const abrir = useUI((s) => s.abrir);
  const pronto = usePronto();
  const qtd = useLoja((s) => s.itens.reduce((n, i) => n + i.quantidade, 0));
  const favs = useLoja((s) => s.favoritos.length);

  useEffect(() => {
    let antes = window.scrollY;
    const f = () => {
      const y = window.scrollY;
      setTopo(y < 40);
      setOculto(y > 400 && y > antes + 2 ? true : y < antes - 2 ? false : (o) => o);
      antes = y;
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  // barras fixas abaixo do cabeçalho (filtros) acompanham quando ele some
  useEffect(() => { document.documentElement.dataset.cabecalho = oculto ? "oculto" : "visivel"; }, [oculto]);

  const claro = inicio && topo;
  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[transform,background-color,color,border-color] duration-700 ease-[var(--ease-verite)] ${oculto ? "-translate-y-full" : ""} ${claro ? "border-b border-transparent text-ivoire" : "border-b border-noir/10 bg-ivoire/92 text-noir backdrop-blur-md"}`}
    >
      <div className="pagina grid h-[4.5rem] grid-cols-[1fr_auto_1fr] items-center sm:h-20">
        <div className="flex items-center gap-1 sm:gap-6">
          <button type="button" onClick={() => abrir("menu")} className="-ml-2 flex items-center gap-3 p-2" aria-label="Abrir menu">
            <IconeMenu /><span className="rotulo hidden md:inline">Menu</span>
          </button>
          <button type="button" onClick={() => abrir("busca")} className="flex items-center gap-3 p-2" aria-label="Buscar">
            <IconeBusca /><span className="rotulo hidden md:inline">Buscar</span>
          </button>
        </div>
        <Link href="/" aria-label="VÉRITÉ, página inicial" className="text-[1.45rem] sm:text-[1.9rem]"><Logo /></Link>
        <div className="flex items-center justify-end gap-1 sm:gap-5">
          <Link href="/atendimento" className="rotulo traco mr-2 hidden lg:inline">Atendimento</Link>
          <Link href="/favoritos" className="relative p-2" aria-label={`Favoritos${pronto && favs ? `, ${favs} peças` : ""}`}>
            <IconeCoracao cheio={pronto && favs > 0} />
          </Link>
          <button type="button" onClick={() => abrir("sacola")} className="relative -mr-2 flex items-center gap-2 p-2" aria-label={`Sacola${pronto ? `, ${qtd} ${qtd === 1 ? "item" : "itens"}` : ""}`}>
            <IconeSacola />
            <span className="relative inline-block h-4 w-3 overflow-hidden text-[0.72rem] tabular-nums" aria-hidden>
              <AnimatePresence initial={false} mode="popLayout">
                {pronto && qtd > 0 && (
                  <motion.span key={qtd} className="absolute inset-0" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.5, ease: CURVA }}>{qtd}</motion.span>
                )}
              </AnimatePresence>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
