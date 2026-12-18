"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDeferredValue, useState } from "react";
import { CATEGORIAS } from "@/dados/categorias";
import { buscar, reais } from "@/lib/catalogo";
import { useUI } from "@/store/loja";
import { Gaveta } from "./base";
import { IconeBusca, IconeFechar, IconeSeta } from "./icones";

const SUGESTOES = ["Relógio", "Couro de bezerro", "Ouro", "Acetato", "Édition Atelier"];

/** Busca em sobreposição: resultados enquanto digita, sugestões quando vazio. */
export function BuscaPainel() {
  const { painel, fechar } = useUI();
  const [termo, setTermo] = useState("");
  const adiado = useDeferredValue(termo);
  const router = useRouter();
  const res = buscar(adiado).slice(0, 6);
  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!termo.trim()) return;
    fechar();
    router.push(`/busca?q=${encodeURIComponent(termo.trim())}`);
  };
  return (
    <Gaveta aberta={painel === "busca"} fechar={fechar} tipo="topo" rotulo="Buscar">
      <div className="pagina pb-14 pt-5">
        <div className="flex justify-end">
          <button type="button" onClick={fechar} className="-mr-2 flex items-center gap-3 p-2" aria-label="Fechar busca"><span className="rotulo">Fechar</span><IconeFechar /></button>
        </div>
        <form onSubmit={enviar} role="search" className="mx-auto mt-6 max-w-4xl">
          <label htmlFor="busca" className="rotulo text-pierre">O que você procura?</label>
          <div className="mt-3 flex items-center gap-4 border-b border-noir/40 pb-3 focus-within:border-noir">
            <IconeBusca className="shrink-0" />
            <input id="busca" autoFocus value={termo} onChange={(e) => setTermo(e.target.value)} placeholder="Bolsas, relógios, couro…" autoComplete="off" className="w-full bg-transparent font-serifa text-[clamp(1.6rem,4vw,2.6rem)] outline-none placeholder:text-noir/30" />
            <button type="submit" aria-label="Ver todos os resultados" className="shrink-0 p-2 disabled:opacity-30" disabled={!termo.trim()}><IconeSeta /></button>
          </div>
          {!adiado.trim() ? (
            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              <div>
                <p className="rotulo text-pierre">Sugestões</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {SUGESTOES.map((s) => <li key={s}><button type="button" onClick={() => setTermo(s)} className="rounded-full border border-noir/20 px-4 py-2 text-sm transition-colors duration-500 hover:border-noir hover:bg-noir hover:text-ivoire">{s}</button></li>)}
                </ul>
              </div>
              <div>
                <p className="rotulo text-pierre">Categorias</p>
                <ul className="mt-4 grid grid-cols-2 gap-y-2">
                  {CATEGORIAS.map((c) => <li key={c.id}><Link href={`/colecao/${c.id}`} onClick={fechar} className="traco text-sm">{c.nome}</Link></li>)}
                </ul>
              </div>
            </div>
          ) : (
            <div className="mt-10" aria-live="polite">
              <p className="rotulo text-pierre">{res.length ? `${buscar(adiado).length} resultado${buscar(adiado).length > 1 ? "s" : ""}` : "Nenhuma peça encontrada. Tente outra palavra."}</p>
              <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
                {res.map((p) => (
                  <li key={p.id}>
                    <Link href={`/produto/${p.id}`} onClick={fechar} className="group block">
                      <div className="relative aspect-[4/5] overflow-hidden bg-sable"><Image src={p.imagens[0]} alt="" fill sizes="12rem" className="object-cover transition-transform duration-1000 group-hover:scale-105" /></div>
                      <p className="mt-3 font-serifa text-lg leading-tight">{p.nome}</p>
                      <p className="text-xs text-pierre">{reais(p.preco)}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </form>
      </div>
    </Gaveta>
  );
}
