"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Produto } from "@/dados/produtos";
import { imagensDe, opcaoDe, precoDe, reais } from "@/lib/catalogo";
import { chave, useLoja, useUI } from "@/store/loja";
import { BotaoFavorito } from "./favorito";
import { IconeCheck, IconeFechar, IconeMais } from "./icones";
import { CURVA } from "./movimento";

function Acordeao({ titulo, children, aberto = false }: { titulo: string; children: React.ReactNode; aberto?: boolean }) {
  return (
    <details className="group border-b border-noir/10" open={aberto}>
      <summary className="flex list-none items-center justify-between py-5 [&::-webkit-details-marker]:hidden">
        <span className="rotulo">{titulo}</span>
        <IconeMais width={16} className="transition-transform duration-500 ease-[var(--ease-verite)] group-open:rotate-45" />
      </summary>
      <div className="pb-6 text-sm leading-relaxed text-pierre">{children}</div>
    </details>
  );
}

/** Galeria com lupa (desktop) e tela cheia; coluna de compra fixa ao lado. */
export function DetalheProduto({ p }: { p: Produto }) {
  const [opcao, setOpcao] = useState(opcaoDe(p)?.id ?? null);
  // a página é pré-gerada; a cor vinda do link (?opcao=) é aplicada no navegador
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("opcao");
    const o = p.variacao?.tipo !== "Tamanho" && p.variacao?.opcoes.find((x) => x.id === id);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- só existe no navegador
    if (o) setOpcao(o.id);
  }, [p]);
  const [estado, setEstado] = useState<"" | "ok">("");
  const [ampliada, setAmpliada] = useState<number | null>(null);
  const [erroOpcao, setErroOpcao] = useState(false);
  const precisaEscolher = p.variacao?.tipo === "Tamanho";
  const [escolhido, setEscolhido] = useState(!precisaEscolher);
  const adicionar = useLoja((s) => s.adicionar);
  const abrir = useUI((s) => s.abrir);
  const router = useRouter();
  const rota = usePathname();
  const fotos = imagensDe(p, opcao);
  const op = opcaoDe(p, opcao);

  const escolher = (id: string) => {
    setOpcao(id);
    setEscolhido(true);
    setErroOpcao(false);
    if (p.variacao?.tipo !== "Tamanho") router.replace(`${rota}?opcao=${id}`, { scroll: false });
  };
  const comprar = () => {
    if (!escolhido) { setErroOpcao(true); return; }
    const item = { produtoId: p.id, opcao, quantidade: 1 };
    adicionar(item);
    setEstado("ok");
    setTimeout(() => { setEstado(""); abrir("sacola", chave(item)); }, 900);
  };

  return (
    <div className="pagina grid gap-10 lg:grid-cols-12 lg:gap-16">
      {/* galeria: no celular, rolagem horizontal; no desktop, fotos empilhadas */}
      <div className="lg:col-span-7">
        <ul className="sem-barra -mx-[clamp(1.25rem,4.5vw,4.5rem)] flex snap-x snap-mandatory overflow-x-auto lg:mx-0 lg:grid lg:gap-4 lg:overflow-visible" aria-label="Fotos">
          {fotos.map((src, i) => (
            <li key={src} className="w-full shrink-0 snap-center">
              <button type="button" onClick={() => setAmpliada(i)} className="group relative block aspect-[4/5] w-full overflow-hidden bg-sable" aria-label={`Ampliar foto ${i + 1} de ${fotos.length}`}>
                <AnimatePresence initial={false}>
                  <motion.span key={src} className="absolute inset-0" initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1, ease: CURVA }}>
                    <Image src={src} alt={`${p.nome}${op ? `, ${op.nome}` : ""}, foto ${i + 1}`} fill preload={i === 0} sizes="(min-width:1024px) 58vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-verite)] group-hover:scale-[1.03]" />
                  </motion.span>
                </AnimatePresence>
              </button>
            </li>
          ))}
        </ul>
        <p className="rotulo mt-3 text-center text-[0.6rem] text-pierre lg:hidden">Deslize para ver {fotos.length} fotos</p>
      </div>

      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          {p.edicao && <p className="rotulo text-laiton">{p.edicao}</p>}
          {!p.edicao && p.novidade && <p className="rotulo text-laiton">Novidade</p>}
          <h1 className="mt-4 text-[clamp(2.6rem,4.6vw,4rem)] font-light">{p.nome}</h1>
          <p className="mt-2 font-serifa text-xl italic text-cacao">{p.linha}</p>
          <p className="mt-6 text-lg tabular-nums" aria-live="polite">{reais(precoDe(p, opcao))}</p>
          <p className="text-xs text-pierre">Em até 10× sem juros · Entrega cortesia</p>

          <p className="mt-8 max-w-lg text-pierre">{p.descricao}</p>

          {p.variacao && (
            <fieldset className="mt-10">
              <legend className="rotulo flex w-full justify-between">
                <span>{p.variacao.tipo}{escolhido && op ? <span className="ml-3 normal-case tracking-normal text-pierre">{op.nome}</span> : null}</span>
                {precisaEscolher && <span className="normal-case tracking-normal text-pierre">Selecione</span>}
              </legend>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.variacao.opcoes.map((o) => {
                  const ativo = escolhido && o.id === opcao;
                  return o.amostra ? (
                    <label key={o.id} className="relative grid size-11 place-items-center" title={o.nome}>
                      <input type="radio" name="opcao" className="peer sr-only" checked={ativo} onChange={() => escolher(o.id)} aria-label={o.nome} />
                      <span className="absolute inset-0 rounded-full border border-transparent transition-colors duration-500 peer-checked:border-noir peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2" />
                      <span className="size-8 rounded-full ring-1 ring-noir/15" style={{ background: o.amostra }} />
                    </label>
                  ) : (
                    <label key={o.id}>
                      <input type="radio" name="opcao" className="peer sr-only" checked={ativo} onChange={() => escolher(o.id)} />
                      <span className="block border border-noir/20 px-5 py-3 text-sm transition-colors duration-500 hover:border-noir peer-checked:border-noir peer-checked:bg-noir peer-checked:text-ivoire peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2">
                        {o.nome}{o.acrescimo ? <span className="ml-2 opacity-60">+ {reais(o.acrescimo)}</span> : null}
                      </span>
                    </label>
                  );
                })}
              </div>
              <p className="mt-3 min-h-5 text-xs text-erro" role="alert">{erroOpcao ? `Selecione ${p.variacao.tipo.toLowerCase()} para continuar.` : ""}</p>
            </fieldset>
          )}

          <div className="mt-6 flex gap-3">
            <button type="button" onClick={comprar} className="botao flex-1" disabled={estado === "ok"}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={estado} className="flex items-center gap-3" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.35, ease: CURVA }}>
                  {estado === "ok" ? <><IconeCheck width={16} /> Adicionado</> : "Adicionar à sacola"}
                </motion.span>
              </AnimatePresence>
            </button>
            <BotaoFavorito id={p.id} nome={p.nome} className="grid size-14 shrink-0 place-items-center border border-noir/20 transition-colors duration-500 hover:border-noir" />
          </div>
          <a href="/atendimento#agendar" className="rotulo traco-fixo mt-6 inline-block">Ver na boutique com um consultor</a>

          <div className="mt-10 border-t border-noir/10">
            <Acordeao titulo="Detalhes" aberto><ul className="list-disc space-y-1 pl-4">{p.detalhes.map((d) => <li key={d}>{d}</li>)}</ul><p className="mt-3">Dimensões: {p.dimensoes}</p></Acordeao>
            <Acordeao titulo="Materiais e origem"><p>{p.materiais}</p><p className="mt-3">{p.feitoEm}.</p></Acordeao>
            <Acordeao titulo="Cuidados">{p.cuidados}</Acordeao>
            <Acordeao titulo="Entrega e devoluções"><p>Entrega cortesia em todo o Brasil, com seguro e em mãos. Trocas e devoluções em até 30 dias. Toda peça segue em embalagem VÉRITÉ, com mensagem escrita à mão se desejar.</p></Acordeao>
          </div>
        </div>
      </div>

      <Ampliar fotos={fotos} nome={p.nome} indice={ampliada} fechar={() => setAmpliada(null)} mudar={setAmpliada} />
    </div>
  );
}

