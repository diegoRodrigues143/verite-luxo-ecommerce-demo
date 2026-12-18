# VÉRITÉ: e-commerce de artigos de luxo (demonstração)

> **Projeto demonstrativo de portfólio.** A marca VÉRITÉ, os produtos, os preços, os endereços e os contatos são
> **fictícios**, e todas as fotos foram geradas por computador. Nenhum pagamento é processado: o checkout é
> apenas uma demonstração da experiência de compra.

Loja completa para uma maison fictícia de bolsas, relógios, óculos e artigos de couro, com estética *quiet luxury*:
muito espaço negativo, serifada editorial, fotografia de estúdio em fundo bege e movimento lento e contido.

**Demonstração online:** https://verite-luxo-ecommerce-demo.vercel.app

![Página inicial](docs/capturas/01-inicio.jpg)

| | |
|---|---|
| ![Coleções](docs/capturas/02-colecoes.jpg) | ![Édition Atelier](docs/capturas/05-edition.jpg) |
| ![Catálogo](docs/capturas/06-colecao.jpg) | ![Produto](docs/capturas/07-produto.jpg) |
| ![Sacola](docs/capturas/08-sacola.jpg) | ![Menu](docs/capturas/09-menu.jpg) |

Celular: [início](docs/capturas/20-celular-inicio.jpg) · [produto](docs/capturas/21-celular-produto.jpg) ·
[coleção](docs/capturas/22-celular-colecao.jpg) · Checkout: [desktop](docs/capturas/10-checkout.jpg)

## Páginas

| Rota | O que tem |
|---|---|
| `/` | Hero cinematográfico em tela cheia, manifesto, grade editorial das 6 coleções, trilho "Seleção da Maison", ateliê com paralaxe, Édition Atelier em fundo escuro, campanha, serviços e boutiques |
| `/categorias` | As 6 categorias em blocos alternados, com contagem de peças |
| `/colecao` e `/colecao/[categoria]` | Catálogo com filtros combináveis (material, tom, faixa de preço) e 4 ordenações; o estado fica na URL |
| `/produto/[id]` | Galeria (deslizante no celular, empilhada no desktop) com tela cheia e lupa; variações de cor, pulseira, lente ou tamanho, com preço que muda; acordeões; peças relacionadas |
| `/busca?q=` | Busca por nome, material, tom e categoria (sem acento, pelo início das palavras), também em sobreposição a partir do cabeçalho |
| `/favoritos` | Peças guardadas, com "adicionar à sacola" |
| `/sacola` | Sacola completa; também há a gaveta lateral |
| `/checkout` | Contato, CPF, entrega (cortesia, expressa ou retirada na boutique), endereço pelo CEP (ViaCEP), presente com mensagem, cartão em até 10× ou Pix |
| `/pedido/[numero]` | Confirmação do pedido |
| `/maison`, `/atendimento`, `/politicas/[slug]` | História e boutiques; canais, contato, agendamento e perguntas frequentes; entrega, trocas, garantia, privacidade e termos |

## Experiência

- Abertura com o monograma na primeira visita da sessão.
- Cabeçalho transparente sobre o hero; some ao descer e volta ao subir. A barra de filtros acompanha.
- Títulos que sobem linha a linha, imagens que se revelam de baixo para cima, paralaxe suave, foto de detalhe no
  hover dos cartões, contador da sacola animado, coração com mola, botões com preenchimento que sobe.
- Menu em gaveta com a foto da categoria acompanhando o cursor.
- Transição suave entre páginas (View Transitions).
- Tudo respeita "reduzir movimento" do sistema.

## Acessibilidade e usabilidade

Navegação completa por teclado, gavetas e janelas em `<dialog>` nativo (prendem o foco e fecham com Esc), link
"pular para o conteúdo", rótulos em todos os campos, mensagens de erro ligadas aos campos e foco no primeiro erro,
regiões `aria-live` para contagens e resultados, contraste AA no texto, `noindex` por ser demonstração.

## Dados e privacidade

Sacola, favoritos e pedidos ficam no `localStorage` do navegador. Os dados do cartão nunca são guardados: o pedido
registra só os 4 últimos dígitos. Para testar o checkout, use dados fictícios e o cartão de teste
`4242 4242 4242 4242` com qualquer validade futura.

## Tecnologias

Next.js 16 (App Router, páginas estáticas), React 19, TypeScript, Tailwind CSS 4, Motion (animações), Zustand
(estado persistido). Fotos geradas localmente com Z-Image Turbo e tratadas com Python + Pillow
(`scripts/tratar-fotos.py`); o `next/image` entrega WebP no tamanho de cada tela.

## Estrutura

```
src/
  app/            rotas (uma pasta por página)
  components/     interface (cabeçalho, menu, busca, sacola, catálogo, produto, movimento...)
  dados/          catálogo, categorias e textos institucionais: para virar loja real, troque aqui
  lib/            regras (filtros, busca, preços, validações)
  store/          sacola, favoritos e pedidos
public/
  produtos/       fotos de produto (2 por peça + variações de cor)
  editorial/      hero, ateliê, boutique, campanha e capas de categoria
docs/REFERENCIAS.md  análise de referências e decisões de design
```

## Testes

```bash
npm run build && npm start      # em outro terminal
PORTA=3000 npm run teste        # compra de ponta a ponta no Chrome instalado (14 verificações)
URL_BASE=https://verite-luxo-ecommerce-demo.vercel.app npm run teste   # o mesmo teste no site publicado
PORTA=3000 node testes/capturas.mjs   # refaz as capturas do README
```

O teste percorre todos os links internos e fotos, filtros pela URL e pela gaveta, ordenação, busca, favoritos,
variação obrigatória e com acréscimo de preço, validações do checkout, CEP, presente, cartão de teste,
confirmação, que o cartão não fica guardado, e o celular (sem rolagem lateral, menu). Falha se houver erro no console.

## Como rodar

```bash
npm install
npm run dev            # http://localhost:3000
npm run build && npm start
```

## Para virar uma loja real

1. Trocar os dados em `src/dados/` (ou ligá-los a um CMS/ERP).
2. Ligar o checkout a um gateway de pagamento no servidor (o cálculo do total deve ser refeito lá).
3. Guardar pedidos em banco de dados e enviar e-mails transacionais.
4. Remover o `noindex` em `src/app/layout.tsx`.
