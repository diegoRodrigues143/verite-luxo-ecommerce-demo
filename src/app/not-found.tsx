import Link from "next/link";
import { Monograma } from "@/components/marca";

export default function NaoEncontrada() {
  return (
    <div className="pagina abaixo flex min-h-[70vh] flex-col items-center justify-center text-center">
      <Monograma className="size-14 text-laiton" />
      <p className="rotulo mt-10 text-pierre">Erro 404</p>
      <h1 className="mt-4 text-[clamp(2.6rem,6vw,4.6rem)] font-light">Esta página não existe</h1>
      <p className="mt-4 max-w-md text-pierre">Talvez a peça tenha mudado de lugar. Recomece pela coleção.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link href="/colecao" className="botao">Ver todas as peças</Link>
        <Link href="/" className="botao botao-claro">Início</Link>
      </div>
    </div>
  );
}
