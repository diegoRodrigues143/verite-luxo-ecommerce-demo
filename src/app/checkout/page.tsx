"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Migalhas } from "@/components/cabeca-pagina";
import { CURVA } from "@/components/movimento";
import { useTotais } from "@/components/sacola";
import { BOUTIQUES, LOJA } from "@/dados/loja";
import { produtoPorId } from "@/dados/produtos";
import { imagensDe, opcaoDe, precoDe, reais } from "@/lib/catalogo";
import { cartaoValido, cpfValido, digitos, emailOk, mascara, validadeOk } from "@/lib/validacao";
import { useLoja, usePronto } from "@/store/loja";

const ENTREGAS = [
  { id: "cortesia", nome: "Entrega cortesia", prazo: "2 a 4 dias úteis, em mãos e com seguro", valor: 0 },
  { id: "expressa", nome: "Entrega expressa", prazo: "No mesmo dia em São Paulo e no Rio (pedidos até 13h)", valor: 150 },
  { id: "boutique", nome: "Retirada na boutique", prazo: "Pronta em 24 horas, reservada por 15 dias", valor: 0 },
];
const UFS = "AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(" ");

type Dados = Record<"nome" | "email" | "tel" | "cpf" | "cep" | "rua" | "numero" | "compl" | "bairro" | "cidade" | "uf" | "cartao" | "titular" | "validade" | "cvv" | "mensagem", string>;
const VAZIO: Dados = { nome: "", email: "", tel: "", cpf: "", cep: "", rua: "", numero: "", compl: "", bairro: "", cidade: "", uf: "", cartao: "", titular: "", validade: "", cvv: "", mensagem: "" };

function Campo({ id, rotulo, erro, className = "", ...p }: { id: keyof Dados; rotulo: string; erro?: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={`relative ${className}`}>
      <input id={id} name={id} placeholder=" " aria-invalid={!!erro} aria-describedby={erro ? `${id}-erro` : undefined} className="campo peer" {...p} />
      <label htmlFor={id} className="pointer-events-none absolute left-0 top-4 origin-left text-pierre transition-transform duration-500 ease-[var(--ease-verite)] peer-focus:-translate-y-4 peer-focus:scale-[0.78] peer-[:not(:placeholder-shown)]:-translate-y-4 peer-[:not(:placeholder-shown)]:scale-[0.78]">{rotulo}</label>
      {erro && <p id={`${id}-erro`} className="mt-1.5 text-xs text-erro">{erro}</p>}
    </div>
  );
}

function Etapa({ n, titulo, children }: { n: number; titulo: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-noir/10 pt-10">
      <legend className="sr-only">{titulo}</legend>
      <p className="flex items-baseline gap-4"><span className="rotulo text-laiton">0{n}</span><span className="font-serifa text-3xl">{titulo}</span></p>
      <div className="mt-8">{children}</div>
    </fieldset>
  );
}