/** Tela cheia com lupa que segue o cursor. */
function Ampliar({ fotos, nome, indice, fechar, mudar }: { fotos: string[]; nome: string; indice: number | null; fechar: () => void; mudar: (i: number) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [origem, setOrigem] = useState("50% 50%");
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    const d = ref.current;
    if (d && indice !== null && !d.open) d.showModal();
    if (d && indice === null && d.open) d.close();
  }, [indice]);
  return (
    <dialog ref={ref} className="topo !h-dvh bg-ivoire" aria-label={`Fotos de ${nome}`} onClose={() => { setZoom(false); fechar(); }}>
      {indice !== null && (
        <div className="relative h-dvh">
          <button
            type="button"
            className={`relative block h-full w-full overflow-hidden ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}
            onClick={() => setZoom((z) => !z)}
            onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setOrigem(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`); }}
            aria-label={zoom ? "Afastar" : "Aproximar"}
          >
            <Image src={fotos[indice]} alt={`${nome}, foto ${indice + 1} ampliada`} fill sizes="100vw" quality={85} className="object-contain transition-transform duration-700 ease-[var(--ease-verite)]" style={{ transform: zoom ? "scale(2)" : "none", transformOrigin: origem }} />
          </button>
          <button type="button" onClick={() => ref.current?.close()} className="absolute right-4 top-4 flex items-center gap-3 bg-ivoire/80 p-3" aria-label="Fechar fotos"><span className="rotulo">Fechar</span><IconeFechar /></button>
          {fotos.length > 1 && (
            <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-3">
              {fotos.map((_, i) => <button key={i} type="button" onClick={() => { setZoom(false); mudar(i); }} aria-label={`Foto ${i + 1}`} aria-current={i === indice} className="py-4"><span className={`block h-px w-12 transition-colors ${i === indice ? "bg-noir" : "bg-noir/25"}`} /></button>)}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
