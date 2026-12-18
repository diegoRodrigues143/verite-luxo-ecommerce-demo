"use client";
/**
 * Vocabulário de movimento da VÉRITÉ: lento, contido, sempre de baixo para cima ou do centro para fora.
 * Revelar (surge ao rolar), Sequencia/Item (em ordem), Titulo (linhas sobem de trás de uma máscara),
 * Cortina (imagem se revela de baixo para cima) e Paralaxe (deslocamento lento na rolagem).
 */
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { useRef, type ReactNode } from "react";

export const CURVA = [0.22, 0.8, 0.24, 1] as const;
const VER = { once: true, margin: "0px 0px -10% 0px" } as const;

export function Revelar({ children, className, atraso = 0 }: { children: ReactNode; className?: string; atraso?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={VER} transition={{ duration: 1.1, ease: CURVA, delay: atraso }}>
      {children}
    </motion.div>
  );
}

const pai: Variants = { antes: {}, depois: { transition: { staggerChildren: 0.1 } } };
const filho: Variants = { antes: { opacity: 0, y: 32 }, depois: { opacity: 1, y: 0, transition: { duration: 1.1, ease: CURVA } } };

export function Sequencia({ children, className }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} variants={pai} initial="antes" whileInView="depois" viewport={{ once: true, margin: "0px 0px -6% 0px" }}>{children}</motion.div>;
}
export function Item({ children, className }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} variants={filho}>{children}</motion.div>;
}

export function Titulo({ linhas, className, como = "h2", aoCarregar = false, atraso = 0 }: { linhas: string[]; className?: string; como?: "h1" | "h2"; aoCarregar?: boolean; atraso?: number }) {
  const Tag = como === "h1" ? motion.h1 : motion.h2;
  const gatilho = aoCarregar ? { animate: "depois" } : { whileInView: "depois", viewport: VER };
  return (
    <Tag className={className} initial="antes" {...gatilho} transition={{ staggerChildren: 0.13, delayChildren: atraso }} aria-label={linhas.join(" ")}>
      {linhas.map((l, i) => (
        <span key={i} aria-hidden className="-mb-[0.16em] block overflow-hidden pb-[0.16em]">
          <motion.span className="block" variants={{ antes: { y: "115%" }, depois: { y: 0 } }} transition={{ duration: 1.25, ease: CURVA }}>{l}</motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** A imagem se revela de baixo para cima enquanto assenta do zoom. */
export function Cortina({ children, className, aoCarregar = false, atraso = 0 }: { children: ReactNode; className?: string; aoCarregar?: boolean; atraso?: number }) {
  const reduzido = useReducedMotion();
  const gatilho = aoCarregar ? { animate: "aberta" } : { whileInView: "aberta", viewport: VER };
  return (
    <motion.div className={`relative overflow-hidden ${className ?? ""}`} initial="fechada" {...gatilho}>
      <motion.div
        className="absolute inset-0"
        variants={{ fechada: { clipPath: reduzido ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }, aberta: { clipPath: "inset(0% 0% 0% 0%)" } }}
        transition={{ duration: 1.5, ease: CURVA, delay: atraso }}
      >
        <motion.div className="absolute inset-0" variants={{ fechada: { scale: reduzido ? 1 : 1.18 }, aberta: { scale: 1 } }} transition={{ duration: 2.2, ease: CURVA, delay: atraso }}>
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Paralaxe({ children, className, forca = 8 }: { children: ReactNode; className?: string; forca?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduzido = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const passo = forca / (1 + forca / 50);
  const y = useTransform(scrollYProgress, [0, 1], reduzido ? ["0%", "0%"] : [`-${passo}%`, `${passo}%`]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <motion.div className="absolute inset-x-0" style={{ y, top: `-${forca}%`, bottom: `-${forca}%` }}>{children}</motion.div>
    </div>
  );
}
