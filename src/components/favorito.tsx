"use client";
import { motion } from "motion/react";
import { useLoja, usePronto } from "@/store/loja";
import { IconeCoracao } from "./icones";

export function BotaoFavorito({ id, nome, className = "", comTexto = false }: { id: string; nome: string; className?: string; comTexto?: boolean }) {
  const pronto = usePronto();
  const ativo = useLoja((s) => s.favoritos.includes(id)) && pronto;
  const favoritar = useLoja((s) => s.favoritar);
  return (
    <button type="button" onClick={() => favoritar(id)} aria-pressed={ativo} aria-label={`${ativo ? "Remover" : "Adicionar"} ${nome} ${ativo ? "dos" : "aos"} favoritos`} className={`flex items-center gap-3 ${className}`}>
      <motion.span key={String(ativo)} initial={ativo ? { scale: 0.6 } : false} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 420, damping: 14 }} className="inline-flex">
        <IconeCoracao cheio={ativo} />
      </motion.span>
      {comTexto && <span className="rotulo">{ativo ? "Nos favoritos" : "Adicionar aos favoritos"}</span>}
    </button>
  );
}
