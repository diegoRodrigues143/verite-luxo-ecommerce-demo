import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CabecaPagina } from "@/components/cabeca-pagina";
import { Cortina, Revelar } from "@/components/movimento";
import { CATEGORIAS } from "@/dados/categorias";
import { produtosDa } from "@/lib/catalogo";

export const metadata: Metadata = { title: "Categorias" };

export default function Categorias() {
  return (
    <>
      <CabecaPagina trilha={[{ nome: "Categorias" }]} sobre="Seis ofícios" titulo={["Categorias"]} texto="Cada categoria nasce de um ateliê diferente, com seus próprios mestres, ferramentas e tempos." />
      <div className="pagina space-y-28 sm:space-y-40">
        {CATEGORIAS.map((c, i) => (
          <Link key={c.id} href={`/colecao/${c.id}`} className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <Cortina className={`aspect-[4/5] lg:col-span-6 ${i % 2 ? "lg:order-2 lg:col-start-7" : ""}`}>
              <Image src={c.imagem} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.8s] ease-[var(--ease-verite)] group-hover:scale-[1.04]" />
            </Cortina>
            <Revelar className={`lg:col-span-4 ${i % 2 ? "lg:order-1 lg:col-start-2" : "lg:col-start-8"}`}>
              <p className="rotulo text-pierre">0{i + 1} · {produtosDa(c.id).length} peças</p>
              <h2 className="mt-5 text-[clamp(2.4rem,4.4vw,4rem)] font-light">{c.nome}</h2>
              <p className="mt-2 font-serifa text-xl italic text-cacao">{c.chamada}</p>
              <p className="mt-6 text-pierre">{c.texto}</p>
              <span className="rotulo traco-fixo mt-10 inline-block">Ver a coleção</span>
            </Revelar>
          </Link>
        ))}
      </div>
    </>
  );
}
