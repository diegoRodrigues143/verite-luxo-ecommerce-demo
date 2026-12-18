"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { produtoPorId } from "@/dados/produtos";
import { imagensDe, opcaoDe, precoDe, reais } from "@/lib/catalogo";
import { chave, MAX_POR_ITEM, useLoja, usePronto, useUI, type ItemSacola } from "@/store/loja";
import { Gaveta } from "./base";
import { IconeFechar, IconeMais, IconeMenos } from "./icones";
import { CURVA } from "./movimento";

export function useTotais() {
  const itens = useLoja((s) => s.itens);
  const subtotal = itens.reduce((t, i) => { const p = produtoPorId(i.produtoId); return p ? t + precoDe(p, i.opcao) * i.quantidade : t; }, 0);
  return { itens, subtotal, quantidade: itens.reduce((n, i) => n + i.quantidade, 0) };
}

export function LinhaSacola({ item, compacta = false, editavel = true }: { item: ItemSacola; compacta?: boolean; editavel?: boolean }) {
  const { quantidade, remover } = useLoja();
  const fechar = useUI((s) => s.fechar);
  const p = produtoPorId(item.produtoId);
  if (!p) return null;
  const op = opcaoDe(p, item.opcao);
  const k = chave(item);
  return (
    <motion.li layout="position" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 40, transition: { duration: 0.4 } }} transition={{ duration: 0.7, ease: CURVA }} className="flex gap-5 py-6">
      <Link href={`/produto/${p.id}${op ? `?opcao=${op.id}` : ""}`} onClick={fechar} className={`relative shrink-0 overflow-hidden bg-sable ${compacta ? "h-32 w-26" : "h-40 w-32"}`}>
        <Image src={imagensDe(p, item.opcao)[0]} alt={p.nome} fill sizes="8rem" className="object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-between gap-4">
          <div>
            <Link href={`/produto/${p.id}`} onClick={fechar} className="font-serifa text-xl leading-tight">{p.nome}</Link>
            <p className="text-[0.82rem] text-pierre">{p.linha}</p>
            {op && p.variacao && <p className="mt-1 text-[0.82rem] text-pierre">{p.variacao.tipo}: {op.nome}</p>}
          </div>
          <p className="shrink-0 text-sm tabular-nums">{reais(precoDe(p, item.opcao) * item.quantidade)}</p>
        </div>
        <div className="mt-auto flex items-center justify-between pt-4">
          {editavel ? (
            <div className="flex items-center border border-noir/20" role="group" aria-label={`Quantidade de ${p.nome}`}>
              <button type="button" className="p-2 disabled:opacity-30" onClick={() => quantidade(k, item.quantidade - 1)} disabled={item.quantidade <= 1} aria-label="Diminuir"><IconeMenos width={14} /></button>
              <span className="w-7 text-center text-sm tabular-nums" aria-live="polite">{item.quantidade}</span>
              <button type="button" className="p-2 disabled:opacity-30" onClick={() => quantidade(k, item.quantidade + 1)} disabled={item.quantidade >= MAX_POR_ITEM} aria-label="Aumentar"><IconeMais width={14} /></button>
            </div>
          ) : <span className="text-sm text-pierre">Quantidade: {item.quantidade}</span>}
          {editavel && <button type="button" onClick={() => remover(k)} className="rotulo traco-fixo text-pierre">Remover</button>}
        </div>
      </div>
    </motion.li>
  );
}

export function GavetaSacola() {
  const { painel, fechar } = useUI();
  const pronto = usePronto();
  const { itens, subtotal, quantidade } = useTotais();
  return (
    <Gaveta aberta={painel === "sacola"} fechar={fechar} tipo="gaveta direita" rotulo="Sacola">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-noir/10 px-6 py-5 sm:px-8">
          <p className="rotulo">Sacola {pronto && quantidade > 0 && <span className="text-pierre">({quantidade})</span>}</p>
          <button type="button" onClick={fechar} className="-mr-2 p-2" aria-label="Fechar sacola"><IconeFechar /></button>
        </div>
        {pronto && itens.length > 0 ? (
          <>
            <ul className="flex-1 divide-y divide-noir/10 overflow-y-auto px-6 sm:px-8">
              <AnimatePresence initial={false}>{itens.map((i) => <LinhaSacola key={chave(i)} item={i} compacta />)}</AnimatePresence>
            </ul>
            <div className="border-t border-noir/10 bg-sable/50 px-6 py-6 sm:px-8">
              <div className="flex justify-between"><span className="rotulo">Subtotal</span><span className="tabular-nums">{reais(subtotal)}</span></div>
              <p className="mt-2 text-[0.82rem] text-pierre">Entrega cortesia e embalagem VÉRITÉ incluídas.</p>
              <div className="mt-6 grid gap-3">
                <Link href="/checkout" onClick={fechar} className="botao">Finalizar compra</Link>
                <Link href="/sacola" onClick={fechar} className="botao botao-claro">Ver sacola</Link>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8 text-center">
            <p className="font-serifa text-3xl">Sua sacola está vazia</p>
            <p className="max-w-xs text-sm text-pierre">Explore as peças da Maison ou volte aos seus favoritos.</p>
            <Link href="/colecao" onClick={fechar} className="botao">Ver todas as peças</Link>
          </div>
        )}
      </div>
    </Gaveta>
  );
}
