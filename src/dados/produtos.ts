import type { CategoriaId } from "./categorias";

export interface Opcao {
  id: string;
  nome: string;
  /** cor do círculo de amostra, quando a variação é de cor */
  amostra?: string;
  /** fotos próprias desta opção (substituem as do produto) */
  imagens?: string[];
  /** valor somado ao preço base, em reais */
  acrescimo?: number;
}

export interface Variacao {
  tipo: "Cor" | "Pulseira" | "Lentes" | "Tamanho";
  opcoes: Opcao[];
}

export interface Produto {
  id: string;
  nome: string;
  /** linha curta sob o nome, ex.: "Tote em couro de bezerro granulado" */
  linha: string;
  categoria: CategoriaId;
  preco: number;
  descricao: string;
  detalhes: string[];
  materiais: string;
  dimensoes: string;
  feitoEm: string;
  cuidados: string;
  imagens: string[];
  /** filtros */
  material: string;
  tom: string;
  variacao?: Variacao;
  novidade?: boolean;
  /** séries numeradas */
  edicao?: string;
  /** ordem em "Destaques" (menor primeiro) */
  destaque: number;
}

const img = (n: string) => [`/produtos/${n}-1.jpg`, `/produtos/${n}-2.jpg`];
const CUIDADO_COURO = "Guarde na capa de algodão, longe da luz direta e da umidade. Evite contato com perfumes e cremes. O ateliê VÉRITÉ faz a manutenção gratuita da peça durante toda a vida dela.";
const CUIDADO_RELOGIO = "Revisão recomendada a cada cinco anos em uma boutique VÉRITÉ. Resistente a respingos; não use no banho ou no mar. Evite campos magnéticos fortes.";
const CUIDADO_OCULOS = "Limpe apenas com o tecido de microfibra que acompanha a peça. Guarde sempre no estojo rígido. Ajuste de hastes gratuito em qualquer boutique.";

