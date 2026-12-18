import { PRODUTOS, produtoPorId, type Opcao, type Produto } from "@/dados/produtos";
import type { CategoriaId } from "@/dados/categorias";

export { PRODUTOS, produtoPorId };

const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
export const reais = (v: number) => moeda.format(v).replace(/\s/g, " ");

export const opcaoDe = (p: Produto, id?: string | null): Opcao | undefined =>
  p.variacao ? p.variacao.opcoes.find((o) => o.id === id) ?? p.variacao.opcoes[0] : undefined;

export const precoDe = (p: Produto, opcaoId?: string | null) => p.preco + (opcaoDe(p, opcaoId)?.acrescimo ?? 0);

export const imagensDe = (p: Produto, opcaoId?: string | null) => opcaoDe(p, opcaoId)?.imagens ?? p.imagens;

/** Ordem padrão: destaques primeiro, Édition Atelier no fim do "todas as peças". */
const ordemPadrao = (a: Produto, b: Produto) => a.destaque - b.destaque || a.nome.localeCompare(b.nome);

export type Ordem = "destaque" | "novidades" | "menor" | "maior";
export const ORDENS: { id: Ordem; nome: string }[] = [
  { id: "destaque", nome: "Seleção da Maison" },
  { id: "novidades", nome: "Novidades" },
  { id: "menor", nome: "Preço: menor para maior" },
  { id: "maior", nome: "Preço: maior para menor" },
];

export const FAIXAS = [
  { id: "ate-5", nome: "Até R$ 5.000", min: 0, max: 5000 },
  { id: "5-20", nome: "R$ 5.000 a R$ 20.000", min: 5000, max: 20000 },
  { id: "20-50", nome: "R$ 20.000 a R$ 50.000", min: 20000, max: 50000 },
  { id: "50", nome: "Acima de R$ 50.000", min: 50000, max: Infinity },
] as const;

export interface Filtros {
  categoria?: CategoriaId;
  material: string[];
  tom: string[];
  faixa: string[];
  ordem: Ordem;
}

export function filtrar(lista: Produto[], f: Filtros) {
  const r = lista.filter((p) =>
    (!f.material.length || f.material.includes(p.material)) &&
    (!f.tom.length || f.tom.includes(p.tom)) &&
    (!f.faixa.length || f.faixa.some((id) => { const x = FAIXAS.find((y) => y.id === id); return x ? p.preco >= x.min && p.preco < x.max : false; })),
  );
  const ord = {
    destaque: ordemPadrao,
    novidades: (a: Produto, b: Produto) => Number(!!b.novidade) - Number(!!a.novidade) || ordemPadrao(a, b),
    menor: (a: Produto, b: Produto) => a.preco - b.preco,
    maior: (a: Produto, b: Produto) => b.preco - a.preco,
  }[f.ordem];
  return [...r].sort(ord);
}

export const produtosDa = (c?: CategoriaId) => (c ? PRODUTOS.filter((p) => p.categoria === c) : PRODUTOS);

/** Valores possíveis de um filtro dentro de uma lista, em ordem alfabética. */
export const valores = (lista: Produto[], campo: "material" | "tom") => [...new Set(lista.map((p) => p[campo]))].sort((a, b) => a.localeCompare(b, "pt-BR"));

const sem = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Busca por nome, linha, material, tom e categoria; todas as palavras precisam aparecer. */
export function buscar(termo: string) {
  const palavras = sem(termo).split(/\s+/).filter(Boolean);
  if (!palavras.length) return [];
  const nomesCat: Record<string, string> = { bolsas: "bolsa bolsas acessorios lenco", relogios: "relogio relogios", oculos: "oculos sol", carteiras: "carteira carteiras cartoes", couro: "couro cinto pasta viagem", exclusivas: "exclusiva exclusivas edicao atelier limitada" };
  return PRODUTOS.map((p) => {
    const nome = sem(p.nome);
    const texto = sem([p.nome, p.linha, p.material, p.tom, nomesCat[p.categoria], p.variacao?.opcoes.map((o) => o.nome).join(" ")].join(" "));
    // casa pelo início das palavras: "ouro" não deve achar "couro"
    const termos = texto.split(/[^a-z0-9]+/);
    if (!palavras.every((w) => termos.some((t) => t.startsWith(w)))) return null;
    const pontos = palavras.reduce((s, w) => s + (nome.startsWith(w) ? 3 : nome.includes(w) ? 2 : 1), 0);
    return { p, pontos };
  }).filter((x): x is { p: Produto; pontos: number } => !!x).sort((a, b) => b.pontos - a.pontos || ordemPadrao(a.p, b.p)).map((x) => x.p);
}

export const relacionados = (p: Produto, n = 4) =>
  [...PRODUTOS.filter((x) => x.id !== p.id && x.categoria === p.categoria), ...PRODUTOS.filter((x) => x.categoria !== p.categoria).sort(ordemPadrao)].slice(0, n);
