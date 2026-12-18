"use client";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "motion/react";
import { Monograma } from "@/components/marca";
import { CURVA, Revelar, Titulo } from "@/components/movimento";
import { produtoPorId } from "@/dados/produtos";
import { imagensDe, opcaoDe, reais } from "@/lib/catalogo";
import { useLoja, usePronto } from "@/store/loja";

export default function Confirmacao() {
  const { numero } = useParams<{ numero: string }>();
  const pronto = usePronto();
  const pedido = useLoja((s) => s.pedidos.find((p) => p.numero === numero));

  if (!pronto) return <div className="abaixo min-h-[60vh]" />;
  if (!pedido) {
    return (
      <div className="pagina abaixo">
        <h1 className="text-5xl font-light">Pedido não encontrado</h1>
        <p className="mt-4 text-pierre">Os pedidos desta demonstração ficam guardados apenas no navegador em que foram feitos.</p>
        <Link href="/" className="botao mt-10">Voltar ao início</Link>
      </div>
    );
  }
  const data = new Date(pedido.data).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
  return (
    <div className="pagina abaixo">
      <div className="mx-auto max-w-3xl text-center">
        <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: CURVA }}>
          <Monograma className="mx-auto size-16 text-laiton" />
        </motion.div>
        <p className="rotulo mt-10 text-pierre">Pedido {pedido.numero} · {data}</p>
        <Titulo como="h1" aoCarregar atraso={0.2} linhas={[`Obrigado, ${pedido.nome.split(" ")[0]}.`]} className="mt-6 text-[clamp(2.8rem,7vw,5.6rem)] font-light" />
        <Revelar atraso={0.4}>
          <p className="mx-auto mt-6 max-w-lg text-pierre">Seu pedido foi recebido e está sendo preparado no ateliê. Uma confirmação seria enviada para <strong className="text-noir">{pedido.email}</strong>. Demonstração: nenhum valor foi cobrado e nada será entregue.</p>
        </Revelar>
      </div>

      <Revelar atraso={0.5} className="mx-auto mt-20 grid max-w-5xl gap-12 border-t border-noir/10 pt-14 lg:grid-cols-2">
        <ul className="space-y-6">
          {pedido.itens.map((i) => {
            const p = produtoPorId(i.produtoId);
            if (!p) return null;
            const o = opcaoDe(p, i.opcao);
            return (
              <li key={`${i.produtoId}${i.opcao}`} className="flex gap-5">
                <div className="relative h-28 w-22 shrink-0 overflow-hidden bg-sable"><Image src={imagensDe(p, i.opcao)[0]} alt={p.nome} fill sizes="6rem" className="object-cover" /></div>
                <div className="flex-1">
                  <p className="font-serifa text-xl">{p.nome}</p>
                  <p className="text-sm text-pierre">{o ? `${o.nome} · ` : ""}Qtd. {i.quantidade}</p>
                </div>
                <p className="text-sm tabular-nums">{reais(i.preco * i.quantidade)}</p>
              </li>
            );
          })}
        </ul>
        <dl className="space-y-5 text-sm">
          <div><dt className="rotulo text-pierre">Entrega</dt><dd className="mt-1">{pedido.metodoEntrega}</dd><dd className="text-pierre">{pedido.endereco}</dd></div>
          <div><dt className="rotulo text-pierre">Pagamento</dt><dd className="mt-1">{pedido.pagamento}</dd></div>
          {pedido.presente && <div><dt className="rotulo text-pierre">Presente</dt><dd className="mt-1 font-serifa text-lg italic">{pedido.mensagem ? `“${pedido.mensagem}”` : "Embalagem de presente, sem mensagem"}</dd></div>}
          <div className="border-t border-noir/15 pt-5">
            <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{reais(pedido.subtotal)}</dd></div>
            <div className="mt-2 flex justify-between"><dt>Entrega</dt><dd>{pedido.entrega ? reais(pedido.entrega) : "Cortesia"}</dd></div>
            <div className="mt-3 flex justify-between text-base"><dt>Total</dt><dd className="tabular-nums">{reais(pedido.total)}</dd></div>
          </div>
          {pedido.pagamento === "Pix" && (
            <div className="bg-sable/60 p-5">
              <p className="rotulo">Código Pix (demonstrativo)</p>
              <p className="mt-2 break-all font-mono text-xs text-pierre">00020126DEMO-VERITE-{pedido.numero}-NAO-PAGAVEL</p>
            </div>
          )}
        </dl>
      </Revelar>
      <div className="mt-20 flex flex-wrap justify-center gap-4">
        <Link href="/colecao" className="botao">Continuar explorando</Link>
        <Link href="/atendimento" className="botao botao-claro">Falar com um consultor</Link>
      </div>
    </div>
  );
}
