import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CabecaPagina } from "@/components/cabeca-pagina";
import { Revelar } from "@/components/movimento";
import { POLITICAS } from "@/dados/loja";

interface Props { params: Promise<{ slug: string }> }
export const generateStaticParams = () => POLITICAS.map((p) => ({ slug: p.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = POLITICAS.find((x) => x.slug === slug);
  return p ? { title: p.titulo } : {};
}

export default async function Politica({ params }: Props) {
  const { slug } = await params;
  const p = POLITICAS.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <CabecaPagina trilha={[{ href: "/atendimento", nome: "Atendimento" }, { nome: p.titulo }]} sobre="Políticas" titulo={[p.titulo]} />
      <div className="pagina grid gap-14 lg:grid-cols-12">
        <nav aria-label="Políticas" className="lg:col-span-3">
          <ul className="space-y-3 text-sm lg:sticky lg:top-28">
            {POLITICAS.map((x) => <li key={x.slug}><Link href={`/politicas/${x.slug}`} aria-current={x.slug === slug ? "page" : undefined} className={`traco ${x.slug === slug ? "text-noir" : "text-pierre"}`}>{x.titulo}</Link></li>)}
          </ul>
        </nav>
        <div className="max-w-2xl space-y-12 lg:col-span-7 lg:col-start-5">
          {p.secoes.map((s, i) => (
            <Revelar key={s.titulo} atraso={i * 0.08}>
              <h2 className="text-3xl">{s.titulo}</h2>
              <p className="mt-4 text-pierre">{s.texto}</p>
            </Revelar>
          ))}
        </div>
      </div>
    </>
  );
}
