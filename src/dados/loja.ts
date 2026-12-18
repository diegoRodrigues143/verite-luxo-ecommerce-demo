/** Dados institucionais. Tudo fictício: a VÉRITÉ é uma marca de demonstração. */
export const LOJA = {
  nome: "VÉRITÉ",
  slogan: "Maison de objetos de couro e relojoaria desde 1987",
  descricao: "Bolsas, relógios, óculos e artigos de couro feitos à mão, em séries pequenas, para durar uma vida inteira.",
  telefone: "+55 11 4000-1987",
  whatsapp: "+55 11 94000-1987",
  email: "atendimento@verite.demo",
  horario: "Segunda a sábado, das 10h às 20h",
  aviso: "Loja de demonstração: a marca, os produtos e os contatos são fictícios e nenhum pagamento é processado.",
};

export const BOUTIQUES = [
  { cidade: "São Paulo", endereco: "Rua Oscar Freire, 1987 · Jardins", horario: "Seg a sáb, 10h–20h" },
  { cidade: "Rio de Janeiro", endereco: "Rua Garcia d'Ávila, 87 · Ipanema", horario: "Seg a sáb, 10h–20h" },
  { cidade: "Paris", endereco: "Rue du Faubourg, 19 · 8e arrondissement", horario: "Lun–sam, 10h–19h" },
];

export const SERVICOS = [
  { titulo: "Entrega cortesia", texto: "Em todo o Brasil, com seguro total e entrega em mãos." },
  { titulo: "Embalagem VÉRITÉ", texto: "Toda peça segue em caixa rígida, com mensagem escrita à mão se desejar." },
  { titulo: "Atendimento pessoal", texto: "Um consultor dedicado por telefone, vídeo ou na boutique." },
  { titulo: "Manutenção vitalícia", texto: "O ateliê cuida das peças de couro durante toda a vida delas." },
];

export interface Politica { slug: string; titulo: string; secoes: { titulo: string; texto: string }[] }

export const POLITICAS: Politica[] = [
  { slug: "entrega", titulo: "Entrega", secoes: [
    { titulo: "Prazos", texto: "Capitais do Sudeste: 1 a 2 dias úteis. Demais capitais: 2 a 4 dias úteis. Interior: 3 a 6 dias úteis. A entrega expressa em São Paulo e no Rio de Janeiro acontece no mesmo dia para pedidos feitos até 13h." },
    { titulo: "Como entregamos", texto: "Todas as peças seguem com seguro total e são entregues em mãos, mediante documento com foto. Você recebe o código de acompanhamento por e-mail assim que o pedido sai do nosso estoque." },
    { titulo: "Retirada na boutique", texto: "Escolha retirar em uma de nossas boutiques: a peça fica reservada por 15 dias e um consultor recebe você com hora marcada, se preferir." },
  ] },
  { slug: "trocas", titulo: "Trocas e devoluções", secoes: [
    { titulo: "Prazo", texto: "Você tem 30 dias a partir do recebimento para trocar ou devolver qualquer peça sem uso, com etiquetas e embalagem originais. Peças personalizadas e da Édition Atelier podem ser trocadas, mas não devolvidas." },
    { titulo: "Como solicitar", texto: "Fale com o atendimento por telefone, WhatsApp ou e-mail. Agendamos a coleta no seu endereço, sem custo, ou você pode levar a peça a qualquer boutique." },
    { titulo: "Reembolso", texto: "O reembolso é feito na mesma forma de pagamento em até 10 dias úteis após a peça chegar ao nosso ateliê e passar pela conferência." },
  ] },
  { slug: "garantia", titulo: "Garantia e cuidados", secoes: [
    { titulo: "Relógios", texto: "Cinco anos de garantia internacional contra defeitos de fabricação, com revisão completa recomendada a cada cinco anos." },
    { titulo: "Couro", texto: "Dois anos de garantia e manutenção vitalícia no ateliê: limpeza, hidratação, troca de forro, de alças e de metais." },
    { titulo: "Óculos", texto: "Dois anos de garantia. Ajustes, troca de plaquetas e parafusos são gratuitos em qualquer boutique." },
  ] },
  { slug: "privacidade", titulo: "Privacidade", secoes: [
    { titulo: "O que guardamos", texto: "Nesta demonstração, a sacola, os favoritos e os pedidos ficam apenas no seu navegador. Nenhum dado é enviado a um servidor." },
    { titulo: "Seus direitos", texto: "Em uma loja real, você poderia pedir acesso, correção ou exclusão dos seus dados a qualquer momento, conforme a LGPD, pelo e-mail do encarregado de dados." },
    { titulo: "Cookies", texto: "Esta demonstração não usa cookies de rastreamento nem ferramentas de publicidade." },
  ] },
  { slug: "termos", titulo: "Termos de uso", secoes: [
    { titulo: "Demonstração", texto: "Este site é um projeto de portfólio. A marca VÉRITÉ, os produtos, os preços, os endereços e os contatos são fictícios. As fotos foram geradas por computador." },
    { titulo: "Compras", texto: "Nenhum pedido feito aqui é cobrado ou entregue. O checkout existe apenas para demonstrar a experiência de compra." },
  ] },
];

export const PERGUNTAS = [
  { p: "As peças são originais e acompanham certificado?", r: "Sim. Cada peça sai do ateliê com cartão de autenticidade numerado; os relógios e a Édition Atelier têm certificado assinado." },
  { p: "Posso gravar iniciais em uma peça?", r: "Bolsas, carteiras, cintos e o Carnet d'Atelier aceitam gravação a quente de até três iniciais. Fale com um consultor após a compra." },
  { p: "Quais formas de pagamento são aceitas?", r: "Cartão de crédito em até 10 vezes sem juros e Pix. Nesta demonstração, nenhum pagamento é processado." },
  { p: "Como funciona a manutenção vitalícia?", r: "Leve a peça a uma boutique ou peça a coleta pelo atendimento. O ateliê avalia, faz o orçamento quando há troca de partes e devolve a peça em cerca de três semanas." },
  { p: "Posso reservar uma peça para ver pessoalmente?", r: "Sim. Agende um horário pelo formulário desta página e escolha a boutique: a peça estará separada à sua espera." },
];
