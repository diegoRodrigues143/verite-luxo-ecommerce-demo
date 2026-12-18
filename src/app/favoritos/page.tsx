"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { CabecaPagina } from "@/components/cabeca-pagina";
import { CartaoProduto } from "@/components/cartao-produto";
import { CURVA } from "@/components/movimento";
import { produtoPorId } from "@/dados/produtos";
import { opcaoDe } from "@/lib/catalogo";
import { useLoja, usePronto, useUI } from "@/store/loja";

export default function Favoritos() {
  const pronto = usePronto();
  const favoritos = useLoja((s) => s.favoritos);
  const adicionar = useLoja((s) => s.adicionar);
  const abrir = useUI((s) => s.abrir);
  const lista = favoritos.map(produtoPorId).filter((p) => !!p);
  return (
    <>
      <CabecaPagina trilha={[{ nome: "Favoritos" }]} sobre={pronto ? `${lista.length} ${lista.length === 1 ? "peça" : "peças"}` : " "} titulo={["Favoritos"]} texto="As peças que você guardou ficam salvas neste navegador." />
      <div className="pagina">
        {pronto && !lista.length && (
          <div className="py-10">
            <p className="font-serifa text-3xl">Nenhuma peça guardada ainda.</p>
            <p className="mt-3 text-pierre">Toque no coração de qualquer peça para guardá-la aqui.</p>
            <Link href="/colecao" className="botao mt-10">Explorar a coleção</Link>
          </div>
        )}
        <ul className="grid grid-cols-2 gap-x-4 gap-y-14 sm:gap-x-6 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {pronto && lista.map((p) => {
              const precisa = p.variacao?.tipo === "Tamanho";
              return (
                <motion.li key={p.id} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.8, ease: CURVA }}>
                  <CartaoProduto p={p} />
                  {precisa ? (
                    <Link href={`/produto/${p.id}`} className="botao botao-claro mt-5 w-full !min-h-12 !px-3">Escolher tamanho</Link>
                  ) : (
                    <button type="button" className="botao botao-claro mt-5 w-full !min-h-12 !px-3" onClick={() => { const o = opcaoDe(p)?.id ?? null; adicionar({ produtoId: p.id, opcao: o, quantidade: 1 }); abrir("sacola"); }}>
                      Adicionar à sacola
                    </button>
                  )}
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>
    </>
  );
}
