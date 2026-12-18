"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useSyncExternalStore } from "react";
import { produtoPorId } from "@/dados/produtos";

export interface ItemSacola { produtoId: string; opcao: string | null; quantidade: number }
export interface Pedido {
  numero: string;
  data: string;
  itens: (ItemSacola & { preco: number })[];
  subtotal: number;
  entrega: number;
  total: number;
  nome: string;
  email: string;
  endereco: string;
  metodoEntrega: string;
  pagamento: string;
  presente: boolean;
  mensagem: string;
}

export const MAX_POR_ITEM = 3;
export const chave = (i: Pick<ItemSacola, "produtoId" | "opcao">) => `${i.produtoId}|${i.opcao ?? ""}`;

interface Estado {
  itens: ItemSacola[];
  favoritos: string[];
  pedidos: Pedido[];
  adicionar: (i: ItemSacola) => void;
  quantidade: (k: string, q: number) => void;
  remover: (k: string) => void;
  favoritar: (id: string) => void;
  concluir: (p: Pedido) => void;
}

/** Sacola, favoritos e pedidos, guardados só no navegador. */
export const useLoja = create<Estado>()(
  persist(
    (set) => ({
      itens: [],
      favoritos: [],
      pedidos: [],
      adicionar: (n) => set((s) => {
        const i = s.itens.findIndex((x) => chave(x) === chave(n));
        if (i < 0) return { itens: [{ ...n, quantidade: Math.min(MAX_POR_ITEM, n.quantidade) }, ...s.itens] };
        const itens = [...s.itens];
        itens[i] = { ...itens[i], quantidade: Math.min(MAX_POR_ITEM, itens[i].quantidade + n.quantidade) };
        return { itens };
      }),
      quantidade: (k, q) => set((s) => ({ itens: s.itens.map((i) => (chave(i) === k ? { ...i, quantidade: Math.max(1, Math.min(MAX_POR_ITEM, q)) } : i)) })),
      remover: (k) => set((s) => ({ itens: s.itens.filter((i) => chave(i) !== k) })),
      favoritar: (id) => set((s) => ({ favoritos: s.favoritos.includes(id) ? s.favoritos.filter((f) => f !== id) : [id, ...s.favoritos] })),
      concluir: (p) => set((s) => ({ pedidos: [p, ...s.pedidos], itens: [] })),
    }),
    {
      name: "verite",
      version: 1,
      skipHydration: true,
      partialize: ({ itens, favoritos, pedidos }) => ({ itens, favoritos, pedidos }),
      merge: (salvo, atual) => {
        const s = (salvo ?? {}) as Partial<Estado>;
        return { ...atual, ...s, itens: (s.itens ?? []).filter((i) => produtoPorId(i.produtoId)), favoritos: (s.favoritos ?? []).filter((f) => produtoPorId(f)) };
      },
    },
  ),
);

export const usePronto = () =>
  useSyncExternalStore((f) => useLoja.persist.onFinishHydration(f), () => useLoja.persist.hasHydrated(), () => false);

type Painel = "sacola" | "busca" | "menu" | null;
export const useUI = create<{ painel: Painel; ultimo: string | null; abrir: (p: Painel, ultimo?: string) => void; fechar: () => void }>()((set) => ({
  painel: null,
  ultimo: null,
  abrir: (painel, ultimo) => set({ painel, ultimo: ultimo ?? null }),
  fechar: () => set({ painel: null }),
}));
