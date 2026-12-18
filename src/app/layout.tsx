import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { ViewTransition, type ReactNode } from "react";
import { Abertura } from "@/components/abertura";
import { Provedores } from "@/components/base";
import { BuscaPainel } from "@/components/busca-painel";
import { Cabecalho } from "@/components/cabecalho";
import { Menu } from "@/components/menu";
import { Rodape } from "@/components/rodape";
import { GavetaSacola } from "@/components/sacola";
import { LOJA } from "@/dados/loja";
import "./globals.css";

const serifa = Cormorant_Garamond({ variable: "--fonte-serifa", weight: ["300", "400", "500"], style: ["normal", "italic"], subsets: ["latin"] });
const sans = Jost({ variable: "--fonte-sans", weight: ["300", "400", "500"], subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: { default: "VÉRITÉ · Maison de couro e relojoaria", template: "%s · VÉRITÉ" },
  description: LOJA.descricao,
  // loja de demonstração: não indexar
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#12100e" };

export default function Raiz({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${serifa.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>
        <Provedores>
          <a href="#conteudo" className="rotulo fixed left-4 top-2 z-50 -translate-y-20 bg-ivoire px-4 py-3 focus:translate-y-0">Pular para o conteúdo</a>
          <Abertura />
          <Cabecalho />
          <main id="conteudo" className="min-h-[70vh]"><ViewTransition>{children}</ViewTransition></main>
          <Rodape />
          <Menu />
          <BuscaPainel />
          <GavetaSacola />
        </Provedores>
      </body>
    </html>
  );
}
