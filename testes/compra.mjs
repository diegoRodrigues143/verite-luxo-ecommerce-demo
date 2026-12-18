// Teste de ponta a ponta: npm run teste   (com a loja rodando; PORTA=3000 por padrão, ou URL_BASE=https://... para o site publicado)
// Usa o Chrome instalado. Percorre links, fotos, filtros, busca, favoritos, sacola, checkout e confirmação,
// no desktop e no celular, e falha se aparecer erro no console.
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const base = process.env.URL_BASE ?? `http://localhost:${process.env.PORTA ?? 3000}`;
const b = await chromium.launch({ channel: "chrome" });
const problemas = [];
const ok = (m) => console.log("ok  ", m);
// espera a grade assentar (cartões que saem ainda animam por um instante)
async function contar(pg, n, sel = "main article") {
  for (let i = 0; i < 40 && (await pg.locator(sel).count()) !== n; i++) await pg.waitForTimeout(100);
  assert.equal(await pg.locator(sel).count(), n);
}

async function pagina(largura = 1440) {
  const ctx = await b.newContext({ viewport: { width: largura, height: largura < 700 ? 812 : 900 }, locale: "pt-BR", reducedMotion: "reduce" });
  const p = await ctx.newPage();
  p.on("console", (m) => m.type() === "error" && problemas.push(`${p.url()} ${m.text().slice(0, 250)}`));
  p.on("pageerror", (e) => problemas.push(`${p.url()} ${e.message.slice(0, 250)}`));
  // ViaCEP respondido localmente: o teste não depende da internet
  await p.route("**/viacep.com.br/**", (r) => r.fulfill({ json: { logradouro: "Avenida Paulista", bairro: "Bela Vista", localidade: "São Paulo", uf: "SP" } }));
  return p;
}

const p = await pagina();

