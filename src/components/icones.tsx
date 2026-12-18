import type { SVGProps } from "react";

const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.1, "aria-hidden": true } as const;

export const IconeBusca = (p: SVGProps<SVGSVGElement>) => <svg {...base} {...p}><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>;
export const IconeSacola = (p: SVGProps<SVGSVGElement>) => <svg {...base} {...p}><path d="M5 8h14l-1 12.5H6L5 8Z" /><path d="M9 10V6.5a3 3 0 0 1 6 0V10" /></svg>;
export const IconeCoracao = ({ cheio, ...p }: SVGProps<SVGSVGElement> & { cheio?: boolean }) => <svg {...base} {...p} fill={cheio ? "currentColor" : "none"}><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" /></svg>;
export const IconeFechar = (p: SVGProps<SVGSVGElement>) => <svg {...base} {...p}><path d="m5.5 5.5 13 13M18.5 5.5l-13 13" /></svg>;
export const IconeMenu = (p: SVGProps<SVGSVGElement>) => <svg {...base} {...p}><path d="M3 8h18M3 16h12" /></svg>;
export const IconeSeta = (p: SVGProps<SVGSVGElement>) => <svg {...base} {...p}><path d="M4 12h16m-5-5 5 5-5 5" /></svg>;
export const IconeMais = (p: SVGProps<SVGSVGElement>) => <svg {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>;
export const IconeMenos = (p: SVGProps<SVGSVGElement>) => <svg {...base} {...p}><path d="M5 12h14" /></svg>;
export const IconeCheck = (p: SVGProps<SVGSVGElement>) => <svg {...base} {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;
export const IconeFiltro = (p: SVGProps<SVGSVGElement>) => <svg {...base} {...p}><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></svg>;
