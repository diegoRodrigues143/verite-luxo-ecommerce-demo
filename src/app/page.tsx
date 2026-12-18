import Image from "next/image";
import Link from "next/link";
import { CartaoProduto } from "@/components/cartao-produto";
import { Hero } from "@/components/hero";
import { Cortina, Item, Paralaxe, Revelar, Sequencia, Titulo } from "@/components/movimento";
import { Trilho } from "@/components/trilho";
import { CATEGORIAS } from "@/dados/categorias";
import { SERVICOS } from "@/dados/loja";
import { PRODUTOS } from "@/dados/produtos";
import { reais } from "@/lib/catalogo";

const selecao = PRODUTOS.filter((p) => p.categoria !== "exclusivas").sort((a, b) => a.destaque - b.destaque).slice(0, 8);
const exclusivas = PRODUTOS.filter((p) => p.categoria === "exclusivas").slice(0, 3);
// grade editorial assimétrica: tamanhos alternados
const FORMAS = [
  { col: "lg:col-span-7", asp: "aspect-[4/5] lg:aspect-[7/6]" },
  { col: "lg:col-span-5 lg:mt-40", asp: "aspect-[4/5]" },
  { col: "lg:col-span-4", asp: "aspect-[4/5]" },
  { col: "lg:col-span-4 lg:mt-24", asp: "aspect-[4/5]" },
  { col: "lg:col-span-4 lg:-mt-12", asp: "aspect-[4/5]" },
  { col: "sm:col-span-2 lg:col-span-12", asp: "aspect-[4/5] sm:aspect-[16/7]" },
];

