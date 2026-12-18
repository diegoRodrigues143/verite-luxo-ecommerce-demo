"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { IconeSeta } from "./icones";

/** Trilho horizontal com rolagem nativa (toque, trackpad, teclado) e setas no desktop. */
export function Trilho({ children, rotulo, topo }: { children: ReactNode; rotulo: string; /** título e links, na mesma linha das setas */ topo?: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const [lim, setLim] = useState({ ini: true, fim: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const f = () => setLim({ ini: el.scrollLeft < 8, fim: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    f();
    el.addEventListener("scroll", f, { passive: true });
    window.addEventListener("resize", f);
    return () => { el.removeEventListener("scroll", f); window.removeEventListener("resize", f); };
  }, []);
  const mover = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.75, behavior: "smooth" });
  return (
    <div>
      <div className="pagina mb-10 flex items-end justify-between gap-6">
        <div className="min-w-0 flex-1">{topo}</div>
        <div className="hidden shrink-0 gap-2 md:flex">
        <button type="button" onClick={() => mover(-1)} disabled={lim.ini} aria-label={`${rotulo}: anteriores`} className="grid size-12 place-items-center rounded-full border border-noir/20 transition-colors duration-500 hover:border-noir disabled:opacity-30"><IconeSeta className="rotate-180" /></button>
        <button type="button" onClick={() => mover(1)} disabled={lim.fim} aria-label={`${rotulo}: próximas`} className="grid size-12 place-items-center rounded-full border border-noir/20 transition-colors duration-500 hover:border-noir disabled:opacity-30"><IconeSeta /></button>
        </div>
      </div>
      <ul ref={ref} aria-label={rotulo} className="sem-barra flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-[clamp(1.25rem,4.5vw,4.5rem)] sm:gap-6 [&>li]:w-[72vw] [&>li]:shrink-0 [&>li]:snap-start sm:[&>li]:w-[42vw] lg:[&>li]:w-[24vw] [&>li]:scroll-ml-[clamp(1.25rem,4.5vw,4.5rem)]">
        {children}
      </ul>
    </div>
  );
}
