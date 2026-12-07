// Dados, armazenamento e estatística do simulado.
import "@/data/questoes.js";

export type Q = {
  id: string; ga?: number; gb?: number; tipo?: "discursiva";
  banca: string; ano: number | null; prova: string; tema: string; assunto: string;
  enunciado: string; incorreta?: boolean;
  alt?: Record<string, string>; gab?: string; exp?: Record<string, string>; fund: string;
  itens?: { letra: string; pergunta: string; valor: number; resposta: string; criterios: { t: string; p: number }[] }[];
};
export type Prog = Record<string, { n: number; ok: number; last: number; resp?: string; t?: number }>;
export type Resp = { sel: string | null; conf: boolean; risc: string[]; nota?: number; texto?: Record<string, string>; crit?: Record<string, boolean[]>; espelho?: boolean };
export type Sessao = { ids: string[]; idx: number; resp: Record<string, Resp>; inicio: number; fim?: number | null };
export type Fonte = "A" | "B" | "AB";
export type Cfg = { fonte: Fonte; temas: string[]; qtd: number; aleatoria: boolean; discursivas: boolean; quais: "todas" | "nao" | "erradas" };

export const QUESTOES: Q[] = (window as any).QUESTOES;
export const POR_ID: Record<string, Q> = Object.fromEntries(QUESTOES.map((q) => [q.id, q]));

export const LS = { prog: "emp3.progresso.v1", sess: "emp3.sessao.v1", cfg: "emp3.config.v1" };
export function ler<T>(k: string, padrao: T): T { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : padrao; } catch { return padrao; } }
export function gravar(k: string, v: unknown) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem armazenamento */ } }

export const TEMAS_ORDEM = ["Nota promissória", "Letra de câmbio", "Duplicata", "Cheque", "Teoria geral dos títulos", "Operações societárias", "Títulos do agronegócio", "Armazéns gerais", "Cédulas de crédito", "Cessão de crédito", "Mercado financeiro"];
export const ordemTema = (t: string) => { const i = TEMAS_ORDEM.indexOf(t); return i < 0 ? 99 : i; };
export const eDisc = (q: Q) => q.tipo === "discursiva";
export const valorMax = (q: Q) => (q.itens || []).reduce((s, i) => s + i.valor, 0);
export const fmt = (n: number) => (Math.round(n * 100) / 100).toFixed(2).replace(".", ",");
export const pct = (a: number, b: number) => (b ? Math.round((100 * a) / b) : 0);

export function daFonte(f: Fonte): Q[] {
  const porGB = QUESTOES.filter((q) => q.gb).sort((a, b) => a.gb! - b.gb!);
  if (f === "A") return QUESTOES.filter((q) => q.ga).sort((a, b) => a.ga! - b.ga!);
  if (f === "B") return porGB;
  return porGB.concat(QUESTOES.filter((q) => !q.gb).sort((a, b) => a.ga! - b.ga!));
}

export function pool(cfg: Cfg, prog: Prog): Q[] {
  let l = daFonte(cfg.fonte);
  if (!cfg.discursivas) l = l.filter((q) => !eDisc(q));
  if (cfg.temas.length) l = l.filter((q) => cfg.temas.includes(q.tema));
  if (cfg.quais === "nao") l = l.filter((q) => !prog[q.id]);
  if (cfg.quais === "erradas") l = l.filter((q) => prog[q.id] && prog[q.id].last < 1);
  return l;
}

export function embaralhar<T>(a: T[]): T[] {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}

export type Grupo = { nome: string; total: number; feitas: number; pontos: number; erradas: number; filhos: Record<string, Grupo> };
export function agrupar(lista: Q[], chave: "tema" | "assunto", res: (q: Q) => number | null): Grupo[] {
  const g: Record<string, Grupo> = {};
  const novo = (nome: string): Grupo => ({ nome, total: 0, feitas: 0, pontos: 0, erradas: 0, filhos: {} });
  for (const q of lista) {
    const k = q[chave];
    g[k] ||= novo(k);
    const alvos = [g[k]];
    if (chave === "tema") { g[k].filhos[q.assunto] ||= novo(q.assunto); alvos.push(g[k].filhos[q.assunto]); }
    const r = res(q);
    for (const x of alvos) { x.total++; if (r != null) { x.feitas++; x.pontos += r; x.erradas += 1 - r; } }
  }
  return Object.values(g).sort((a, b) => (chave === "tema" ? ordemTema(a.nome) - ordemTema(b.nome) : a.nome.localeCompare(b.nome, "pt")));
}
