import type { Metadata } from "next";
import Link from "next/link";
import { CabecaPagina } from "@/components/cabeca-pagina";
import { CartaoProduto } from "@/components/cartao-produto";
import { Item, Sequencia } from "@/components/movimento";
import { CATEGORIAS } from "@/dados/categorias";
import { buscar } from "@/lib/catalogo";

export const metadata: Metadata = { title: "Busca" };

export default async function Busca({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  const termo = (typeof q === "string" ? q : "").trim().slice(0, 80);
  const res = buscar(termo);
  return (
    <>
      <CabecaPagina trilha={[{ nome: "Busca" }]} sobre={termo ? `${res.length} resultado${res.length === 1 ? "" : "s"}` : "Busca"} titulo={[termo ? `“${termo}”` : "O que você procura?"]} />
      <div className="pagina">
        <form action="/busca" role="search" className="mb-16 flex max-w-xl items-center gap-4 border-b border-noir/40 focus-within:border-noir">
          <label htmlFor="q" className="sr-only">Buscar peças</label>
          <input id="q" name="q" defaultValue={termo} placeholder="Buscar novamente" className="h-12 w-full bg-transparent outline-none placeholder:text-noir/40" />
          <button type="submit" className="rotulo">Buscar</button>
        </form>
        {res.length ? (
          <Sequencia className="grid grid-cols-2 gap-x-4 gap-y-14 sm:gap-x-6 lg:grid-cols-4">
            {res.map((p) => <Item key={p.id}><CartaoProduto p={p} /></Item>)}
          </Sequencia>
        ) : (
          <div className="max-w-xl">
            {termo && <p className="font-serifa text-3xl">Nenhuma peça encontrada.</p>}
            <p className="mt-4 text-pierre">Tente um nome (Solène, Méridien), um material (couro, ouro, acetato) ou explore as categorias:</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {CATEGORIAS.map((c) => <li key={c.id}><Link href={`/colecao/${c.id}`} className="block rounded-full border border-noir/20 px-4 py-2 text-sm transition-colors duration-500 hover:bg-noir hover:text-ivoire">{c.nome}</Link></li>)}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}