export default function Checkout() {
  const pronto = usePronto();
  const { itens, subtotal } = useTotais();
  const concluir = useLoja((s) => s.concluir);
  const router = useRouter();
  const [d, setD] = useState<Dados>(VAZIO);
  const [erros, setErros] = useState<Partial<Record<keyof Dados, string>>>({});
  const [entrega, setEntrega] = useState("cortesia");
  const [boutique, setBoutique] = useState(BOUTIQUES[0].cidade);
  const [presente, setPresente] = useState(false);
  const [pagamento, setPagamento] = useState<"cartao" | "pix">("cartao");
  const [parcelas, setParcelas] = useState(1);
  const [enviando, setEnviando] = useState(false);
  const [cepInfo, setCepInfo] = useState("");

  const frete = ENTREGAS.find((e) => e.id === entrega)!.valor;
  const total = subtotal + frete;
  const retirada = entrega === "boutique";

  const mudar = (k: keyof Dados, v: string) => { setD((x) => ({ ...x, [k]: v })); if (erros[k]) setErros((e) => ({ ...e, [k]: undefined })); };

  const buscarCep = async (cep: string) => {
    if (digitos(cep).length !== 8) return;
    setCepInfo("Buscando endereço…");
    try {
      const r = await fetch(`https://viacep.com.br/ws/${digitos(cep)}/json/`);
      const j = await r.json();
      if (j.erro) { setCepInfo("CEP não encontrado. Preencha o endereço."); return; }
      setD((x) => ({ ...x, rua: j.logradouro || x.rua, bairro: j.bairro || x.bairro, cidade: j.localidade || x.cidade, uf: j.uf || x.uf }));
      setCepInfo("");
    } catch { setCepInfo("Não foi possível consultar o CEP. Preencha o endereço."); }
  };

  const validar = () => {
    const e: Partial<Record<keyof Dados, string>> = {};
    if (d.nome.trim().split(/\s+/).length < 2) e.nome = "Informe nome e sobrenome.";
    if (!emailOk(d.email)) e.email = "Digite um e-mail válido.";
    if (digitos(d.tel).length < 10) e.tel = "Digite um telefone com DDD.";
    if (!cpfValido(d.cpf)) e.cpf = "CPF inválido.";
    if (!retirada) {
      if (digitos(d.cep).length !== 8) e.cep = "CEP com 8 dígitos.";
      if (!d.rua.trim()) e.rua = "Informe a rua.";
      if (!d.numero.trim()) e.numero = "Informe o número.";
      if (!d.bairro.trim()) e.bairro = "Informe o bairro.";
      if (!d.cidade.trim()) e.cidade = "Informe a cidade.";
      if (!UFS.includes(d.uf)) e.uf = "Escolha o estado.";
    }
    if (pagamento === "cartao") {
      if (!cartaoValido(d.cartao)) e.cartao = "Número de cartão inválido.";
      if (d.titular.trim().length < 3) e.titular = "Nome como está no cartão.";
      if (!validadeOk(d.validade)) e.validade = "Validade MM/AA no futuro.";
      if (!/^\d{3,4}$/.test(d.cvv)) e.cvv = "3 ou 4 dígitos.";
    }
    setErros(e);
    return e;
  };

  const enviar = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validar();
    const primeiro = Object.keys(e)[0];
    if (primeiro) { document.getElementById(primeiro)?.focus(); return; }
    setEnviando(true);
    await new Promise((r) => setTimeout(r, 1800));
    const numero = `VR-${Date.now().toString().slice(-6)}`;
    const ent = ENTREGAS.find((x) => x.id === entrega)!;
    concluir({
      numero, data: new Date().toISOString(),
      itens: itens.map((i) => ({ ...i, preco: precoDe(produtoPorId(i.produtoId)!, i.opcao) })),
      subtotal, entrega: frete, total, nome: d.nome.trim(), email: d.email.trim(),
      endereco: retirada ? `Boutique ${boutique}: ${BOUTIQUES.find((b) => b.cidade === boutique)?.endereco}` : `${d.rua}, ${d.numero}${d.compl ? `, ${d.compl}` : ""} · ${d.bairro} · ${d.cidade}/${d.uf} · ${d.cep}`,
      metodoEntrega: `${ent.nome}: ${ent.prazo}`,
      // só os 4 últimos dígitos: nenhum dado de cartão é guardado
      pagamento: pagamento === "pix" ? "Pix" : `Cartão final ${digitos(d.cartao).slice(-4)} · ${parcelas}× de ${reais(Math.ceil(total / parcelas))}`,
      presente, mensagem: presente ? d.mensagem.trim() : "",
    });
    router.push(`/pedido/${numero}`);
  };

  if (pronto && !itens.length && !enviando) {
    return (
      <div className="pagina abaixo">
        <Migalhas trilha={[{ href: "/sacola", nome: "Sacola" }, { nome: "Finalizar compra" }]} />
        <h1 className="mt-14 text-5xl font-light">Sua sacola está vazia</h1>
        <Link href="/colecao" className="botao mt-10">Ver todas as peças</Link>
      </div>
    );
  }

  return (
    <div className="pagina abaixo">
      <Migalhas trilha={[{ href: "/sacola", nome: "Sacola" }, { nome: "Finalizar compra" }]} />
      <h1 className="mt-10 text-[clamp(2.6rem,6vw,5rem)] font-light">Finalizar compra</h1>
      <p className="mt-4 max-w-xl border-l border-laiton pl-4 text-sm text-pierre">{LOJA.aviso} Use dados fictícios; para o cartão, o número de teste 4242 4242 4242 4242 funciona.</p>

      <form onSubmit={enviar} noValidate className="mt-14 grid gap-14 lg:grid-cols-12">
        <div className="space-y-14 lg:col-span-7">
          <Etapa n={1} titulo="Contato">
            <div className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
              <Campo id="nome" rotulo="Nome completo" autoComplete="name" value={d.nome} onChange={(e) => mudar("nome", e.target.value)} erro={erros.nome} className="sm:col-span-2" />
              <Campo id="email" rotulo="E-mail" type="email" autoComplete="email" value={d.email} onChange={(e) => mudar("email", e.target.value)} erro={erros.email} />
              <Campo id="tel" rotulo="Telefone" type="tel" inputMode="tel" autoComplete="tel" value={d.tel} onChange={(e) => mudar("tel", mascara.tel(e.target.value))} erro={erros.tel} />
              <Campo id="cpf" rotulo="CPF" inputMode="numeric" value={d.cpf} onChange={(e) => mudar("cpf", mascara.cpf(e.target.value))} erro={erros.cpf} />
            </div>
          </Etapa>

          <Etapa n={2} titulo="Entrega">
            <div className="space-y-3" role="radiogroup" aria-label="Forma de entrega">
              {ENTREGAS.map((e) => (
                <label key={e.id} className={`flex cursor-pointer items-start gap-4 border p-5 transition-colors duration-500 ${entrega === e.id ? "border-noir" : "border-noir/15 hover:border-noir/40"}`}>
                  <input type="radio" name="entrega" checked={entrega === e.id} onChange={() => setEntrega(e.id)} className="mt-1.5 accent-noir" />
                  <span className="flex-1"><span className="block">{e.nome}</span><span className="block text-sm text-pierre">{e.prazo}</span></span>
                  <span className="text-sm">{e.valor ? reais(e.valor) : "Cortesia"}</span>
                </label>
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              {retirada ? (
                <motion.div key="b" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.6, ease: CURVA }} className="overflow-hidden">
                  <label htmlFor="boutique" className="rotulo mt-8 block text-pierre">Boutique</label>
                  <select id="boutique" value={boutique} onChange={(e) => setBoutique(e.target.value)} className="campo mt-2 !pt-0">
                    {BOUTIQUES.map((b) => <option key={b.cidade} value={b.cidade}>{b.cidade} · {b.endereco}</option>)}
                  </select>
                </motion.div>
              ) : (
                <motion.div key="e" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.6, ease: CURVA }} className="overflow-hidden">
                  <div className="mt-8 grid grid-cols-6 gap-x-6 gap-y-7">
                    <div className="col-span-6 sm:col-span-2">
                      <Campo id="cep" rotulo="CEP" inputMode="numeric" autoComplete="postal-code" value={d.cep} onChange={(e) => { const v = mascara.cep(e.target.value); mudar("cep", v); void buscarCep(v); }} erro={erros.cep} />
                      <p className="mt-1.5 min-h-4 text-xs text-pierre" aria-live="polite">{cepInfo}</p>
                    </div>
                    <Campo id="rua" rotulo="Rua" autoComplete="address-line1" value={d.rua} onChange={(e) => mudar("rua", e.target.value)} erro={erros.rua} className="col-span-6 sm:col-span-4" />
                    <Campo id="numero" rotulo="Número" value={d.numero} onChange={(e) => mudar("numero", e.target.value)} erro={erros.numero} className="col-span-2" />
                    <Campo id="compl" rotulo="Complemento (opcional)" autoComplete="address-line2" value={d.compl} onChange={(e) => mudar("compl", e.target.value)} className="col-span-4" />
                    <Campo id="bairro" rotulo="Bairro" value={d.bairro} onChange={(e) => mudar("bairro", e.target.value)} erro={erros.bairro} className="col-span-6 sm:col-span-2" />
                    <Campo id="cidade" rotulo="Cidade" autoComplete="address-level2" value={d.cidade} onChange={(e) => mudar("cidade", e.target.value)} erro={erros.cidade} className="col-span-4 sm:col-span-3" />
                    <div className="col-span-2 sm:col-span-1">
                      <label htmlFor="uf" className="sr-only">Estado</label>
                      <select id="uf" value={d.uf} onChange={(e) => mudar("uf", e.target.value)} aria-invalid={!!erros.uf} className="campo !pt-3"><option value="">UF</option>{UFS.map((u) => <option key={u}>{u}</option>)}</select>
                      {erros.uf && <p className="mt-1.5 text-xs text-erro">{erros.uf}</p>}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Etapa>

          <Etapa n={3} titulo="Presente">
            <label className="flex cursor-pointer items-center gap-4">
              <input type="checkbox" checked={presente} onChange={(e) => setPresente(e.target.checked)} className="peer sr-only" />
              <span className="relative h-6 w-11 rounded-full bg-noir/20 transition-colors duration-500 peer-checked:bg-noir peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-4 [&>span]:transition-transform peer-checked:[&>span]:translate-x-5"><span className="absolute left-0.5 top-0.5 size-5 rounded-full bg-ivoire duration-500 ease-[var(--ease-verite)]" /></span>
              <span>É um presente: ocultar valores e incluir mensagem escrita à mão</span>
            </label>
            <AnimatePresence initial={false}>
              {presente && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.6, ease: CURVA }} className="overflow-hidden">
                  <label htmlFor="mensagem" className="rotulo mt-8 block text-pierre">Mensagem do cartão</label>
                  <textarea id="mensagem" maxLength={200} rows={3} value={d.mensagem} onChange={(e) => mudar("mensagem", e.target.value)} className="mt-3 w-full resize-none border border-noir/20 bg-transparent p-4 font-serifa text-lg italic outline-none focus:border-noir" placeholder="Escreva aqui. Nossa caligrafista transcreve à mão." />
                  <p className="text-right text-xs text-pierre">{d.mensagem.length}/200</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Etapa>

          <Etapa n={4} titulo="Pagamento">
            <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Forma de pagamento">
              {([["cartao", "Cartão de crédito"], ["pix", "Pix"]] as const).map(([id, nome]) => (
                <label key={id} className={`cursor-pointer border p-5 text-center transition-colors duration-500 ${pagamento === id ? "border-noir bg-noir text-ivoire" : "border-noir/15 hover:border-noir/40"}`}>
                  <input type="radio" name="pagamento" className="sr-only" checked={pagamento === id} onChange={() => setPagamento(id)} />
                  <span className="rotulo">{nome}</span>
                </label>
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              {pagamento === "cartao" ? (
                <motion.div key="c" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease: CURVA }} className="mt-8 grid grid-cols-6 gap-x-6 gap-y-7">
                  <Campo id="cartao" rotulo="Número do cartão" inputMode="numeric" autoComplete="off" value={d.cartao} onChange={(e) => mudar("cartao", mascara.cartao(e.target.value))} erro={erros.cartao} className="col-span-6" />
                  <Campo id="titular" rotulo="Nome impresso no cartão" autoComplete="off" value={d.titular} onChange={(e) => mudar("titular", e.target.value.toUpperCase())} erro={erros.titular} className="col-span-6" />
                  <Campo id="validade" rotulo="Validade (MM/AA)" inputMode="numeric" autoComplete="off" value={d.validade} onChange={(e) => mudar("validade", mascara.validade(e.target.value))} erro={erros.validade} className="col-span-3" />
                  <Campo id="cvv" rotulo="CVV" inputMode="numeric" autoComplete="off" value={d.cvv} onChange={(e) => mudar("cvv", digitos(e.target.value).slice(0, 4))} erro={erros.cvv} className="col-span-3" />
                  <div className="col-span-6">
                    <label htmlFor="parcelas" className="rotulo text-pierre">Parcelas</label>
                    <select id="parcelas" value={parcelas} onChange={(e) => setParcelas(Number(e.target.value))} className="campo mt-2 !pt-0">
                      {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}× de {reais(Math.ceil(total / n))} sem juros</option>)}
                    </select>
                  </div>
                  <p className="col-span-6 text-xs text-pierre">Demonstração: os dados do cartão não saem deste navegador e não são guardados.</p>
                </motion.div>
              ) : (
                <motion.p key="p" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease: CURVA }} className="mt-8 text-pierre">
                  Depois de confirmar, mostramos o código Pix (demonstrativo). Em uma loja real, ele expiraria em 30 minutos.
                </motion.p>
              )}
            </AnimatePresence>
          </Etapa>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9" aria-label="Resumo do pedido">
          <div className="bg-sable/60 p-7 lg:sticky lg:top-28">
            <p className="rotulo">Seu pedido</p>
            <ul className="mt-6 space-y-5">
              {pronto && itens.map((i) => {
                const p = produtoPorId(i.produtoId)!;
                const o = opcaoDe(p, i.opcao);
                return (
                  <li key={`${i.produtoId}${i.opcao}`} className="flex gap-4">
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-sable"><Image src={imagensDe(p, i.opcao)[0]} alt="" fill sizes="4rem" className="object-cover" /></div>
                    <div className="flex-1 text-sm">
                      <p className="font-serifa text-lg leading-tight">{p.nome}</p>
                      <p className="text-pierre">{o ? `${o.nome} · ` : ""}Qtd. {i.quantidade}</p>
                    </div>
                    <p className="text-sm tabular-nums">{reais(precoDe(p, i.opcao) * i.quantidade)}</p>
                  </li>
                );
              })}
            </ul>
            <dl className="mt-8 space-y-3 border-t border-noir/15 pt-6 text-sm">
              <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{reais(subtotal)}</dd></div>
              <div className="flex justify-between"><dt>Entrega</dt><dd>{frete ? reais(frete) : "Cortesia"}</dd></div>
              <div className="flex justify-between"><dt>Embalagem VÉRITÉ</dt><dd>Incluída</dd></div>
              <div className="flex justify-between border-t border-noir/15 pt-4 text-base"><dt>Total</dt><dd className="tabular-nums">{reais(total)}</dd></div>
            </dl>
            <button type="submit" className="botao mt-8 w-full" disabled={enviando || !pronto}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={String(enviando)} className="flex items-center gap-3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  {enviando ? <><span className="size-3.5 animate-spin rounded-full border border-ivoire/30 border-t-ivoire" /> Confirmando</> : "Confirmar pedido"}
                </motion.span>
              </AnimatePresence>
            </button>
            <p className="mt-4 text-center text-xs text-pierre">Ao confirmar, você aceita os <Link href="/politicas/termos" className="traco-fixo">termos</Link> e a <Link href="/politicas/trocas" className="traco-fixo">política de trocas</Link>.</p>
          </div>
        </aside>
      </form>
    </div>
  );
}
