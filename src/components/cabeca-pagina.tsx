import Link from "next/link";
import { Revelar, Titulo } from "./movimento";

export function Migalhas({ trilha }: { trilha: { href?: string; nome: string }[] }) {
  return (
    <nav aria-label="Você está em" className="rotulo text-[0.62rem] text-pierre">
      <ol className="flex flex-wrap gap-x-2">
        <li><Link href="/" className="traco">Início</Link></li>
        {trilha.map((t) => (
          <li key={t.nome} className="flex gap-2"><span aria-hidden>/</span>{t.href ? <Link href={t.href} className="traco">{t.nome}</Link> : <span aria-current="page" className="text-noir">{t.nome}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

/** Abertura de página interna: migalhas, sobretítulo, título serifado grande e texto curto. */
export function CabecaPagina({ trilha, sobre, titulo, texto }: { trilha: { href?: string; nome: string }[]; sobre?: string; titulo: string[]; texto?: string }) {
  return (
    <header className="pagina abaixo pb-14 sm:pb-20">
      <Migalhas trilha={trilha} />
      <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          {sobre && <Revelar><p className="rotulo text-laiton">{sobre}</p></Revelar>}
          <Titulo como="h1" aoCarregar atraso={0.1} linhas={titulo} className="mt-5 text-[clamp(2.8rem,7vw,6.2rem)] font-light leading-[0.98]" />
        </div>
        {texto && <Revelar atraso={0.3} className="lg:col-span-4"><p className="max-w-md text-pierre">{texto}</p></Revelar>}
      </div>
    </header>
  );
}
