"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CATEGORIAS } from "@/dados/categorias";
import { useUI } from "@/store/loja";
import { Gaveta } from "./base";
import { IconeFechar } from "./icones";
import { CURVA } from "./movimento";

const EXTRAS = [
  { href: "/colecao", nome: "Todas as peças" },
  { href: "/categorias", nome: "Categorias" },
  { href: "/maison", nome: "A Maison" },
  { href: "/atendimento", nome: "Atendimento" },
  { href: "/favoritos", nome: "Favoritos" },
];

/** Menu em gaveta: categorias em serifada grande; no desktop, a foto da categoria acompanha o cursor. */
export function Menu() {
  const { painel, fechar } = useUI();
  const [foco, setFoco] = useState(0);
  const aberto = painel === "menu";
  return (
    <Gaveta aberta={aberto} fechar={fechar} tipo="gaveta esquerda" rotulo="Menu" className="!w-[min(100vw,64rem)]">
      <div className="grid h-full lg:grid-cols-[1fr_24rem]">
        <div className="flex h-full flex-col overflow-y-auto px-6 pb-10 pt-5 sm:px-12">
          <button type="button" onClick={fechar} className="-ml-2 flex items-center gap-3 self-start p-2" aria-label="Fechar menu">
            <IconeFechar /><span className="rotulo">Fechar</span>
          </button>
          <nav aria-label="Categorias" className="mt-12">
            <ul className={aberto ? "surge" : ""}>
              {CATEGORIAS.map((c, i) => (
                <li key={c.id} style={{ "--i": i } as React.CSSProperties}>
                  <Link
                    href={`/colecao/${c.id}`}
                    onClick={fechar}
                    onMouseEnter={() => setFoco(i)}
                    onFocus={() => setFoco(i)}
                    className="group flex items-baseline gap-5 py-2 font-serifa text-[clamp(2rem,4.4vw,3.4rem)] leading-tight"
                  >
                    <span className="rotulo w-6 text-pierre">0{i + 1}</span>
                    <span className="transition-[transform,color] duration-700 ease-[var(--ease-verite)] group-hover:translate-x-3 group-hover:text-cacao">{c.nome}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="mt-auto grid grid-cols-2 gap-x-6 gap-y-3 border-t border-noir/10 pt-8 sm:grid-cols-3">
            {EXTRAS.map((e) => (
              <li key={e.href}><Link href={e.href} onClick={fechar} className="rotulo traco">{e.nome}</Link></li>
            ))}
          </ul>
        </div>
        <div className="relative hidden bg-sable lg:block">
          <AnimatePresence initial={false}>
            <motion.div key={foco} className="absolute inset-0" initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} exit={{ opacity: 0.999 }} transition={{ duration: 0.9, ease: CURVA }}>
              <Image src={CATEGORIAS[foco].imagem} alt="" fill sizes="24rem" className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-noir/60 to-transparent p-8 text-ivoire">
                <p className="rotulo">{CATEGORIAS[foco].chamada}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Gaveta>
  );
}
