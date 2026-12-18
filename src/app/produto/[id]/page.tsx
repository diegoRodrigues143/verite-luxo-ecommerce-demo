import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Migalhas } from "@/components/cabeca-pagina";
import { CartaoProduto } from "@/components/cartao-produto";
import { DetalheProduto } from "@/components/detalhe-produto";
import { Item, Sequencia, Titulo } from "@/components/movimento";
import { categoriaPorId } from "@/dados/categorias";
import { PRODUTOS, produtoPorId, relacionados } from "@/lib/catalogo";

interface Props { params: Promise<{ id: string }> }

export const generateStaticParams = () => PRODUTOS.map((p) => ({ id: p.id }));
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = produtoPorId((await params).id);
  return p ? { title: `${p.nome}, ${p.linha.toLowerCase()}`, description: p.descricao, openGraph: { images: [p.imagens[0]] } } : {};
}

export default async function PaginaProduto({ params }: Props) {
  const p = produtoPorId((await params).id);
  if (!p) notFound();
  const c = categoriaPorId(p.categoria)!;
  const dados = {
    "@context": "https://schema.org", "@type": "Product", name: p.nome, description: p.descricao, brand: { "@type": "Brand", name: "VÉRITÉ" }, material: p.materiais,
    offers: { "@type": "Offer", priceCurrency: "BRL", price: p.preco.toFixed(2), availability: "https://schema.org/InStock" },
  };
  return (
    <div className="abaixo">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, "\\u003c") }} />
      <div className="pagina mb-8"><Migalhas trilha={[{ href: `/colecao/${c.id}`, nome: c.nome }, { nome: p.nome }]} /></div>
      <DetalheProduto key={p.id} p={p} />
      <section className="pagina pt-40" aria-label="Você também pode gostar">
        <Titulo linhas={["Você também pode gostar"]} className="mb-12 text-[clamp(2rem,3.6vw,3rem)]" />
        <Sequencia className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          {relacionados(p).map((x) => <Item key={x.id}><CartaoProduto p={x} /></Item>)}
        </Sequencia>
      </section>
    </div>
  );
}
