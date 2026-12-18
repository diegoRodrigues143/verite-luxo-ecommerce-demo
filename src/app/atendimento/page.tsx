import type { Metadata } from "next";
import Link from "next/link";
import { CabecaPagina } from "@/components/cabeca-pagina";
import { FormAgendar, FormContato } from "@/components/formularios";
import { IconeMais } from "@/components/icones";
import { Item, Revelar, Sequencia, Titulo } from "@/components/movimento";
import { BOUTIQUES, LOJA, PERGUNTAS, POLITICAS } from "@/dados/loja";

export const metadata: Metadata = { title: "Atendimento", description: "Fale com um consultor VÉRITÉ, agende uma visita ou tire suas dúvidas." };

export default function Atendimento() {
  const canais = [
    { nome: "Telefone", valor: LOJA.telefone, href: `tel:${LOJA.telefone.replace(/\D/g, "")}` },
    { nome: "WhatsApp", valor: LOJA.whatsapp, href: `https://wa.me/${LOJA.whatsapp.replace(/\D/g, "")}` },
    { nome: "E-mail", valor: LOJA.email, href: `mailto:${LOJA.email}` },
  ];
  return (
    <>
      <CabecaPagina trilha={[{ nome: "Atendimento" }]} sobre="Client Service" titulo={["Como podemos", "ajudar?"]} texto={`Consultores disponíveis ${LOJA.horario.toLowerCase()}. ${LOJA.aviso}`} />

      <section className="pagina" aria-label="Canais">
        <Sequencia className="grid border-y border-noir/10 sm:grid-cols-3 sm:divide-x sm:divide-noir/10">
          {canais.map((c) => (
            <Item key={c.nome}>
              <a href={c.href} className="group block py-10 sm:px-8 sm:first:pl-0" {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                <p className="rotulo text-pierre">{c.nome}</p>
                <p className="mt-3 font-serifa text-2xl transition-colors duration-500 group-hover:text-cacao">{c.valor}</p>
              </a>
            </Item>
          ))}
        </Sequencia>
      </section>

      <section className="pagina grid gap-16 pt-32 lg:grid-cols-2 lg:gap-24" aria-label="Formulários">
        <div>
          <Titulo linhas={["Escreva para nós"]} className="text-[clamp(2rem,3.6vw,3rem)] font-light" />
          <Revelar className="mt-10"><FormContato /></Revelar>
        </div>
        <div id="agendar" className="scroll-mt-32">
          <Titulo linhas={["Agende uma visita"]} className="text-[clamp(2rem,3.6vw,3rem)] font-light" />
          <Revelar className="mt-3"><p className="mb-8 text-sm text-pierre">Um consultor separa as peças do seu interesse e recebe você em uma sala reservada.</p><FormAgendar /></Revelar>
        </div>
      </section>

      <section id="perguntas" className="pagina grid gap-14 pt-32 lg:grid-cols-12" aria-label="Perguntas frequentes">
        <div className="lg:col-span-4">
          <Titulo linhas={["Perguntas", "frequentes"]} className="text-[clamp(2rem,3.6vw,3rem)] font-light" />
          <Revelar><ul className="mt-10 space-y-3 text-sm">{POLITICAS.map((p) => <li key={p.slug}><Link href={`/politicas/${p.slug}`} className="traco-fixo">{p.titulo}</Link></li>)}</ul></Revelar>
        </div>
        <Revelar className="border-t border-noir/10 lg:col-span-7 lg:col-start-6">
          {PERGUNTAS.map((q) => (
            <details key={q.p} className="group border-b border-noir/10">
              <summary className="flex list-none items-center justify-between gap-6 py-6 font-serifa text-xl [&::-webkit-details-marker]:hidden">
                {q.p}<IconeMais width={16} className="shrink-0 transition-transform duration-500 group-open:rotate-45" />
              </summary>
              <p className="pb-6 text-pierre">{q.r}</p>
            </details>
          ))}
        </Revelar>
      </section>

      <section className="pagina pt-32" aria-label="Boutiques">
        <Sequencia className="grid gap-10 border-t border-noir/10 pt-12 sm:grid-cols-3">
          {BOUTIQUES.map((b) => <Item key={b.cidade}><p className="font-serifa text-2xl">{b.cidade}</p><p className="mt-2 text-sm text-pierre">{b.endereco}<br />{b.horario}</p></Item>)}
        </Sequencia>
      </section>
    </>
  );
}
