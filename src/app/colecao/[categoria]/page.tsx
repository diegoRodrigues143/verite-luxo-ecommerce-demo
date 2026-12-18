import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CabecaPagina } from "@/components/cabeca-pagina";
import { Catalogo } from "@/components/catalogo";
import { categoriaPorId } from "@/dados/categorias";

interface Props { params: Promise<{ categoria: string }>; searchParams?: Promise<Record<string, string | string[] | undefined>> }


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = categoriaPorId((await params).categoria);
  return c ? { title: c.nome, description: c.texto } : {};
}

export default async function PaginaCategoria({ params, searchParams }: Props) {
  // renderiza no servidor com os filtros da URL: a grade chega pronta no HTML
  await searchParams;
  const c = categoriaPorId((await params).categoria);
  if (!c) notFound();
  return (
    <>
      <CabecaPagina trilha={[{ href: "/categorias", nome: "Categorias" }, { nome: c.nome }]} sobre={c.chamada} titulo={[c.nome]} texto={c.texto} />
      <Suspense><Catalogo categoria={c.id} /></Suspense>
    </>
  );
}
