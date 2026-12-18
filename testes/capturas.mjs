// Gera as capturas do README: node testes/capturas.mjs   (com a loja rodando; PORTA=3000 por padrão)
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const base = `http://localhost:${process.env.PORTA ?? 3000}`;
const pasta = new URL("../docs/capturas/", import.meta.url);
mkdirSync(pasta, { recursive: true });
const b = await chromium.launch({ channel: "chrome" });

async function nova(w, h) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, locale: "pt-BR" });
  await ctx.addInitScript(() => sessionStorage.setItem("verite-abertura", "1"));
  return ctx.newPage();
}
// rola até o fim devagar para disparar as revelações, e volta
async function revelar(p) {
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } });
  await p.waitForTimeout(1500);
}
const foto = (p, nome, opc = {}) => p.screenshot({ path: new URL(`${nome}.jpg`, pasta).pathname.replace(/^\/(\w:)/, "$1"), type: "jpeg", quality: 82, ...opc });

const d = await nova(1440, 900);
await d.goto(base + "/");
await d.waitForTimeout(3500);
await foto(d, "01-inicio");
await revelar(d);
for (const [y, n] of [[1050, "02-colecoes"], [3900, "03-selecao"], [5000, "04-atelier"], [6000, "05-edition"]]) {
  await d.evaluate((y) => scrollTo(0, y), y);
  await d.waitForTimeout(1600);
  await foto(d, n);
}
await d.goto(base + "/colecao/bolsas");
await d.waitForTimeout(2500);
await d.evaluate(() => scrollTo(0, 420));
await d.waitForTimeout(1600);
await foto(d, "06-colecao");
await d.goto(base + "/produto/solene?opcao=cognac");
await d.waitForTimeout(3000);
await foto(d, "07-produto");
await d.getByRole("button", { name: "Adicionar à sacola" }).click();
await d.waitForTimeout(2200);
await foto(d, "08-sacola");
await d.keyboard.press("Escape");
await d.getByRole("button", { name: "Abrir menu" }).click();
await d.waitForTimeout(1500);
await foto(d, "09-menu");
await d.keyboard.press("Escape");
await d.goto(base + "/checkout");
await d.waitForTimeout(2000);
await foto(d, "10-checkout");
await d.goto(base + "/colecao/exclusivas");
await d.waitForTimeout(2500);
await foto(d, "11-exclusivas");

const m = await nova(390, 844);
await m.goto(base + "/");
await m.waitForTimeout(3500);
await foto(m, "20-celular-inicio");
await m.goto(base + "/produto/meridien");
await m.waitForTimeout(2500);
await foto(m, "21-celular-produto");
await m.goto(base + "/colecao");
await m.waitForTimeout(2500);
await m.evaluate(() => scrollTo(0, 560));
await m.waitForTimeout(1500);
await foto(m, "22-celular-colecao");
await b.close();
console.log("capturas em docs/capturas");
