import type { Metadata } from "next";
import { Suspense } from "react";
import { CabecaPagina } from "@/components/cabeca-pagina";
import { Catalogo } from "@/components/catalogo";

export const metadata: Metadata = { title: "Todas as peças", description: "Bolsas, relógios, óculos, carteiras e artigos de couro VÉRITÉ." };

// renderiza no servidor com os filtros da URL: a grade chega pronta no HTML
export default async function TodasAsPecas({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await searchParams;
  return (
    <>
      <CabecaPagina trilha={[{ nome: "Todas as peças" }]} sobre="A coleção" titulo={["Todas as peças"]} texto="Do porta-cartões ao relógio esqueleto: tudo o que sai hoje do ateliê, em uma única vitrine." />
      <Suspense><Catalogo /></Suspense>
    </>
  );
}