export const PRODUTOS: Produto[] = [
  // ——— Bolsas e acessórios
  {
    id: "solene", nome: "Solène", linha: "Tote em couro de bezerro granulado", categoria: "bolsas", preco: 18900,
    descricao: "Uma tote de linhas retas que se sustenta sozinha, sem estrutura aparente. As alças roladas são moldadas à mão em torno de um núcleo de algodão e o fecho em latão escovado desaparece contra o couro.",
    detalhes: ["Duas alças roladas com 18 cm de queda", "Fecho magnético sob barra de latão escovado", "Bolso interno com zíper e dois bolsos abertos", "Pés de proteção em latão", "Acompanha capa de algodão e alça removível"],
    materiais: "Couro de bezerro granulado curtido ao vegetal, forro em camurça de cabra, metais em latão maciço escovado.",
    dimensoes: "34 × 26 × 15 cm", feitoEm: "Feita à mão na Itália, em Scandicci", cuidados: CUIDADO_COURO,
    imagens: img("solene-noir"), material: "Couro de bezerro", tom: "Preto", destaque: 1,
    variacao: { tipo: "Cor", opcoes: [
      { id: "noir", nome: "Noir", amostra: "#151311" },
      { id: "cognac", nome: "Cognac", amostra: "#8a4f2a", imagens: ["/produtos/solene-cognac-1.jpg", "/produtos/solene-cognac-2.jpg"] },
    ] },
  },
  {
    id: "aube", nome: "Aube", linha: "Bolsa de mão em couro liso", categoria: "bolsas", preco: 14600, novidade: true,
    descricao: "Pequena, de aba arredondada, pensada para levar só o necessário. A barra de latão gira um quarto de volta e trava sem ruído, um gesto que se aprende no primeiro dia.",
    detalhes: ["Alça de mão com 9 cm de queda", "Fecho giratório em latão escovado", "Compartimento único com bolso chato para cartões", "Alça transversal removível incluída"],
    materiais: "Couro de bezerro liso Box, forro em cordeiro, metais em latão maciço.",
    dimensoes: "22 × 15 × 8 cm", feitoEm: "Feita à mão na França, em Pantin", cuidados: CUIDADO_COURO,
    imagens: img("aube-ivoire"), material: "Couro de bezerro", tom: "Marfim", destaque: 3,
  },
  {
    id: "lune", nome: "Lune", linha: "Bolsa meia-lua em nappa", categoria: "bolsas", preco: 16200,
    descricao: "Uma meia-lua macia que se acomoda ao corpo. O nappa é tão fino que a bolsa dobra sobre si mesma quando vazia, e as bordas são pintadas à mão em sete camadas.",
    detalhes: ["Alça de ombro ajustável em três posições", "Fecho por zíper oculto", "Bolso interno chato", "Bordas pintadas à mão"],
    materiais: "Couro nappa de cordeiro, forro em algodão encerado, zíper em latão.",
    dimensoes: "30 × 18 × 9 cm", feitoEm: "Feita à mão na Itália, em Florença", cuidados: CUIDADO_COURO,
    imagens: img("lune-taupe"), material: "Nappa", tom: "Taupe", destaque: 5,
    variacao: { tipo: "Cor", opcoes: [
      { id: "taupe", nome: "Taupe", amostra: "#a8988a" },
      { id: "cacao", nome: "Cacao", amostra: "#3a2a21", imagens: ["/produtos/lune-cacao-1.jpg", "/produtos/lune-cacao-2.jpg"] },
    ] },
  },
  {
    id: "brume", nome: "Brume", linha: "Lenço em seda e cashmere", categoria: "bolsas", preco: 4800,
    descricao: "Tecido em Como num tear lento, com 70% cashmere e 30% seda. Leve o bastante para o verão, quente o bastante para a noite. As bordas são enroladas e costuradas à mão.",
    detalhes: ["140 × 140 cm", "Bordas enroladas à mão", "Acompanha caixa de presente"],
    materiais: "70% cashmere, 30% seda.", dimensoes: "140 × 140 cm", feitoEm: "Tecido e acabado na Itália, em Como",
    cuidados: "Lavagem a seco. Guarde dobrado, nunca pendurado.",
    imagens: img("brume"), material: "Seda e cashmere", tom: "Marfim", destaque: 14,
  },
  // ——— Relógios
  {
    id: "meridien", nome: "Méridien 38", linha: "Relógio de corda manual, aço e marfim", categoria: "relogios", preco: 42000,
    descricao: "O relógio que define a casa: caixa de 38 mm com 7,9 mm de espessura, mostrador marfim granulado e ponteiros dauphine polidos. Nada além do que o tempo precisa.",
    detalhes: ["Movimento mecânico de corda manual, reserva de 72 horas", "Caixa em aço polido, 38 mm, 7,9 mm de espessura", "Vidro de safira com antirreflexo", "Fundo transparente", "Resistência à água: 30 m"],
    materiais: "Aço 316L polido, mostrador em latão granulado, pulseira em couro de jacaré ou aço.",
    dimensoes: "Caixa 38 mm · pulseira 20 mm", feitoEm: "Montado e regulado na Suíça, no Vale de Joux", cuidados: CUIDADO_RELOGIO,
    imagens: img("meridien"), material: "Aço", tom: "Marfim", destaque: 2,
    variacao: { tipo: "Pulseira", opcoes: [
      { id: "couro", nome: "Couro de jacaré cacao" },
      { id: "aco", nome: "Malha de aço", acrescimo: 6500 },
    ] },
  },
  {
    id: "nocturne", nome: "Nocturne 40", linha: "Automático em ouro rosé", categoria: "relogios", preco: 68500,
    descricao: "Mostrador negro com acabamento raiado que muda com a luz: sob a lâmpada, é quase marrom; à sombra, é noite. Caixa em ouro rosé 18 k e rotor visível pelo fundo de safira.",
    detalhes: ["Movimento automático, reserva de 60 horas", "Caixa em ouro rosé 18 k, 40 mm", "Mostrador raiado com índices aplicados", "Fundo de safira", "Resistência à água: 50 m"],
    materiais: "Ouro rosé 18 k, safira, pulseira em couro de bezerro com fivela em ouro.",
    dimensoes: "Caixa 40 mm · pulseira 21 mm", feitoEm: "Montado e regulado na Suíça, em Genebra", cuidados: CUIDADO_RELOGIO,
    imagens: img("nocturne"), material: "Ouro", tom: "Preto", destaque: 6, novidade: true,
  },
  {
    id: "clemence", nome: "Clémence 32", linha: "Relógio em ouro e madrepérola", categoria: "relogios", preco: 36900,
    descricao: "Um relógio fino como uma joia, com mostrador em madrepérola natural: cada disco é cortado de uma concha diferente, então não existem dois iguais.",
    detalhes: ["Movimento de quartzo de alta precisão", "Caixa em ouro amarelo 18 k, 32 mm", "Mostrador em madrepérola natural", "Coroa com cabochão de pedra da lua"],
    materiais: "Ouro amarelo 18 k, madrepérola, pulseira em couro de bezerro sable.",
    dimensoes: "Caixa 32 mm · pulseira 16 mm", feitoEm: "Montado na Suíça, em Genebra", cuidados: CUIDADO_RELOGIO,
    imagens: img("clemence"), material: "Ouro", tom: "Marfim", destaque: 8,
  },
  // ——— Óculos
  {
    id: "riviera", nome: "Riviera", linha: "Óculos quadrados em acetato tartaruga", categoria: "oculos", preco: 3900,
    descricao: "Armação quadrada de cantos suaves, em acetato italiano polido à mão por três dias. As dobradiças de cinco cilindros fecham com o som certo.",
    detalhes: ["Acetato Mazzucchelli", "Dobradiças de cinco cilindros", "Proteção UV400", "Estojo rígido em couro e flanela"],
    materiais: "Acetato de celulose, rebites em latão banhado a ouro, lentes de nylon.",
    dimensoes: "Lente 52 mm · ponte 20 mm · haste 145 mm", feitoEm: "Feitos à mão na Itália, em Cadore", cuidados: CUIDADO_OCULOS,
    imagens: img("riviera"), material: "Acetato", tom: "Tartaruga", destaque: 7,
    variacao: { tipo: "Lentes", opcoes: [
      { id: "marrom", nome: "Marrom degradê" },
      { id: "polarizada", nome: "Marrom polarizada", acrescimo: 600 },
    ] },
  },
  {
    id: "lumiere", nome: "Lumière", linha: "Óculos redondos em metal dourado", categoria: "oculos", preco: 4400,
    descricao: "Fio de metal de 1,2 mm moldado em círculos perfeitos e banhado a ouro. Pesa 19 gramas: depois de cinco minutos, você esquece que está usando.",
    detalhes: ["Armação em metal banhado a ouro 22 k", "Plaquetas ajustáveis em titânio", "Proteção UV400", "19 g"],
    materiais: "Liga de metal banhada a ouro, titânio, lentes minerais.",
    dimensoes: "Lente 49 mm · ponte 21 mm · haste 145 mm", feitoEm: "Feitos à mão no Japão, em Sabae", cuidados: CUIDADO_OCULOS,
    imagens: img("lumiere"), material: "Metal dourado", tom: "Dourado", destaque: 11, novidade: true,
  },
  {
    id: "celeste", nome: "Céleste", linha: "Óculos gatinho em acetato preto", categoria: "oculos", preco: 3700,
    descricao: "O traço gatinho reduzido ao mínimo: um leve levantar no canto externo, como um delineado. Acetato preto profundo, polido até parecer laca.",
    detalhes: ["Acetato italiano preto", "Dobradiças de cinco cilindros", "Proteção UV400", "Estojo rígido em couro"],
    materiais: "Acetato de celulose, lentes de nylon cinza.",
    dimensoes: "Lente 54 mm · ponte 18 mm · haste 140 mm", feitoEm: "Feitos à mão na Itália, em Cadore", cuidados: CUIDADO_OCULOS,
    imagens: img("celeste"), material: "Acetato", tom: "Preto", destaque: 12,
  },
  {
    id: "horizon", nome: "Horizon", linha: "Aviador em titânio escovado", categoria: "oculos", preco: 4900,
    descricao: "Um aviador de ponte dupla em titânio escovado, com lentes verde-garrafa que preservam as cores reais. Leve, flexível e praticamente indestrutível.",
    detalhes: ["Titânio beta escovado", "Lentes minerais verdes", "Proteção UV400", "Hastes com ponteiras em acetato"],
    materiais: "Titânio, acetato, lentes minerais.",
    dimensoes: "Lente 58 mm · ponte 14 mm · haste 145 mm", feitoEm: "Feitos à mão no Japão, em Sabae", cuidados: CUIDADO_OCULOS,
    imagens: img("horizon"), material: "Titânio", tom: "Prata", destaque: 15,
  },
  // ——— Carteiras
  {
    id: "portefeuille", nome: "Portefeuille", linha: "Carteira longa com zíper", categoria: "carteiras", preco: 5600,
    descricao: "Doze compartimentos para cartões, dois para notas e um bolso com zíper para moedas, organizados de modo que tudo se veja ao abrir. O puxador em latão foi desenhado para a ponta dos dedos.",
    detalhes: ["12 compartimentos para cartões", "2 divisórias para notas", "Porta-moedas com zíper", "Zíper em latão com puxador moldado"],
    materiais: "Couro de bezerro granulado, forro em couro liso, zíper em latão.",
    dimensoes: "19 × 10 × 2,5 cm", feitoEm: "Feita à mão na Itália, em Scandicci", cuidados: CUIDADO_COURO,
    imagens: img("portefeuille"), material: "Couro de bezerro", tom: "Preto", destaque: 13,
  },
  {
    id: "fine", nome: "Fine", linha: "Porta-cartões em couro liso", categoria: "carteiras", preco: 2300,
    descricao: "Três compartimentos e um bolso central, em 4 mm de espessura total. Cabe no bolso interno de um paletó sem marcar o tecido.",
    detalhes: ["3 compartimentos e bolso central", "4 mm de espessura", "Bordas pintadas em sete camadas"],
    materiais: "Couro de bezerro liso Box.",
    dimensoes: "10,5 × 7,5 cm", feitoEm: "Feito à mão na França, em Pantin", cuidados: CUIDADO_COURO,
    imagens: img("fine-noir"), material: "Couro de bezerro", tom: "Preto", destaque: 9,
    variacao: { tipo: "Cor", opcoes: [
      { id: "noir", nome: "Noir", amostra: "#151311" },
      { id: "cognac", nome: "Cognac", amostra: "#8a4f2a", imagens: ["/produtos/fine-cognac-1.jpg", "/produtos/fine-cognac-2.jpg"] },
    ] },
  },
  {
    id: "compacte", nome: "Compacte", linha: "Carteira tripla pequena", categoria: "carteiras", preco: 3800,
    descricao: "Do tamanho da palma da mão, com espaço para notas dobradas, quatro cartões e moedas. O botão de pressão é estampado em latão maciço e fecha com um clique abafado.",
    detalhes: ["4 compartimentos para cartões", "Porta-moedas com aba", "Espaço para notas dobradas", "Botão de pressão em latão"],
    materiais: "Couro de bezerro granulado taupe, metais em latão.",
    dimensoes: "11 × 9 × 3 cm", feitoEm: "Feita à mão na Itália, em Scandicci", cuidados: CUIDADO_COURO,
    imagens: img("compacte"), material: "Couro de bezerro", tom: "Taupe", destaque: 16,
  },
  {
    id: "bifold", nome: "Homme", linha: "Carteira dobrável em couro liso", categoria: "carteiras", preco: 3400,
    descricao: "A carteira dobrável clássica, refeita com metade da espessura: o couro é desbastado à mão nas dobras para que ela feche plana mesmo cheia.",
    detalhes: ["8 compartimentos para cartões", "2 divisórias para notas", "Couro desbastado nas dobras"],
    materiais: "Couro de bezerro liso cacao.",
    dimensoes: "11,5 × 9 cm fechada", feitoEm: "Feita à mão na França, em Pantin", cuidados: CUIDADO_COURO,
    imagens: img("bifold"), material: "Couro de bezerro", tom: "Marrom", destaque: 17,
  },
  // ——— Artigos de couro
  {
    id: "arceau", nome: "Arceau", linha: "Cinto em couro e latão", categoria: "couro", preco: 3200,
    descricao: "Cinto de 30 mm em couro curtido ao vegetal, com fivela retangular em latão maciço escovado. A fivela é parafusada, não costurada: troca-se o couro, a fivela fica.",
    detalhes: ["Largura de 30 mm", "Fivela em latão maciço, removível", "Cinco furos de ajuste"],
    materiais: "Couro de bezerro curtido ao vegetal, latão maciço.",
    dimensoes: "Largura 3 cm", feitoEm: "Feito à mão na Itália, em Florença", cuidados: CUIDADO_COURO,
    imagens: img("arceau"), material: "Couro de bezerro", tom: "Marrom", destaque: 10,
    variacao: { tipo: "Tamanho", opcoes: ["85", "90", "95", "100", "105"].map((t) => ({ id: t, nome: `${t} cm` })) },
  },
  {
    id: "diplomate", nome: "Diplomate", linha: "Pasta executiva em couro", categoria: "couro", preco: 22400,
    descricao: "Uma pasta de uma única peça de couro dobrada, sem costuras laterais aparentes. Cabe um notebook de 14 polegadas e os documentos de um dia inteiro.",
    detalhes: ["Compartimento acolchoado para notebook de até 14\"", "Fechadura com chave em latão", "Dois bolsos internos para documentos", "Pés de proteção em latão"],
    materiais: "Couro de bezerro liso, forro em camurça, latão maciço.",
    dimensoes: "39 × 29 × 8 cm", feitoEm: "Feita à mão na França, em Pantin", cuidados: CUIDADO_COURO,
    imagens: img("diplomate"), material: "Couro de bezerro", tom: "Preto", destaque: 18,
  },
  {
    id: "voyageur", nome: "Voyageur 48", linha: "Bolsa de viagem em couro", categoria: "couro", preco: 26800,
    descricao: "A bolsa para um fim de semana inteiro, dentro do limite de bagagem de mão. O couro conhaque ganha uma pátina mais escura e brilhante a cada viagem.",
    detalhes: ["Capacidade de 38 litros", "Dentro do limite de bagagem de mão", "Alça de ombro removível e acolchoada", "Argolas e zíper em latão"],
    materiais: "Couro de bezerro curtido ao vegetal, forro em lona de algodão, latão.",
    dimensoes: "48 × 28 × 24 cm", feitoEm: "Feita à mão na Itália, em Scandicci", cuidados: CUIDADO_COURO,
    imagens: img("voyageur"), material: "Couro de bezerro", tom: "Conhaque", destaque: 4,
  },
  {
    id: "ecrin", nome: "Écrin", linha: "Porta-joias em couro marfim", categoria: "couro", preco: 6200, novidade: true,
    descricao: "Uma caixa pequena para as peças de todo dia. Por fora, couro marfim e cantos em latão; por dentro, camurça bege com divisórias para anéis, brincos e um relógio.",
    detalhes: ["Divisórias para anéis e brincos", "Almofada para relógio", "Espelho interno na tampa", "Cantos em latão"],
    materiais: "Couro de bezerro liso, camurça, latão.",
    dimensoes: "20 × 13 × 7 cm", feitoEm: "Feito à mão na França, em Pantin", cuidados: CUIDADO_COURO,
    imagens: img("ecrin"), material: "Couro de bezerro", tom: "Marfim", destaque: 19,
  },
  // ——— Coleções exclusivas
  {
    id: "squelette", nome: "Atelier Squelette 41", linha: "Relógio esqueleto em platina", categoria: "exclusivas", preco: 128000,
    edicao: "Édition Atelier · 88 peças numeradas",
    descricao: "Um movimento vazado à mão até restar só a estrutura. Cada ponte é chanfrada e polida com madeira de genciana, um trabalho de onze semanas por relógio. Série de 88 peças, numeradas no fundo da caixa.",
    detalhes: ["Movimento de corda manual esqueletizado à mão", "Caixa em platina 950, 41 mm", "Pontes chanfradas e polidas à mão", "Número da série gravado no fundo", "Certificado de autenticidade assinado"],
    materiais: "Platina 950, safira, pulseira em couro de jacaré negro com fivela em platina.",
    dimensoes: "Caixa 41 mm · pulseira 21 mm", feitoEm: "Esqueletizado e montado à mão na Suíça, no Vale de Joux", cuidados: CUIDADO_RELOGIO,
    imagens: img("squelette"), material: "Platina", tom: "Prata", destaque: 1,
  },
  {
    id: "solene-nuit", nome: "Solène Édition Nuit", linha: "Tote em couro laqueado e latão martelado", categoria: "exclusivas", preco: 34000,
    edicao: "Édition Atelier · 50 peças numeradas",
    descricao: "A Solène em sua versão noturna: couro laqueado em doze camadas até um brilho profundo, e alças em latão martelado à mão, golpe por golpe. Cada uma leva a assinatura do artesão que a fez.",
    detalhes: ["Couro laqueado em 12 camadas", "Alças em latão martelado à mão", "Plaqueta interna numerada e assinada", "Acompanha capa de seda"],
    materiais: "Couro de bezerro laqueado, latão maciço martelado, forro em camurça.",
    dimensoes: "34 × 26 × 15 cm", feitoEm: "Feita à mão na Itália, em Scandicci", cuidados: CUIDADO_COURO,
    imagens: img("solene-nuit"), material: "Couro laqueado", tom: "Preto", destaque: 2,
  },
  {
    id: "malle", nome: "Malle Héritage", linha: "Baú porta-joias em couro e madeira", categoria: "exclusivas", preco: 48000,
    edicao: "Édition Atelier · 25 peças numeradas",
    descricao: "Um baú de viagem em miniatura, com estrutura em álamo, revestimento em couro cacao e cantoneiras em latão fundido. Por dentro, bandejas removíveis forradas em camurça guardam joias e relógios.",
    detalhes: ["Estrutura em madeira de álamo", "Duas bandejas removíveis", "Fechadura com chave em latão", "Número da série gravado na fechadura"],
    materiais: "Couro de bezerro, madeira de álamo, latão fundido, camurça.",
    dimensoes: "36 × 22 × 20 cm", feitoEm: "Feito à mão na França, em Asnières", cuidados: CUIDADO_COURO,
    imagens: img("malle"), material: "Couro de bezerro", tom: "Marrom", destaque: 3,
  },
  {
    id: "carnet", nome: "Carnet d'Atelier", linha: "Capa de caderno em couro com caneta", categoria: "exclusivas", preco: 9800,
    edicao: "Édition Atelier · 120 peças numeradas",
    descricao: "Capa de caderno costurada à mão com ponto de sela e uma caneta-tinteiro com pena de ouro 14 k. O caderno interno, em papel de algodão, pode ser trocado em qualquer boutique.",
    detalhes: ["Costura de sela à mão", "Caneta-tinteiro com pena de ouro 14 k", "Caderno em papel de algodão, 120 folhas", "Refil disponível nas boutiques"],
    materiais: "Couro de bezerro curtido ao vegetal, latão, ouro 14 k.",
    dimensoes: "22 × 15 cm", feitoEm: "Feito à mão na França, em Pantin", cuidados: CUIDADO_COURO,
    imagens: img("cuir-carnet"), material: "Couro de bezerro", tom: "Marrom", destaque: 4,
  },
];

export const produtoPorId = (id: string) => PRODUTOS.find((p) => p.id === id);
