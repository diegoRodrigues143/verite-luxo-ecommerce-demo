"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useState, useTransition } from "react";
import { CATEGORIAS, type CategoriaId } from "@/dados/categorias";
import { FAIXAS, filtrar, ORDENS, produtosDa, valores, type Ordem } from "@/lib/catalogo";
import { Gaveta } from "./base";
import { CartaoProduto } from "./cartao-produto";
import { IconeCheck, IconeFechar, IconeFiltro } from "./icones";
import { CURVA } from "./movimento";

const lista = (v: string | null) => (v ? v.split(",").filter(Boolean) : []);

/** Catálogo com filtros combináveis e ordenação. O estado fica na URL: dá para compartilhar o link. */
export function Catalogo({ categoria }: { categoria?: CategoriaId }) {
  const sp = useSearchParams();
  const router = useRouter();
  const rota = usePathname();
  const [, iniciar] = useTransition();
  const [aberto, setAberto] = useState(false);

  const base = produtosDa(categoria);
  const f = {
    categoria,
    material: lista(sp.get("material")),
    tom: lista(sp.get("tom")),
    faixa: lista(sp.get("preco")),
    ordem: (ORDENS.some((o) => o.id === sp.get("ordem")) ? sp.get("ordem") : "destaque") as Ordem,
  };
  const res = filtrar(base, f);
  const ativos = f.material.length + f.tom.length + f.faixa.length;

  const definir = (campo: string, valor: string[] | string | null) => {
    const q = new URLSearchParams(sp.toString());
    const v = Array.isArray(valor) ? valor.join(",") : valor;
    if (v && v !== "destaque") q.set(campo, v); else q.delete(campo);
    iniciar(() => router.replace(`${rota}${q.size ? `?${q}` : ""}`, { scroll: false }));
  };
  const alternar = (campo: "material" | "tom" | "preco", atual: string[], v: string) =>
    definir(campo, atual.includes(v) ? atual.filter((x) => x !== v) : [...atual, v]);
  const limpar = () => iniciar(() => router.replace(rota, { scroll: false }));

  const grupos = [
    { campo: "material" as const, titulo: "Material", opcoes: valores(base, "material").map((v) => ({ id: v, nome: v })), atual: f.material },
    { campo: "tom" as const, titulo: "Tom", opcoes: valores(base, "tom").map((v) => ({ id: v, nome: v })), atual: f.tom },
    { campo: "preco" as const, titulo: "Preço", opcoes: FAIXAS.filter((x) => base.some((p) => p.preco >= x.min && p.preco < x.max)).map((x) => ({ id: x.id, nome: x.nome })), atual: f.faixa },
  ];

  return (
    <>
      <div className="sob-cabecalho sticky z-30 -mt-px border-y border-noir/10 bg-ivoire/95 backdrop-blur-md">
        <div className="pagina flex h-14 items-center justify-between gap-4">
          <nav aria-label="Categorias" className="sem-barra -mx-1 hidden flex-1 gap-6 overflow-x-auto px-1 md:flex">
            <Link href="/colecao" aria-current={!categoria ? "page" : undefined} className="rotulo traco shrink-0">Todas</Link>
            {CATEGORIAS.map((c) => <Link key={c.id} href={`/colecao/${c.id}`} aria-current={categoria === c.id ? "page" : undefined} className="rotulo traco shrink-0">{c.nome}</Link>)}
          </nav>
          <p className="rotulo text-pierre md:hidden" aria-live="polite">{res.length} {res.length === 1 ? "peça" : "peças"}</p>
          <button type="button" onClick={() => setAberto(true)} className="flex shrink-0 items-center gap-3 py-2">
            <IconeFiltro /><span className="rotulo">Filtrar e ordenar{ativos ? ` (${ativos})` : ""}</span>
          </button>
        </div>
      </div>

      <div className="pagina pt-10">
        <div className="mb-10 hidden items-center justify-between md:flex">
          <p className="rotulo text-pierre" aria-live="polite">{res.length} {res.length === 1 ? "peça" : "peças"}</p>
          <AnimatePresence>
            {ativos > 0 && (
              <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-wrap items-center gap-2">
                {grupos.flatMap((g) => g.atual.map((v) => (
                  <li key={g.campo + v}>
                    <button type="button" onClick={() => alternar(g.campo, g.atual, v)} className="flex items-center gap-2 rounded-full border border-noir/20 py-1.5 pl-4 pr-3 text-xs transition-colors duration-500 hover:border-noir" aria-label={`Remover filtro ${g.opcoes.find((o) => o.id === v)?.nome ?? v}`}>
                      {g.opcoes.find((o) => o.id === v)?.nome ?? v}<IconeFechar width={12} />
                    </button>
                  </li>
                )))}
                <li><button type="button" onClick={limpar} className="rotulo traco-fixo ml-3">Limpar</button></li>
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {res.length ? (
          <motion.ul layout className="grid grid-cols-2 gap-x-4 gap-y-14 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {res.map((p, i) => (
                <motion.li key={p.id} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.3 } }} transition={{ duration: 0.9, ease: CURVA, delay: Math.min(i, 8) * 0.05 }}>
                  <CartaoProduto p={p} prioridade={i < 4} sizes="(min-width:1280px) 23vw, (min-width:1024px) 31vw, 50vw" />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <div className="py-24 text-center">
            <p className="font-serifa text-3xl">Nenhuma peça com essa combinação</p>
            <button type="button" onClick={limpar} className="botao botao-claro mt-8">Limpar filtros</button>
          </div>
        )}
      </div>

      <Gaveta aberta={aberto} fechar={() => setAberto(false)} tipo="gaveta direita" rotulo="Filtrar e ordenar">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-noir/10 px-6 py-5 sm:px-8">
            <p className="rotulo">Filtrar e ordenar</p>
            <button type="button" onClick={() => setAberto(false)} className="-mr-2 p-2" aria-label="Fechar filtros"><IconeFechar /></button>
          </div>
          <div className="flex-1 space-y-10 overflow-y-auto px-6 py-8 sm:px-8">
            <fieldset>
              <legend className="rotulo text-pierre">Ordenar por</legend>
              <div className="mt-4 space-y-1">
                {ORDENS.map((o) => (
                  <label key={o.id} className="flex items-center gap-4 py-1.5">
                    <input type="radio" name="ordem" className="peer sr-only" checked={f.ordem === o.id} onChange={() => definir("ordem", o.id)} />
                    <span className="grid size-4 place-items-center rounded-full border border-noir/40 peer-checked:border-noir peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-4 [&>span]:scale-0 peer-checked:[&>span]:scale-100"><span className="size-2 rounded-full bg-noir transition-transform duration-500 ease-[var(--ease-verite)]" /></span>
                    <span className="text-sm">{o.nome}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {grupos.map((g) => g.opcoes.length > 1 && (
              <fieldset key={g.campo}>
                <legend className="rotulo text-pierre">{g.titulo}</legend>
                <div className="mt-4 space-y-1">
                  {g.opcoes.map((o) => {
                    const on = g.atual.includes(o.id);
                    const n = filtrar(base, { ...f, [g.campo === "preco" ? "faixa" : g.campo]: [o.id] }).length;
                    return (
                      <label key={o.id} className="flex items-center gap-4 py-1.5">
                        <input type="checkbox" className="peer sr-only" checked={on} onChange={() => alternar(g.campo, g.atual, o.id)} />
                        <span className="grid size-4 place-items-center border border-noir/40 transition-colors duration-300 peer-checked:border-noir peer-checked:bg-noir peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-4">
                          <IconeCheck width={12} height={12} className={`text-ivoire transition-transform duration-500 ease-[var(--ease-verite)] ${on ? "scale-100" : "scale-0"}`} />
                        </span>
                        <span className="flex-1 text-sm">{o.nome}</span>
                        <span className="text-xs tabular-nums text-pierre">{n}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 border-t border-noir/10 px-6 py-5 sm:px-8">
            <button type="button" onClick={limpar} className="botao botao-claro !px-4" disabled={!ativos && f.ordem === "destaque"}>Limpar</button>
            <button type="button" onClick={() => setAberto(false)} className="botao !px-4">Ver {res.length}</button>
          </div>
        </div>
      </Gaveta>
    </>
  );
}