export default function Inicio() {
  return (
    <>
      <Hero />

      <section className="pagina py-32 text-center sm:py-48" aria-label="Manifesto">
        <Revelar><p className="rotulo text-laiton">Maison fundada em 1987</p></Revelar>
        <Titulo linhas={["Fazemos poucas coisas,", "devagar, e para sempre."]} className="mx-auto mt-8 max-w-5xl text-[clamp(2.2rem,5.2vw,4.6rem)] font-light" />
        <Revelar atraso={0.2} className="mx-auto mt-10 max-w-xl text-pierre">
          <p>Cada peça VÉRITÉ é cortada, costurada e acabada por um único artesão. Não seguimos estações: refinamos os mesmos modelos até não haver nada a tirar.</p>
        </Revelar>
      </section>

      <section className="pagina" aria-label="As coleções">
        <div className="mb-14 flex items-end justify-between gap-6">
          <Titulo linhas={["As coleções"]} className="text-[clamp(2.2rem,4vw,3.4rem)]" />
          <Link href="/categorias" className="rotulo traco-fixo shrink-0">Ver categorias</Link>
        </div>
        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-12">
          {CATEGORIAS.map((c, i) => (
            <Link key={c.id} href={`/colecao/${c.id}`} className={`group block ${FORMAS[i].col}`}>
              <Cortina className={FORMAS[i].asp}>
                <Image src={c.imagem} alt="" fill sizes={i === 5 ? "100vw" : "(min-width:1024px) 50vw, 100vw"} className="object-cover transition-transform duration-[1.8s] ease-[var(--ease-verite)] group-hover:scale-[1.05]" />
              </Cortina>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <div>
                  <p className="rotulo text-pierre">{c.chamada}</p>
                  <h3 className="mt-2 font-serifa text-[clamp(1.6rem,2.4vw,2.2rem)]">{c.nome}</h3>
                </div>
                <span className="rotulo traco shrink-0">Descobrir</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="pt-40" aria-label="Seleção da Maison">
        <Trilho
          rotulo="Seleção da Maison"
          topo={
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:gap-10">
              <div>
                <Revelar><p className="rotulo text-laiton">Seleção da Maison</p></Revelar>
                <Titulo linhas={["Peças para uma vida inteira"]} className="mt-4 text-[clamp(2.2rem,4vw,3.4rem)]" />
              </div>
              <Link href="/colecao" className="rotulo traco-fixo mb-2 self-start sm:self-auto">Todas as peças</Link>
            </div>
          }
        >
          {selecao.map((p, i) => <li key={p.id}><CartaoProduto p={p} prioridade={i < 2} sizes="(min-width:1024px) 24vw, (min-width:640px) 42vw, 72vw" /></li>)}
        </Trilho>
      </section>

      <section className="pagina grid items-center gap-14 pt-40 lg:grid-cols-12" aria-label="O ateliê">
        <Paralaxe className="aspect-[4/5] lg:col-span-7 lg:aspect-[7/6]" forca={10}>
          <Image src="/editorial/atelier.jpg" alt="Mãos de um artesão costurando couro conhaque com duas agulhas" fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />
        </Paralaxe>
        <div className="lg:col-span-4 lg:col-start-9">
          <Revelar><p className="rotulo text-laiton">O ateliê</p></Revelar>
          <Titulo linhas={["Duas agulhas,", "um único fio"]} className="mt-5 text-[clamp(2.2rem,4vw,3.4rem)]" />
          <Revelar atraso={0.15}><p className="mt-8 text-pierre">O ponto de sela é feito à mão, com duas agulhas atravessando o mesmo furo em direções opostas. Se um ponto se romper, os outros seguram. É mais lento, e é por isso que dura.</p></Revelar>
          <Sequencia className="mt-12 grid grid-cols-3 gap-6 border-t border-noir/15 pt-8">
            {[["7", "camadas de tinta em cada borda"], ["11", "semanas para um relógio esqueleto"], ["1", "artesão do início ao fim"]].map(([n, t]) => (
              <Item key={t}><p className="font-serifa text-5xl font-light">{n}</p><p className="mt-2 text-xs leading-snug text-pierre">{t}</p></Item>
            ))}
          </Sequencia>
          <Revelar atraso={0.3}><Link href="/maison" className="rotulo traco-fixo mt-10 inline-block">Conheça a Maison</Link></Revelar>
        </div>
      </section>

      <section className="mt-40 bg-noir py-32 text-ivoire" aria-label="Édition Atelier">
        <div className="pagina">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <Revelar><p className="rotulo text-laiton-claro">Édition Atelier</p></Revelar>
              <Titulo linhas={["Feitas uma vez.", "Numeradas à mão."]} className="mt-5 text-[clamp(2.4rem,4.6vw,4rem)] font-light" />
              <Revelar atraso={0.15}><p className="mt-8 max-w-md text-ivoire/70">Séries de 25 a 120 peças. Quando a última encontra seu dono, o molde é guardado no arquivo da Maison e não volta à produção.</p></Revelar>
              <Revelar atraso={0.25}><Link href="/colecao/exclusivas" className="botao botao-vidro mt-10">Ver a Édition Atelier</Link></Revelar>
            </div>
            <Cortina className="aspect-[3/2] lg:col-span-7">
              <Image src="/editorial/colecao.jpg" alt="Tote laqueada e baú em couro sobre mesa de nogueira, sob luz quente" fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />
            </Cortina>
          </div>
          <Sequencia className="mt-24 grid gap-10 sm:grid-cols-3">
            {exclusivas.map((p) => (
              <Item key={p.id}>
                <Link href={`/produto/${p.id}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-cacao"><Image src={p.imagens[0]} alt="" fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-verite)] group-hover:scale-105" /></div>
                  <p className="rotulo mt-5 text-[0.6rem] text-laiton-claro">{p.edicao?.split("·")[1]?.trim()}</p>
                  <h3 className="mt-2 font-serifa text-2xl">{p.nome}</h3>
                  <p className="mt-1 text-sm text-ivoire/60">{reais(p.preco)}</p>
                </Link>
              </Item>
            ))}
          </Sequencia>
        </div>
      </section>

      <section className="pagina grid items-center gap-14 pt-40 lg:grid-cols-12" aria-label="Campanha">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <Revelar><blockquote className="font-serifa text-[clamp(1.9rem,3.4vw,3rem)] font-light italic leading-[1.15]">“Uma bolsa VÉRITÉ não pede atenção. Ela simplesmente está lá, todos os dias, por trinta anos.”</blockquote></Revelar>
          <Revelar atraso={0.15}><p className="rotulo mt-8 text-pierre">Hélène Varin · diretora criativa</p></Revelar>
          <Revelar atraso={0.25}><Link href="/produto/aube" className="rotulo traco-fixo mt-10 inline-block">Descobrir a Aube</Link></Revelar>
        </div>
        <Cortina className="order-1 aspect-[4/5] lg:order-2 lg:col-span-6 lg:col-start-7">
          <Image src="/editorial/campanha.jpg" alt="Mulher de casaco marfim caminhando por uma colunata de pedra com uma bolsa preta" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </Cortina>
      </section>

      <section className="pagina pt-40" aria-label="Serviços">
        <Sequencia className="grid gap-x-10 gap-y-12 border-y border-noir/10 py-16 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICOS.map((s, i) => (
            <Item key={s.titulo}>
              <p className="rotulo text-laiton">0{i + 1}</p>
              <h3 className="mt-4 font-serifa text-2xl">{s.titulo}</h3>
              <p className="mt-3 text-sm text-pierre">{s.texto}</p>
            </Item>
          ))}
        </Sequencia>
      </section>

      <section className="pagina pt-40" aria-label="Boutiques">
        <div className="relative overflow-hidden">
          <Paralaxe className="aspect-[4/5] sm:aspect-[16/8]" forca={9}>
            <Image src="/editorial/boutique.jpg" alt="Interior de uma boutique VÉRITÉ com paredes de travertino e mesas de nogueira" fill sizes="100vw" className="object-cover" />
          </Paralaxe>
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-noir/35 p-6 text-center text-ivoire">
            <p className="rotulo">São Paulo · Rio de Janeiro · Paris</p>
            <Titulo linhas={["Visite uma boutique"]} className="mt-5 text-[clamp(2.4rem,5vw,4.4rem)] font-light" />
            <Link href="/atendimento#agendar" className="botao botao-vidro mt-10">Agendar um horário</Link>
          </div>
        </div>
      </section>
    </>
  );
}
