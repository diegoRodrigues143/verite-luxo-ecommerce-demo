"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { CURVA, Titulo } from "./movimento";

/** Hero em tela cheia: a foto assenta de um zoom lento e se afasta na rolagem; o texto sobe linha a linha. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduzido = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduzido ? ["0%", "0%"] : ["0%", "18%"]);
  const opac = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  return (
    <section ref={ref} className="relative h-[100svh] min-h-[36rem] overflow-hidden bg-noir text-ivoire" aria-label="Apresentação">
      <motion.div className="absolute inset-0" style={{ y }}>
        <div className="absolute inset-0 animate-[respirar_6s_var(--ease-verite)_both]">
          <Image src="/editorial/hero.jpg" alt="Bolsa Solène preta sobre um degrau de travertino, sob um feixe de luz de fim de tarde" fill preload sizes="100vw" className="object-cover max-md:hidden" />
          <Image src="/editorial/hero-m.jpg" alt="Bolsa Solène sobre um pedestal de travertino, sob um feixe de luz" fill preload sizes="100vw" className="object-cover md:hidden" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-noir/75 via-noir/15 to-noir/35" />
      </motion.div>
      <motion.div style={{ opacity: opac }} className="pagina relative flex h-full flex-col justify-end pb-[6vh] md:pb-[12vh]">
        <motion.p className="rotulo mb-6 text-laiton-claro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: 0.6 }}>Coleção Lumière d&apos;Hiver</motion.p>
        <Titulo como="h1" aoCarregar atraso={0.4} linhas={["A verdade", "está nos detalhes"]} className="max-w-4xl text-[clamp(2.6rem,8.4vw,8rem)] font-light leading-[0.95]" />
        <motion.div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 md:mt-10" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: CURVA, delay: 1.2 }}>
          <Link href="/colecao" className="botao botao-vidro">Descobrir a coleção</Link>
          <Link href="/maison" className="rotulo traco-fixo ml-2">A Maison</Link>
        </motion.div>
      </motion.div>
      <motion.div aria-hidden className="absolute bottom-8 right-[clamp(1.25rem,4.5vw,4.5rem)] hidden items-center gap-4 md:flex" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
        <span className="rotulo text-ivoire/70">Role</span>
        <span className="relative h-14 w-px overflow-hidden bg-ivoire/25"><span className="absolute inset-x-0 top-0 h-1/2 animate-[descer_2.4s_ease-in-out_infinite] bg-ivoire" /></span>
      </motion.div>
    </section>
  );
}
