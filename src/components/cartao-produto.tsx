import Image from "next/image";
import Link from "next/link";
import type { Produto } from "@/dados/produtos";
import { reais } from "@/lib/catalogo";
import { BotaoFavorito } from "./favorito";

/** Cartão de produto: foto de estúdio; no hover, o detalhe aparece por cima com zoom lento. */
export function CartaoProduto({ p, prioridade = false, sizes = "(min-width: 1024px) 25vw, 50vw" }: { p: Produto; prioridade?: boolean; sizes?: string }) {
  const cores = p.variacao?.tipo === "Cor" ? p.variacao.opcoes : [];
  const href = `/produto/${p.id}`;
  return (
    <article className="group">
      <Link href={href} tabIndex={-1} aria-hidden className="relative block aspect-[4/5] overflow-hidden bg-sable">
        <Image src={p.imagens[0]} alt="" fill sizes={sizes} preload={prioridade} className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-verite)] group-hover:scale-[1.04]" />
        <Image src={p.imagens[1]} alt="" fill sizes={sizes} className="scale-[1.06] object-cover opacity-0 transition-[opacity,transform] duration-[1.2s] ease-[var(--ease-verite)] group-hover:scale-100 group-hover:opacity-100 max-md:hidden" />
        {(p.edicao || p.novidade) && <span className="rotulo absolute left-4 top-4 text-[0.6rem] text-noir/80">{p.edicao ? "Édition Atelier" : "Novidade"}</span>}
      </Link>
      <div className="mt-5 flex items-start justify-between gap-3">
        <Link href={href} className="min-w-0">
          <h3 className="font-serifa text-[1.3rem] leading-tight sm:text-[1.4rem]">{p.nome}</h3>
          <p className="mt-1 text-[0.82rem] leading-snug text-pierre">{p.linha}</p>
          <p className="mt-2 text-[0.85rem] tracking-wide tabular-nums">{reais(p.preco)}</p>
        </Link>
        <BotaoFavorito id={p.id} nome={p.nome} className="-mr-2 -mt-1 shrink-0 p-2" />
      </div>
      {cores.length > 1 && (
        <p className="mt-3 flex gap-1.5" aria-label={`Disponível em ${cores.length} cores`}>
          {cores.map((c) => <span key={c.id} title={c.nome} className="size-2.5 rounded-full ring-1 ring-noir/15" style={{ background: c.amostra }} />)}
        </p>
      )}
    </article>
  );
}
