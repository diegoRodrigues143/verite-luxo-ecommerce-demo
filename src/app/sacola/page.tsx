"use client";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import { CabecaPagina } from "@/components/cabeca-pagina";
import { LinhaSacola, useTotais } from "@/components/sacola";
import { SERVICOS } from "@/dados/loja";
import { reais } from "@/lib/catalogo";
import { chave, usePronto } from "@/store/loja";

export default function Sacola() {
  const pronto = usePronto();
  const { itens, subtotal, quantidade } = useTotais();
  return (
    <>
      <CabecaPagina trilha={[{ nome: "Sacola" }]} sobre={pronto ? `${quantidade} ${quantidade === 1 ? "item" : "itens"}` : " "} titulo={["Sua sacola"]} />
      <div className="pagina">
        {pronto && !itens.length ? (
          <div>
            <p className="font-serifa text-3xl">Sua sacola está vazia.</p>
            <Link href="/colecao" className="botao mt-10">Ver todas as peças</Link>
          </div>
        ) : (
          <div className="grid gap-14 lg:grid-cols-12">
            <ul className="divide-y divide-noir/10 border-y border-noir/10 lg:col-span-7">
              <AnimatePresence initial={false}>{pronto && itens.map((i) => <LinhaSacola key={chave(i)} item={i} />)}</AnimatePresence>
            </ul>
            <aside className="lg:col-span-4 lg:col-start-9" aria-label="Resumo">
              <div className="bg-sable/60 p-8 lg:sticky lg:top-28">
                <p className="rotulo">Resumo</p>
                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{reais(subtotal)}</dd></div>
                  <div className="flex justify-between"><dt>Entrega</dt><dd>Cortesia</dd></div>
                  <div className="flex justify-between border-t border-noir/15 pt-4 text-base"><dt>Total</dt><dd className="tabular-nums">{reais(subtotal)}</dd></div>
                </dl>
                <p className="mt-2 text-xs text-pierre">ou 10× de {reais(Math.ceil(subtotal / 10))} sem juros</p>
                <Link href="/checkout" className="botao mt-8 w-full" aria-disabled={!itens.length}>Finalizar compra</Link>
                <ul className="mt-8 space-y-3 border-t border-noir/10 pt-6 text-xs text-pierre">
                  {SERVICOS.slice(0, 2).map((s) => <li key={s.titulo}><strong className="text-noir">{s.titulo}.</strong> {s.texto}</li>)}
                </ul>
              </div>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
