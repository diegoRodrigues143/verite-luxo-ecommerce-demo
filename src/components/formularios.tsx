"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { BOUTIQUES } from "@/dados/loja";
import { emailOk } from "@/lib/validacao";
import { IconeCheck } from "./icones";
import { CURVA } from "./movimento";

function Enviado({ titulo, texto, voltar }: { titulo: string; texto: string; voltar: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: CURVA }} role="status" className="py-6">
      <span className="grid size-12 place-items-center rounded-full border border-laiton text-laiton"><IconeCheck /></span>
      <p className="mt-6 font-serifa text-3xl">{titulo}</p>
      <p className="mt-3 max-w-md text-pierre">{texto}</p>
      <button type="button" onClick={voltar} className="rotulo traco-fixo mt-8">Enviar outra</button>
    </motion.div>
  );
}

const linha = "campo";
const rot = "rotulo mb-1 block text-pierre";

/** Formulário de contato: valida e confirma na tela. Demonstração: nada é enviado. */
export function FormContato() {
  const [ok, setOk] = useState(false);
  const [erros, setErros] = useState<Record<string, string>>({});
  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const er: Record<string, string> = {};
    if (String(f.get("nome")).trim().length < 2) er.nome = "Informe seu nome.";
    if (!emailOk(String(f.get("email")))) er.email = "Digite um e-mail válido.";
    if (String(f.get("mensagem")).trim().length < 10) er.mensagem = "Escreva ao menos 10 caracteres.";
    setErros(er);
    if (Object.keys(er).length) { document.getElementById(`c-${Object.keys(er)[0]}`)?.focus(); return; }
    setOk(true);
  };
  return (
    <AnimatePresence mode="wait">
      {ok ? <Enviado key="ok" titulo="Mensagem recebida" texto="Um consultor responderia em até um dia útil. Demonstração: nenhuma mensagem foi enviada." voltar={() => setOk(false)} /> : (
        <motion.form key="f" exit={{ opacity: 0 }} onSubmit={enviar} noValidate className="grid gap-8 sm:grid-cols-2">
          <div><label htmlFor="c-nome" className={rot}>Nome</label><input id="c-nome" name="nome" autoComplete="name" className={linha} aria-invalid={!!erros.nome} />{erros.nome && <p className="mt-1 text-xs text-erro">{erros.nome}</p>}</div>
          <div><label htmlFor="c-email" className={rot}>E-mail</label><input id="c-email" name="email" type="email" autoComplete="email" className={linha} aria-invalid={!!erros.email} />{erros.email && <p className="mt-1 text-xs text-erro">{erros.email}</p>}</div>
          <div className="sm:col-span-2">
            <label htmlFor="c-assunto" className={rot}>Assunto</label>
            <select id="c-assunto" name="assunto" className={linha}>
              {["Dúvida sobre uma peça", "Acompanhar um pedido", "Trocas e devoluções", "Manutenção e reparos", "Outro assunto"].map((a) => <option key={a}>{a}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2"><label htmlFor="c-mensagem" className={rot}>Mensagem</label><textarea id="c-mensagem" name="mensagem" rows={4} className="w-full resize-none border-b border-noir/30 bg-transparent py-2 outline-none focus:border-noir" aria-invalid={!!erros.mensagem} />{erros.mensagem && <p className="mt-1 text-xs text-erro">{erros.mensagem}</p>}</div>
          <div className="sm:col-span-2"><button type="submit" className="botao">Enviar mensagem</button></div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

/** Agendamento em boutique (demonstrativo). */
export function FormAgendar() {
  const [ok, setOk] = useState<string | null>(null);
  const [erro, setErro] = useState("");
  // data mínima calculada uma vez, na montagem
  const [amanha] = useState(() => new Date(Date.now() + 864e5).toISOString().slice(0, 10));
  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data = String(f.get("data"));
    if (!data || data < amanha) { setErro("Escolha uma data a partir de amanhã."); return; }
    if (!emailOk(String(f.get("email")))) { setErro("Digite um e-mail válido."); return; }
    setErro("");
    setOk(`${f.get("boutique")}, ${new Date(`${data}T12:00`).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}, às ${f.get("hora")}`);
  };
  return (
    <AnimatePresence mode="wait">
      {ok ? <Enviado key="ok" titulo="Horário reservado" texto={`${ok}. Demonstração: nenhum horário foi realmente reservado.`} voltar={() => setOk(null)} /> : (
        <motion.form key="f" exit={{ opacity: 0 }} onSubmit={enviar} noValidate className="grid gap-8 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="a-boutique" className={rot}>Boutique</label>
            <select id="a-boutique" name="boutique" className={linha}>{BOUTIQUES.map((b) => <option key={b.cidade}>{b.cidade}</option>)}</select>
          </div>
          <div><label htmlFor="a-data" className={rot}>Data</label><input id="a-data" name="data" type="date" min={amanha} className={linha} /></div>
          <div>
            <label htmlFor="a-hora" className={rot}>Horário</label>
            <select id="a-hora" name="hora" className={linha}>{["10h", "11h30", "14h", "15h30", "17h", "18h30"].map((h) => <option key={h}>{h}</option>)}</select>
          </div>
          <div><label htmlFor="a-nome" className={rot}>Nome</label><input id="a-nome" name="nome" autoComplete="name" className={linha} /></div>
          <div><label htmlFor="a-email" className={rot}>E-mail</label><input id="a-email" name="email" type="email" autoComplete="email" className={linha} /></div>
          <div className="sm:col-span-2">
            <label htmlFor="a-interesse" className={rot}>Interesse</label>
            <select id="a-interesse" name="interesse" className={linha}>{["Bolsas e acessórios", "Relógios", "Óculos", "Artigos de couro", "Édition Atelier", "Presente"].map((x) => <option key={x}>{x}</option>)}</select>
          </div>
          <p className="min-h-5 text-xs text-erro sm:col-span-2" role="alert">{erro}</p>
          <div className="sm:col-span-2"><button type="submit" className="botao">Reservar horário</button></div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
