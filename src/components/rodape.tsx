"use client";
import Link from "next/link";
import { useState } from "react";
import { CATEGORIAS } from "@/dados/categorias";
import { LOJA, POLITICAS } from "@/dados/loja";
import { IconeCheck, IconeSeta } from "./icones";
import { Logo, Monograma } from "./marca";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [estado, setEstado] = useState<"" | "erro" | "ok">("");
  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    setEstado(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) ? "ok" : "erro");
  };
  if (estado === "ok") return <p className="flex items-center gap-3 text-sm" role="status"><IconeCheck /> Obrigado. Você receberá as cartas da Maison (demonstração: nenhum e-mail será enviado).</p>;
  return (
    <form onSubmit={enviar} noValidate>
      <label htmlFor="news" className="sr-only">Seu e-mail</label>
      <div className="flex items-center border-b border-ivoire/40 focus-within:border-ivoire">
        <input id="news" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setEstado(""); }} placeholder="Seu e-mail" aria-invalid={estado === "erro"} aria-describedby="news-erro" className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-ivoire/50" />
        <button type="submit" className="p-2" aria-label="Inscrever"><IconeSeta /></button>
      </div>
      <p id="news-erro" className="mt-2 min-h-5 text-xs text-[#e3a49f]" role="alert">{estado === "erro" ? "Digite um e-mail válido." : ""}</p>
    </form>
  );
}

export function Rodape() {
  return (
    <footer className="mt-40 bg-noir text-ivoire">
      <div className="pagina grid gap-14 py-20 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Monograma className="size-12 text-laiton-claro" />
          <p className="mt-8 font-serifa text-3xl leading-snug">Cartas da Maison</p>
          <p className="mt-3 text-sm text-ivoire/70">Lançamentos, histórias do ateliê e convites para as boutiques. Poucas vezes por estação.</p>
          <div className="mt-6"><Newsletter /></div>
        </div>
        <nav aria-label="Coleções">
          <p className="rotulo text-laiton-claro">Coleções</p>
          <ul className="mt-6 space-y-3 text-sm">
            {CATEGORIAS.map((c) => <li key={c.id}><Link href={`/colecao/${c.id}`} className="traco">{c.nome}</Link></li>)}
            <li><Link href="/colecao" className="traco">Todas as peças</Link></li>
          </ul>
        </nav>
        <nav aria-label="Atendimento">
          <p className="rotulo text-laiton-claro">Atendimento</p>
          <ul className="mt-6 space-y-3 text-sm">
            <li><Link href="/atendimento" className="traco">Fale conosco</Link></li>
            <li><Link href="/atendimento#agendar" className="traco">Agendar na boutique</Link></li>
            <li><Link href="/atendimento#perguntas" className="traco">Perguntas frequentes</Link></li>
            {POLITICAS.slice(0, 3).map((p) => <li key={p.slug}><Link href={`/politicas/${p.slug}`} className="traco">{p.titulo}</Link></li>)}
          </ul>
        </nav>
        <div>
          <p className="rotulo text-laiton-claro">A Maison</p>
          <ul className="mt-6 space-y-3 text-sm">
            <li><Link href="/maison" className="traco">Nossa história</Link></li>
            <li><Link href="/maison#boutiques" className="traco">Boutiques</Link></li>
            <li><Link href="/favoritos" className="traco">Favoritos</Link></li>
          </ul>
          <address className="mt-8 space-y-1 text-sm not-italic text-ivoire/70">
            <p>{LOJA.telefone}</p>
            <p>{LOJA.email}</p>
            <p>{LOJA.horario}</p>
          </address>
        </div>
      </div>
      <div className="pagina overflow-hidden">
        <p aria-hidden className="select-none text-center text-[19vw] leading-[0.8] text-ivoire/[0.06]"><Logo /></p>
      </div>
      <div className="border-t border-ivoire/10">
        <div className="pagina flex flex-col gap-4 py-6 text-xs text-ivoire/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} VÉRITÉ. {LOJA.aviso}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {POLITICAS.slice(3).map((p) => <li key={p.slug}><Link href={`/politicas/${p.slug}`} className="traco">{p.titulo}</Link></li>)}
            <li>Brasil · BRL</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