// 1. todos os links internos respondem
const vistos = new Set(), fila = ["/"];
while (fila.length) {
  const u = fila.pop();
  if (vistos.has(u)) continue;
  vistos.add(u);
  const r = await p.request.get(base + u);
  assert.equal(r.status(), 200, `${u} respondeu ${r.status()}`);
  for (const m of (await r.text()).matchAll(/<a [^>]*href="(\/[^"#]*)"/g)) fila.push(m[1].replaceAll("&amp;", "&"));
}
ok(`${vistos.size} links internos respondem`);
assert.equal((await p.request.get(base + "/produto/nao-existe")).status(), 404);
ok("produto inexistente devolve 404");

// 2. todas as fotos existem
const html = (await Promise.all([...vistos].map((u) => p.request.get(base + u).then((r) => r.text())))).join("");
const fotos = new Set([...html.matchAll(/\/(?:produtos|editorial)\/[\w-]+\.jpg/g)].map((m) => m[0]));
// inclui as fotos das variações, que só aparecem depois de um clique
const ler = (f) => readFileSync(fileURLToPath(new URL(f, import.meta.url)), "utf8");
const dados = ler("../src/dados/produtos.ts") + ler("../src/dados/categorias.ts");
for (const m of dados.matchAll(/img\("([\w-]+)"\)/g)) { fotos.add(`/produtos/${m[1]}-1.jpg`); fotos.add(`/produtos/${m[1]}-2.jpg`); }
for (const m of dados.matchAll(/"(\/(?:produtos|editorial)\/[\w-]+\.jpg)"/g)) fotos.add(m[1]);
for (const f of fotos) assert.equal((await p.request.get(base + f)).status(), 200, `foto ausente: ${f}`);
ok(`${fotos.size} fotos respondem`);

// 3. catálogo, filtros na URL e ordenação
await p.goto(base + "/colecao");
await p.locator("main article").first().waitFor();
const todas = await p.locator("main article").count();
assert.ok(todas >= 20, `só ${todas} peças`);
await p.goto(base + "/colecao?material=Ouro");
await contar(p, 2);
ok("filtro por material pela URL");
await p.goto(base + "/colecao/relogios?ordem=maior");
await p.locator("main article").first().waitFor();
const precos = await p.locator("main article a p.tabular-nums").allInnerTexts();
const nums = precos.map((t) => Number(t.replace(/\D/g, "")));
assert.deepEqual(nums, [...nums].sort((a, b) => b - a));
ok("ordenação por preço decrescente");
await p.getByRole("button", { name: /Filtrar e ordenar/ }).click();
await p.getByRole("dialog", { name: "Filtrar e ordenar" }).getByText("Aço", { exact: true }).click();
await p.waitForURL(/material=A%C3%A7o|material=Aço/);
await p.keyboard.press("Escape");
await contar(p, 1);
ok("filtro pela gaveta atualiza URL e grade");

// 4. busca
await p.goto(base + "/busca?q=relogio+ouro");
assert.deepEqual(await p.locator("main article h3").allInnerTexts(), ["Nocturne 40", "Clémence 32"]);
await p.goto(base + "/busca?q=xyzabc");
await p.getByText("Nenhuma peça encontrada.").waitFor();
ok("busca (sem confundir ouro com couro) e busca vazia");

// 5. favoritos
await p.goto(base + "/produto/lune");
await p.getByRole("button", { name: /Adicionar Lune aos favoritos/ }).first().click();
await p.goto(base + "/favoritos");
await p.locator("main article", { hasText: "Lune" }).waitFor();
ok("favorito guardado e listado");

// 6. variação obrigatória (tamanho) e variação que muda o preço
await p.goto(base + "/produto/arceau");
await p.getByRole("button", { name: "Adicionar à sacola" }).click();
await p.getByText("Selecione tamanho para continuar.").waitFor();
await p.getByText("95 cm", { exact: true }).click();
await p.getByRole("button", { name: "Adicionar à sacola" }).click();
await p.getByRole("dialog", { name: "Sacola" }).getByText("Tamanho: 95 cm").waitFor();
ok("tamanho obrigatório e adicionado à sacola");
await p.goto(base + "/produto/meridien");
await p.getByText("Malha de aço").click();
await p.getByText("R$ 48.500").first().waitFor();
await p.getByRole("button", { name: "Adicionar à sacola" }).click();
const gaveta = p.getByRole("dialog", { name: "Sacola" });
await gaveta.getByText("Pulseira: Malha de aço").waitFor();
await gaveta.getByRole("button", { name: "Aumentar" }).first().click();
await gaveta.getByText("R$ 97.000").waitFor();
ok("acréscimo da pulseira e quantidade recalculam o valor");

// 7. checkout: validação, máscara, CEP, presente, cartão de teste
await p.goto(base + "/checkout");
await p.getByRole("button", { name: "Confirmar pedido" }).click();
await p.getByText("Informe nome e sobrenome.").waitFor();
assert.equal(await p.evaluate(() => document.activeElement?.id), "nome");
ok("checkout vazio mostra erros e foca o primeiro");
await p.fill("#nome", "Ana Teste");
await p.fill("#email", "ana@exemplo.com");
await p.fill("#tel", "11999990000");
await p.fill("#cpf", "52998224725");
assert.equal(await p.inputValue("#cpf"), "529.982.247-25");
await p.fill("#cep", "01310100");
await p.waitForFunction(() => document.querySelector("#cidade")?.value === "São Paulo");
await p.fill("#numero", "1000");
await p.getByText(/É um presente/).click();
await p.fill("#mensagem", "Para os próximos trinta anos.");
await p.fill("#cartao", "4242424242424243");
await p.fill("#titular", "ANA TESTE");
await p.fill("#validade", "1230");
await p.fill("#cvv", "123");
await p.getByRole("button", { name: "Confirmar pedido" }).click();
await p.getByText("Número de cartão inválido.").waitFor();
await p.fill("#cartao", "4242424242424242");
await p.getByRole("button", { name: "Confirmar pedido" }).click();
await p.waitForURL(/\/pedido\/VR-/, { timeout: 15000 });
await p.getByText("Obrigado, Ana.").waitFor();
await p.getByText("“Para os próximos trinta anos.”").waitFor();
await p.getByText("Cartão final 4242", { exact: false }).waitFor();
ok("pedido confirmado com presente e cartão de teste");
const salvo = await p.evaluate(() => localStorage.getItem("verite"));
assert.ok(!salvo.includes("4242424242424242") && !salvo.includes("123\""), "dados do cartão foram guardados");
assert.ok(salvo.includes('"itens":[]'), "sacola não esvaziou");
ok("cartão não guardado e sacola esvaziada");

// 8. celular: sem rolagem lateral e menu abre
const m = await pagina(375);
for (const u of ["/", "/colecao", "/produto/solene", "/checkout", "/atendimento", "/maison"]) {
  await m.goto(base + u);
  const larg = await m.evaluate(() => document.documentElement.scrollWidth);
  assert.ok(larg <= 375, `${u} rola de lado no celular (${larg}px)`);
}
await m.getByRole("button", { name: "Abrir menu" }).click();
await m.getByRole("dialog", { name: "Menu" }).getByRole("link", { name: /Óculos/ }).click();
await m.waitForURL(/\/colecao\/oculos/);
ok("celular sem rolagem lateral; menu navega");

await b.close();
if (problemas.length) { console.error("\nErros no console:\n" + problemas.join("\n")); process.exit(1); }
console.log("\nTudo certo.");
