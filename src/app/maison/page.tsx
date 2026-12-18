import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CabecaPagina } from "@/components/cabeca-pagina";
import { Cortina, Item, Paralaxe, Revelar, Sequencia, Titulo } from "@/components/movimento";
import { BOUTIQUES } from "@/dados/loja";

export const metadata: Metadata = { title: "A Maison", description: "A história, o ateliê e as boutiques VÉRITÉ." };

const MARCOS = [
  ["1987", "Hélène e Paul Varin abrem um pequeno ateliê de couro em Pantin, nos arredores de Paris, com duas bancadas e uma máquina de costura de 1931."],
  ["1994", "Nasce a Solène, a primeira bolsa da casa. Trinta anos depois, o molde original ainda é usado."],
  ["2003", "A Maison passa a montar relógios no Vale de Joux, com uma oficina de quatro relojoeiros."],
  ["2015", "Abre a boutique de São Paulo, a primeira fora da França, seguida pelo Rio de Janeiro."],
  ["Hoje", "Sessenta artesãos, três ateliês e a mesma regra: uma peça, um artesão, do início ao fim."],
];

export default function Maison() {
  return (
    <>
      <CabecaPagina trilha={[{ nome: "A Maison" }]} sobre="Desde 1987" titulo={["A Maison"]} texto="VÉRITÉ quer dizer verdade. Para nós, é a ideia de que um objeto bem feito não precisa de explicação." />
      <div className="pagina">
        <Cortina aoCarregar atraso={0.3} className="aspect-[4/5] sm:aspect-[16/8]">
          <Image src="/editorial/atelier.jpg" alt="Artesão costurando uma bolsa no ateliê" fill preload sizes="100vw" className="object-cover" />
        </Cortina>
      </div>

      <section className="pagina grid gap-14 py-32 lg:grid-cols-12" aria-label="Manifesto">
        <Titulo linhas={["Nada a acrescentar.", "Nada a tirar."]} className="text-[clamp(2.4rem,4.6vw,4.2rem)] font-light lg:col-span-6" />
        <Revelar atraso={0.2} className="space-y-6 text-pierre lg:col-span-5 lg:col-start-8">
          <p>Não fazemos coleções por estação. Fazemos poucos modelos e voltamos a eles todos os anos, ajustando um milímetro aqui, trocando um fio ali, até que não haja mais nada a corrigir.</p>
          <p>Cada peça é feita por um único artesão, do corte ao acabamento, e leva a marca discreta das iniciais dele no interior. Se um dia ela precisar de reparo, volta para as mesmas mãos sempre que possível.</p>
          <p>Escolhemos couros de curtumes que conhecemos pelo nome, metais maciços em vez de banhados e movimentos que se deixam ver. Isso custa mais, e dura muito mais.</p>
        </Revelar>
      </section>

      <section className="bg-noir py-32 text-ivoire" aria-label="Linha do tempo">
        <div className="pagina">
          <Titulo linhas={["Linha do tempo"]} className="text-[clamp(2.2rem,4vw,3.4rem)] font-light" />
          <Sequencia className="mt-16 grid gap-y-12 border-t border-ivoire/15 pt-12 md:grid-cols-5 md:gap-x-8">
            {MARCOS.map(([ano, texto]) => (
              <Item key={ano}><p className="font-serifa text-4xl font-light text-laiton-claro">{ano}</p><p className="mt-4 text-sm text-ivoire/70">{texto}</p></Item>
            ))}
          </Sequencia>
        </div>
      </section>

      <section id="boutiques" className="pagina grid items-center gap-14 pt-32 lg:grid-cols-12" aria-label="Boutiques">
        <Paralaxe className="aspect-[4/5] lg:col-span-6" forca={10}>
          <Image src="/editorial/boutique.jpg" alt="Interior de uma boutique VÉRITÉ" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </Paralaxe>
        <div className="lg:col-span-5 lg:col-start-8">
          <Titulo linhas={["As boutiques"]} className="text-[clamp(2.2rem,4vw,3.4rem)] font-light" />
          <Sequencia className="mt-10 divide-y divide-noir/10 border-y border-noir/10">
            {BOUTIQUES.map((b) => (
              <Item key={b.cidade} className="py-6"><p className="font-serifa text-2xl">{b.cidade}</p><p className="mt-1 text-sm text-pierre">{b.endereco}</p><p className="text-sm text-pierre">{b.horario}</p></Item>
            ))}
          </Sequencia>
          <Revelar><Link href="/atendimento#agendar" className="botao mt-10">Agendar uma visita</Link></Revelar>
        </div>
      </section>
    </>
  );
}
