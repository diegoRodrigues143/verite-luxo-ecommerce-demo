export type CategoriaId = "bolsas" | "relogios" | "oculos" | "carteiras" | "couro" | "exclusivas";

export interface Categoria {
  id: CategoriaId;
  nome: string;
  chamada: string;
  texto: string;
  imagem: string;
}

export const CATEGORIAS: Categoria[] = [
  { id: "bolsas", nome: "Bolsas e acessórios", chamada: "Forma e silêncio", texto: "Couro de bezerro, nappa e seda, cortados à mão e montados por um único artesão do início ao fim.", imagem: "/editorial/cat-bolsas.jpg" },
  { id: "relogios", nome: "Relógios", chamada: "O tempo, sem pressa", texto: "Mostradores limpos, caixas finas e movimentos que se deixam ver. Cada peça é regulada em cinco posições.", imagem: "/editorial/cat-relogios.jpg" },
  { id: "oculos", nome: "Óculos", chamada: "Luz filtrada", texto: "Acetato polido à mão por três dias, metal leve e lentes com proteção total UV400.", imagem: "/editorial/cat-oculos.jpg" },
  { id: "carteiras", nome: "Carteiras", chamada: "O essencial, guardado", texto: "Pequenos objetos de couro com bordas pintadas em sete camadas e costura de sela.", imagem: "/editorial/cat-carteiras.jpg" },
  { id: "couro", nome: "Artigos de couro", chamada: "Para atravessar décadas", texto: "Cintos, pastas e bolsas de viagem pensados para ganhar pátina e voltar ao ateliê quando precisarem.", imagem: "/editorial/cat-couro.jpg" },
  { id: "exclusivas", nome: "Coleções exclusivas", chamada: "Édition Atelier", texto: "Séries numeradas, feitas uma única vez. Quando a última peça encontra seu dono, o molde é guardado.", imagem: "/editorial/cat-exclusivas.jpg" },
];

export const categoriaPorId = (id: string) => CATEGORIAS.find((c) => c.id === id);
