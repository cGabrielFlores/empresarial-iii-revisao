import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, Flag, RotateCcw, Scissors, Shuffle, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { ThemeToggle } from "@/components/motion/theme-toggle";
import { Button } from "@/components/motion/button/base";
import { Tabs, TabsList, TabsTrigger } from "@/components/motion/tabs";
import { Switch } from "@/components/motion/switch";
import { Checkbox } from "@/components/motion/checkbox";
import { AnimatedNumber } from "@/components/motion/animated-number";
import { Spotlight } from "@/components/aceternity/spotlight-new";
import { MovingBorderButton } from "@/components/aceternity/moving-border";
import { cn } from "@/lib/utils";
import {
  type Cfg, type Fonte, type Grupo, type Prog, type Q, type Resp, type Sessao,
  POR_ID, QUESTOES, LS, agrupar, daFonte, eDisc, embaralhar, fmt, gravar, ler, ordemTema, pct, pool, valorMax,
} from "@/lib/store";

const CFG_PADRAO: Cfg = { fonte: "B", temas: [], qtd: 20, aleatoria: true, discursivas: true, quais: "todas" };
const ease = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const [prog, setProg] = useState<Prog>(() => ler(LS.prog, {}));
  const [cfg, setCfgState] = useState<Cfg>(() => ({ ...CFG_PADRAO, ...ler(LS.cfg, {}) }));
  const [sessao, setSessaoState] = useState<Sessao | null>(() => ler(LS.sess, null));
  const [tela, setTela] = useState<"inicio" | "quiz" | "resultado">("inicio");

  const setCfg = (c: Partial<Cfg>) => setCfgState((old) => { const n = { ...old, ...c }; gravar(LS.cfg, n); return n; });
  const setSessao = (s: Sessao | null) => { setSessaoState(s); gravar(LS.sess, s); };
  const registrar = (q: Q, nota: number, resp: string) => setProg((p) => {
    const o = p[q.id] || { n: 0, ok: 0, last: 0 };
    const n = { ...p, [q.id]: { n: o.n + 1, ok: o.ok + nota, last: nota, resp, t: Date.now() } };
    gravar(LS.prog, n); return n;
  });

  const comecar = (ids: string[]) => { if (!ids.length) return; setSessao({ ids, idx: 0, resp: {}, inicio: Date.now() }); setTela("quiz"); window.scrollTo(0, 0); };
  const irInicio = () => { setTela("inicio"); window.scrollTo(0, 0); };

  return (
    <div className="min-h-dvh">
      <Topo naQuiz={tela === "quiz"} onInicio={irInicio} onEncerrar={() => { if (sessao) setSessao({ ...sessao, fim: Date.now() }); setTela("resultado"); window.scrollTo(0, 0); }} />
      <AnimatePresence mode="wait" initial={false}>
        {tela === "inicio" && (
          <Pagina key="inicio">
            <Inicio cfg={cfg} setCfg={setCfg} prog={prog} sessao={sessao}
              onComecar={comecar}
              onContinuar={() => setTela("quiz")}
              onDescartar={() => setSessao(null)}
              onZerar={() => { setProg({}); gravar(LS.prog, null); }} />
          </Pagina>
        )}
        {tela === "quiz" && sessao && (
          <Pagina key="quiz">
            <Quiz sessao={sessao} setSessao={setSessao} registrar={registrar}
              onFim={() => { setSessao({ ...sessao, fim: Date.now() }); setTela("resultado"); window.scrollTo(0, 0); }} />
          </Pagina>
        )}
        {tela === "resultado" && sessao && (
          <Pagina key="res">
            <Resultado sessao={sessao}
              onRefazer={(ids) => comecar(ids)}
              onNovo={() => { setSessao(null); irInicio(); }}
              onRever={(i) => { setSessao({ ...sessao, idx: i, fim: null }); setTela("quiz"); window.scrollTo(0, 0); }} />
          </Pagina>
        )}
      </AnimatePresence>
      <footer className="mx-auto max-w-3xl px-4 pb-28 pt-6 text-xs leading-relaxed text-muted-foreground md:pb-10">
        Questões das listas de revisão do Grau A (PDF, Unidade 3) e do Grau B (Word). Comentários elaborados a partir da legislação citada em cada questão — confira sempre com o material da aula. Seu progresso fica salvo só neste navegador.
      </footer>
    </div>
  );
}

function Pagina({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.main
      initial={{ opacity: 0, y: reduce ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease }}
      className="mx-auto w-full max-w-3xl px-4 pt-4 md:pt-8"
    >{children}</motion.main>
  );
}

/* ---------------- topo ---------------- */
function Topo({ naQuiz, onInicio, onEncerrar }: { naQuiz: boolean; onInicio: () => void; onEncerrar: () => void }) {
  return (
    <header className="glass-strong sticky top-0 z-50 border-b border-border" style={{ paddingTop: "env(safe-area-inset-top)" }}>
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-3 px-4">
        <button onClick={onInicio} className="flex min-w-0 items-center gap-2.5 text-left">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground"><BookOpen className="size-4" /></span>
          <span className="min-w-0">
            <span className="block truncate text-[15px] font-semibold leading-tight">Empresarial III</span>
            <span className={cn("block truncate text-xs text-muted-foreground", naQuiz && "hidden sm:block")}>revisão com gabarito comentado</span>
          </span>
        </button>
        <div className="flex items-center gap-2">
          {naQuiz && (
            <Button variant="secondary" size="sm" onClick={onEncerrar} className="h-9 px-3.5">
              <Flag className="size-3.5" /><span className="hidden sm:inline">Encerrar e ver resultado</span><span className="sm:hidden">Encerrar</span>
            </Button>
          )}
          <ThemeToggle variant="circle" start="top-right"
            labels={{ switchToLight: "Mudar para o modo claro", switchToDark: "Mudar para o modo escuro" }}
            className="size-9 rounded-full border border-border bg-card text-foreground press" iconClassName="size-4" />
        </div>
      </div>
    </header>
  );
}

/* ---------------- início ---------------- */
function Inicio({ cfg, setCfg, prog, sessao, onComecar, onContinuar, onDescartar, onZerar }: {
  cfg: Cfg; setCfg: (c: Partial<Cfg>) => void; prog: Prog; sessao: Sessao | null;
  onComecar: (ids: string[]) => void; onContinuar: () => void; onDescartar: () => void; onZerar: () => void;
}) {
  const { resolvedTheme } = useTheme();
  const lista = pool(cfg, prog);
  const qtd = Math.max(lista.length ? 1 : 0, Math.min(cfg.qtd, lista.length));
  const base = daFonte(cfg.fonte).filter((q) => cfg.discursivas || !eDisc(q));
  const temas = useMemo(() => {
    const m: Record<string, number> = {};
    base.forEach((q) => { m[q.tema] = (m[q.tema] || 0) + 1; });
    return Object.entries(m).sort((a, b) => ordemTema(a[0]) - ordemTema(b[0]));
  }, [cfg.fonte, cfg.discursivas]);
  const temDisc = daFonte(cfg.fonte).some(eDisc);
  const andamento = sessao && !sessao.fim ? Object.values(sessao.resp).filter((r) => r.conf).length : null;

  const comecar = () => {
    let l = cfg.aleatoria ? embaralhar(lista) : lista.slice();
    l = l.slice(0, qtd);
    if (!cfg.aleatoria) { const o = lista.map((q) => q.id); l.sort((a, b) => o.indexOf(a.id) - o.indexOf(b.id)); }
    onComecar(l.map((q) => q.id));
  };
  const escuro = resolvedTheme === "dark";

  return (
    <>
      {andamento != null && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4">
          <p className="text-sm">Simulado em andamento: <strong>{andamento} de {sessao!.ids.length}</strong> respondidas.</p>
          <div className="flex gap-2">
            <Button size="sm" onClick={onContinuar}>Continuar</Button>
            <Button size="sm" variant="ghost" onClick={onDescartar}>Descartar</Button>
          </div>
        </div>
      )}

      <section className="relative -mx-4 mb-4 overflow-hidden rounded-none px-4 pb-6 pt-6 md:mx-0 md:rounded-3xl md:border md:border-border md:px-8 md:pt-10">
        <div className="grid-noise mask-radial-fade pointer-events-none absolute inset-0 opacity-60" />
        <Spotlight
          gradientFirst={escuro ? undefined : "radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(208, 98%, 49%, .10) 0, hsla(208, 98%, 49%, .03) 50%, transparent 80%)"}
          gradientSecond={escuro ? undefined : "radial-gradient(50% 50% at 50% 50%, hsla(208, 98%, 49%, .08) 0, hsla(208, 98%, 49%, .02) 80%, transparent 100%)"}
          gradientThird={escuro ? undefined : "radial-gradient(50% 50% at 50% 50%, hsla(208, 98%, 49%, .06) 0, transparent 100%)"}
        />
        <div className="relative">
          <h1 className="text-balance text-[2rem] font-semibold leading-[1.1] tracking-tight md:text-5xl">Revisão de Empresarial III</h1>
          <p className="text-pretty mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground md:text-base">
            Resolva as listas do Grau A e do Grau B. A cada erro, você vê o que está errado na alternativa que marcou e por que a outra está certa.
          </p>
        </div>
      </section>

      <section aria-label="Montar simulado" className="space-y-6 rounded-3xl border border-border bg-card p-4 md:p-6">
        <Bloco titulo="Qual lista?">
          <div className="grid grid-cols-3 gap-2">
            {([["A", "Grau A", "PDF · Unidade 3"], ["B", "Grau B", "Word · Revisão III"], ["AB", "Ambas", "sem repetir"]] as [Fonte, string, string][]).map(([v, n, d]) => {
              const on = cfg.fonte === v; const tot = daFonte(v).length;
              return (
                <motion.button key={v} whileTap={{ scale: 0.97 }} onClick={() => setCfg({ fonte: v, temas: [] })} aria-pressed={on}
                  className={cn("relative flex min-h-[92px] flex-col items-start rounded-2xl border bg-background p-3 text-left transition-colors",
                    on ? "border-primary" : "border-border hover:border-border-strong")}>
                  {on && <motion.span layoutId="lista-on" className="absolute inset-0 rounded-2xl ring-2 ring-primary" transition={{ type: "spring", stiffness: 360, damping: 32 }} />}
                  <span className="text-[15px] font-semibold">{n}</span>
                  <span className="text-xs text-muted-foreground">{d}</span>
                  <span className={cn("mt-auto text-xs font-medium", on ? "text-primary" : "text-muted-foreground")}>{tot} questões</span>
                </motion.button>
              );
            })}
          </div>
          {cfg.fonte !== "B" && <p className="mt-2 text-xs text-muted-foreground">O Grau A tem 2 discursivas; as 13 objetivas dele também estão no Grau B.</p>}
        </Bloco>

        <Bloco titulo="Temas" dica="Sem nenhum marcado, entram todos.">
          <div className="flex flex-wrap gap-2">
            {temas.map(([t, n]) => {
              const on = cfg.temas.includes(t);
              return (
                <motion.button key={t} whileTap={{ scale: 0.95 }} aria-pressed={on}
                  onClick={() => setCfg({ temas: on ? cfg.temas.filter((x) => x !== t) : [...cfg.temas, t] })}
                  className={cn("inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-sm transition-colors",
                    on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-border-strong")}>
                  {on && <Check className="size-3.5" />}{t}<span className={cn("text-xs", on ? "text-primary-foreground/80" : "text-muted-foreground")}>{n}</span>
                </motion.button>
              );
            })}
          </div>
        </Bloco>

        <Bloco titulo="Quais questões?">
          <Tabs value={cfg.quais} onValueChange={(v) => setCfg({ quais: v as Cfg["quais"] })} variant="segment" className="w-full">
            <TabsList className="w-full" wrapperClassName="w-full">
              <TabsTrigger value="todas" className="min-h-10 px-3">Todas</TabsTrigger>
              <TabsTrigger value="nao" className="min-h-10 px-3">Ainda não fiz</TabsTrigger>
              <TabsTrigger value="erradas" className="min-h-10 px-3">Só as que errei</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="mt-4 space-y-3">
            <Opcao titulo="Embaralhar a ordem" dica="Desligado, segue a numeração da lista.">
              <Switch checked={cfg.aleatoria} onCheckedChange={(v) => setCfg({ aleatoria: v })} ariaLabel="Embaralhar a ordem" />
            </Opcao>
            {temDisc && (
              <Opcao titulo="Incluir as discursivas" dica="Você escreve e se corrige pelo espelho da FGV.">
                <Switch checked={cfg.discursivas} onCheckedChange={(v) => setCfg({ discursivas: v })} ariaLabel="Incluir as discursivas" />
              </Opcao>
            )}
          </div>
        </Bloco>

        <Bloco titulo="Quantas questões?">
          {lista.length ? (
            <>
              <div className="flex items-center gap-3">
                <input type="range" min={1} max={lista.length} value={qtd} onChange={(e) => setCfg({ qtd: +e.target.value })}
                  aria-label="Número de questões" className="h-11 flex-1 accent-[var(--primary)]" />
                <span className="w-14 rounded-xl border border-border bg-background py-2 text-center text-lg font-semibold tabular-nums">{qtd}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {[5, 10, 20].filter((n) => n < lista.length).map((n) => (
                  <Button key={n} variant={qtd === n ? "primary" : "secondary"} size="sm" onClick={() => setCfg({ qtd: n })} className="h-9 min-w-12">{n}</Button>
                ))}
                <Button variant={qtd === lista.length ? "primary" : "secondary"} size="sm" onClick={() => setCfg({ qtd: lista.length })} className="h-9">Todas ({lista.length})</Button>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {cfg.quais === "erradas" ? "Você ainda não errou nenhuma — escolha “Todas”." : cfg.quais === "nao" ? "Você já fez todas — escolha “Todas” ou “Só as que errei”." : "Nenhuma questão com esses temas."}
            </p>
          )}
        </Bloco>

        <div className="flex flex-col items-stretch gap-3 border-t border-border pt-5 sm:flex-row sm:items-center">
          <MovingBorderButton onClick={comecar} disabled={!lista.length} duration={3000} containerClassName="w-full sm:w-auto" className="px-8 text-[15px]"
            borderClassName="bg-[radial-gradient(#7dd3fc_40%,transparent_60%)]">
            Começar simulado <ArrowRight className="size-4" />
          </MovingBorderButton>
          <span className="text-center text-sm text-muted-foreground sm:text-left">{lista.length ? `${qtd} de ${lista.length} disponíveis` : ""}</span>
        </div>
      </section>

      <Progresso prog={prog} onTreinar={onComecar} onZerar={onZerar} />
    </>
  );
}

function Bloco({ titulo, dica, children }: { titulo: string; dica?: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-semibold">{titulo}</h2>
      {dica && <p className="mt-0.5 text-xs text-muted-foreground">{dica}</p>}
      <div className="mt-3">{children}</div>
    </div>
  );
}
function Opcao({ titulo, dica, children }: { titulo: string; dica: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-background px-4 py-3">
      <div><p className="text-sm font-medium">{titulo}</p><p className="text-xs text-muted-foreground">{dica}</p></div>
      {children}
    </div>
  );
}

/* ---------------- progresso ---------------- */
function Barra({ g, fina }: { g: Grupo; fina?: boolean }) {
  const ok = pct(g.pontos, g.total), er = pct(g.erradas, g.total);
  return (
    <div className={cn("flex w-full overflow-hidden rounded-full bg-border-strong", fina ? "h-1.5" : "h-2")} role="img" aria-label={`${ok}% certas, ${er}% erradas`}>
      <motion.span className="h-full bg-success" initial={{ width: 0 }} animate={{ width: `${ok}%` }} transition={{ duration: 0.7, ease }} />
      <motion.span className="h-full bg-destructive" initial={{ width: 0 }} animate={{ width: `${er}%` }} transition={{ duration: 0.7, ease, delay: 0.1 }} />
    </div>
  );
}
const dadosG = (g: Grupo) => (!g.feitas ? `${g.total} ${g.total === 1 ? "questão" : "questões"}` : `${g.feitas}/${g.total} · ${pct(g.pontos, g.feitas)}%`);

function Legenda({ vazio = "não fez" }: { vazio?: string }) {
  return (
    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
      <span className="inline-flex items-center gap-1.5"><i className="size-2 rounded-full bg-success" />acertou</span>
      <span className="inline-flex items-center gap-1.5"><i className="size-2 rounded-full bg-destructive" />errou</span>
      <span className="inline-flex items-center gap-1.5"><i className="size-2 rounded-full bg-border-strong" />{vazio}</span>
    </div>
  );
}

function Progresso({ prog, onTreinar, onZerar }: { prog: Prog; onTreinar: (ids: string[]) => void; onZerar: () => void }) {
  const [aba, setAba] = useState<"tema" | "assunto">("tema");
  const [aberto, setAberto] = useState<string | null>(null);
  const feitas = QUESTOES.filter((q) => prog[q.id]);
  const pontos = feitas.reduce((s, q) => s + prog[q.id].last, 0);
  const respostas = Object.values(prog).reduce((s, p) => s + (p.n || 0), 0);
  const grupos = agrupar(QUESTOES, aba, (q) => (prog[q.id] ? prog[q.id].last : null));

  return (
    <section aria-label="Seu progresso" className="mt-6 rounded-3xl border border-border bg-card p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Seu progresso</h2>
        <Tabs value={aba} onValueChange={(v) => setAba(v as "tema" | "assunto")} variant="pill">
          <TabsList><TabsTrigger value="tema">Por tema</TabsTrigger><TabsTrigger value="assunto">Por assunto</TabsTrigger></TabsList>
        </Tabs>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <Stat valor={feitas.length} sufixo={` / ${QUESTOES.length}`} rotulo="feitas" />
        <Stat valor={feitas.length ? pct(pontos, feitas.length) : 0} sufixo="%" rotulo="de acerto" vazio={!feitas.length} />
        <Stat valor={respostas} rotulo="respostas" />
      </div>
      <div className="mt-4"><Legenda /></div>
      <ul className="mt-2 divide-y divide-border">
        {grupos.map((g) => {
          const k = aba + g.nome, abre = aba === "tema" && aberto === k;
          const filhos = Object.values(g.filhos).sort((a, b) => a.nome.localeCompare(b.nome, "pt"));
          const ids = QUESTOES.filter((q) => q[aba] === g.nome).map((q) => q.id);
          const errIds = ids.filter((i) => prog[i] && prog[i].last < 1);
          return (
            <li key={k} className="py-3">
              <button className="w-full text-left" onClick={() => setAberto(abre ? null : k)} aria-expanded={abre}>
                <div className="mb-1.5 flex items-center justify-between gap-3">
                  <span className="flex min-w-0 items-center gap-1.5 text-sm font-medium">
                    <motion.span animate={{ rotate: abre ? 90 : 0 }} className="shrink-0 text-muted-foreground"><ChevronRight className="size-4" /></motion.span>
                    <span className="truncate">{g.nome}</span>
                  </span>
                  <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{dadosG(g)}</span>
                </div>
                <Barra g={g} />
              </button>
              <AnimatePresence initial={false}>
                {abre && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease }} className="overflow-hidden">
                    <div className="ml-2 mt-3 space-y-3 border-l border-border pl-4">
                      {filhos.map((f) => (
                        <div key={f.nome}>
                          <div className="mb-1 flex justify-between gap-3 text-[13px]"><span className="truncate">{f.nome}</span><span className="shrink-0 tabular-nums text-muted-foreground">{dadosG(f)}</span></div>
                          <Barra g={f} fina />
                        </div>
                      ))}
                      <div className="flex flex-wrap gap-2 pt-1">
                        <Button size="sm" variant="secondary" onClick={() => onTreinar(embaralhar(ids))}><Shuffle className="size-3.5" />Treinar este tema</Button>
                        {errIds.length > 0 && <Button size="sm" variant="ghost" onClick={() => onTreinar(errIds)}><RotateCcw className="size-3.5" />Refazer as {errIds.length} que errei</Button>}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
      {aba === "assunto" && <p className="mt-2 text-xs text-muted-foreground">Toque em “Por tema” para abrir os assuntos de cada tema e treinar só ele.</p>}
      {feitas.length > 0 && (
        <Button variant="ghost" size="sm" className="mt-3 text-destructive hover:text-destructive"
          onClick={() => { if (confirm("Apagar todo o seu progresso salvo neste navegador?")) onZerar(); }}>
          <Trash2 className="size-3.5" />Apagar meu progresso
        </Button>
      )}
    </section>
  );
}

function Stat({ valor, sufixo = "", rotulo, vazio }: { valor: number; sufixo?: string; rotulo: string; vazio?: boolean }) {
  return (
    <div className="rounded-2xl border border-border bg-background p-3">
      <div className="text-2xl font-semibold tabular-nums tracking-tight md:text-3xl">
        {vazio ? "—" : <><AnimatedNumber value={valor} startOnView={false} /><span className="text-sm font-normal text-muted-foreground">{sufixo}</span></>}
      </div>
      <div className="mt-0.5 text-xs text-muted-foreground">{rotulo}</div>
    </div>
  );
}

/* ---------------- quiz ---------------- */
function Quiz({ sessao, setSessao, registrar, onFim }: { sessao: Sessao; setSessao: (s: Sessao) => void; registrar: (q: Q, n: number, r: string) => void; onFim: () => void }) {
  const id = sessao.ids[sessao.idx], q = POR_ID[id];
  const r: Resp = sessao.resp[id] || { sel: null, conf: false, risc: [] };
  const total = sessao.ids.length;
  const ultimo = sessao.idx === total - 1;
  const fbRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const setR = useCallback((patch: Partial<Resp>) => {
    setSessao({ ...sessao, resp: { ...sessao.resp, [id]: { ...r, ...patch } } });
  }, [sessao, id, r]);
  const ir = useCallback((n: number) => { if (n < 0 || n >= total) return; setSessao({ ...sessao, idx: n }); window.scrollTo({ top: 0 }); }, [sessao, total]);

  const marcar = (L: string) => { if (r.conf || eDisc(q)) return; setR({ sel: L, risc: r.risc.filter((x) => x !== L) }); };
  const riscar = (L: string) => { if (r.conf) return; const tem = r.risc.includes(L); setR({ risc: tem ? r.risc.filter((x) => x !== L) : [...r.risc, L], sel: !tem && r.sel === L ? null : r.sel }); };
  const confirmar = () => {
    if (r.conf || !r.sel) return;
    const nota = r.sel === q.gab ? 1 : 0;
    setR({ conf: true, nota }); registrar(q, nota, r.sel);
    setTimeout(() => fbRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" }), 120);
  };
  const salvarDisc = () => {
    const n = notaDisc(q, r); const nota = Math.round((1000 * n) / valorMax(q)) / 1000;
    setR({ conf: true, nota }); registrar(q, nota, "discursiva");
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === "textarea" || tag === "input" || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key;
      if (/^[a-eA-E]$/.test(k) && q.alt?.[k.toUpperCase()]) { e.preventDefault(); e.shiftKey ? riscar(k.toUpperCase()) : marcar(k.toUpperCase()); }
      else if (k === "Enter" && !eDisc(q) && !r.conf && r.sel && !(e.target as HTMLElement)?.closest("button")) { e.preventDefault(); confirmar(); }
      else if (k === "ArrowRight") { e.preventDefault(); ir(sessao.idx + 1); }
      else if (k === "ArrowLeft") { e.preventDefault(); ir(sessao.idx - 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const respondidas = sessao.ids.filter((i) => sessao.resp[i]?.conf);
  const certas = respondidas.filter((i) => (eDisc(POR_ID[i]) ? sessao.resp[i].nota! >= 0.6 : sessao.resp[i].nota === 1)).length;

  // ação principal da barra
  let principal: React.ReactNode;
  if (!eDisc(q) && !r.conf) principal = <Button size="lg" onClick={confirmar} disabled={!r.sel} className="flex-1 md:flex-none">Confirmar resposta</Button>;
  else if (eDisc(q) && !r.conf && !r.espelho) principal = <Button size="lg" onClick={() => setR({ espelho: true })} className="flex-1 md:flex-none">Ver espelho</Button>;
  else if (eDisc(q) && !r.conf) principal = <Button size="lg" onClick={salvarDisc} className="flex-1 md:flex-none">Salvar minha nota</Button>;
  else principal = ultimo
    ? <Button size="lg" onClick={onFim} className="flex-1 md:flex-none"><Flag className="size-4" />Ver resultado</Button>
    : <Button size="lg" onClick={() => ir(sessao.idx + 1)} className="flex-1 md:flex-none">Próxima<ArrowRight className="size-4" /></Button>;

  return (
    <div className="pb-24 md:pb-0">
      {/* topo do quiz */}
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="font-semibold">Questão {sessao.idx + 1} <span className="font-normal text-muted-foreground">de {total}</span></span>
        <span className="flex gap-3 tabular-nums">
          <span className="text-success">{certas} certas</span>
          <span className="text-destructive">{respondidas.length - certas} erradas</span>
        </span>
      </div>
      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-border-strong">
        <motion.div className="h-full bg-primary" animate={{ width: `${pct(respondidas.length, total)}%` }} transition={{ duration: 0.5, ease }} />
      </div>
      <Mapa sessao={sessao} ir={ir} />

      <AnimatePresence mode="wait" initial={false}>
        <motion.article key={id}
          initial={{ opacity: 0, x: reduce ? 0 : 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: reduce ? 0 : -16 }}
          transition={{ duration: 0.22, ease }}
          className="overflow-hidden rounded-3xl border border-border bg-card">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-border px-4 py-3 text-xs text-muted-foreground md:px-6">
            <span><strong className="font-semibold text-foreground">{q.banca}</strong>{q.ano ? ` · ${q.ano}` : ""} · {q.prova}</span>
            <span className="flex flex-wrap gap-1.5">
              {q.ga && <Etiqueta cor="violet">Grau A · Q{q.ga}</Etiqueta>}
              {q.gb && <Etiqueta cor="primary">Grau B · Q{q.gb}</Etiqueta>}
              <Etiqueta>{q.tema} › {q.assunto}</Etiqueta>
            </span>
          </div>
          <div className="px-4 py-5 md:px-6">
            <div className="font-serif text-[17px] leading-[1.65] md:text-lg">
              {q.enunciado.split(/\n\s*\n/).map((p, i) => <p key={i} className="mb-3 last:mb-0">{p}</p>)}
            </div>
            {q.incorreta && <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-destructive/10 px-3 py-1 text-xs font-semibold text-destructive">A questão pede a alternativa INCORRETA</p>}
            {eDisc(q) ? <Discursiva q={q} r={r} setR={setR} /> : (
              <>
                <ul className="mt-5 space-y-2.5">
                  {Object.keys(q.alt!).map((L) => <Alternativa key={L} L={L} q={q} r={r} onMarcar={marcar} onRiscar={riscar} />)}
                </ul>
                {!r.conf && <p className="mt-3 text-xs text-muted-foreground"><span className="md:hidden">Toque para marcar · arraste para o lado (ou toque na tesoura) para riscar.</span><span className="hidden md:inline">Atalhos: A–E marcar · Shift+letra riscar · Enter confirmar · ← → navegar · clique direito risca.</span></p>}
                <AnimatePresence>{r.conf && <Feedback ref={fbRef} q={q} r={r} />}</AnimatePresence>
              </>
            )}
          </div>
        </motion.article>
      </AnimatePresence>

      {/* barra de ações: fixa embaixo no celular */}
      <div className="glass-strong fixed inset-x-0 bottom-0 z-40 border-t border-border md:static md:mt-4 md:border-0 md:bg-transparent md:backdrop-blur-none"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <div className="mx-auto flex max-w-3xl items-center gap-2 px-4 py-3 md:px-0">
          <Button variant="secondary" size="lg" onClick={() => ir(sessao.idx - 1)} disabled={sessao.idx === 0} aria-label="Questão anterior" className="w-12 px-0 md:w-auto md:px-5">
            <ArrowLeft className="size-4" /><span className="hidden md:inline">Anterior</span>
          </Button>
          <div className="flex flex-1 justify-end gap-2">
            {!eDisc(q) && !r.conf && !ultimo && <Button variant="ghost" size="lg" onClick={() => ir(sessao.idx + 1)} className="px-4">Pular</Button>}
            {principal}
          </div>
        </div>
      </div>
    </div>
  );
}

function Etiqueta({ children, cor }: { children: React.ReactNode; cor?: "violet" | "primary" }) {
  return <span className={cn("rounded-md px-2 py-0.5 text-[11px] font-medium",
    cor === "violet" ? "bg-violet/15 text-violet" : cor === "primary" ? "bg-primary/12 text-primary" : "bg-foreground/[0.06] text-foreground/80")}>{children}</span>;
}

function Mapa({ sessao, ir }: { sessao: Sessao; ir: (n: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>("[aria-current='true']");
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [sessao.idx]);
  return (
    <nav ref={ref} aria-label="Ir para a questão" className="scrollbar-hide -mx-4 my-3 flex gap-1.5 overflow-x-auto px-4 py-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
      {sessao.ids.map((i, n) => {
        const rr = sessao.resp[i]; const at = n === sessao.idx;
        let st = "";
        if (rr?.conf) st = eDisc(POR_ID[i]) ? (rr.nota! >= 0.999 ? "ok" : rr.nota! >= 0.6 ? "meio" : "er") : rr.nota === 1 ? "ok" : "er";
        return (
          <button key={i} onClick={() => ir(n)} aria-current={at} aria-label={`Questão ${n + 1}`}
            className={cn("relative grid size-9 shrink-0 place-items-center rounded-xl border text-xs font-semibold tabular-nums transition-colors",
              st === "ok" ? "border-transparent bg-success text-white" : st === "er" ? "border-transparent bg-destructive text-white" : st === "meio" ? "border-transparent bg-warning text-black" : "border-border bg-card text-muted-foreground",
              at && "ring-2 ring-foreground ring-offset-2 ring-offset-background")}>
            {n + 1}
          </button>
        );
      })}
    </nav>
  );
}

function Alternativa({ L, q, r, onMarcar, onRiscar }: { L: string; q: Q; r: Resp; onMarcar: (L: string) => void; onRiscar: (L: string) => void }) {
  const reduce = useReducedMotion();
  const risc = r.risc.includes(L);
  const certa = r.conf && L === q.gab, errada = r.conf && L === r.sel && L !== q.gab;
  const sel = !r.conf && r.sel === L;
  const mostraRisco = risc && !certa && !errada;
  return (
    <motion.li layout="position"
      drag={r.conf || reduce ? false : "x"} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.35} dragSnapToOrigin
      onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 70) onRiscar(L); }}
      onContextMenu={(e) => { if (!r.conf) { e.preventDefault(); onRiscar(L); } }}
      className={cn("group relative flex items-start gap-3 rounded-2xl border bg-background p-3 transition-colors md:p-3.5",
        certa ? "border-success bg-success/10" : errada ? "border-destructive bg-destructive/10" : sel ? "border-primary ring-1 ring-primary" : mostraRisco ? "border-dashed border-border-strong opacity-70" : "border-border",
        !r.conf && "cursor-pointer hover:border-border-strong")}
      onClick={() => !r.conf && onMarcar(L)}
    >
      <span role="radio" aria-checked={r.sel === L} tabIndex={r.conf ? -1 : 0} aria-label={`Alternativa ${L}`}
        onKeyDown={(e) => { if (e.key === " ") { e.preventDefault(); onMarcar(L); } }}
        className={cn("grid size-8 shrink-0 place-items-center rounded-full border text-sm font-semibold transition-colors",
          certa ? "border-success bg-success text-white" : errada ? "border-destructive bg-destructive text-white" : sel ? "border-primary bg-primary text-primary-foreground" : mostraRisco ? "border-dashed border-border-strong text-muted-foreground" : "border-border-strong")}>
        {certa ? <Check className="size-4" /> : errada ? <X className="size-4" /> : L}
      </span>
      <span className="relative flex-1 pt-1 font-serif text-[16px] leading-relaxed md:text-[17px]">
        <span className={cn("risco", mostraRisco && "on text-muted-foreground")}>{q.alt![L]}</span>
      </span>
      {!r.conf && (
        <button onClick={(e) => { e.stopPropagation(); onRiscar(L); }} aria-pressed={risc}
          aria-label={risc ? `Desfazer risco da alternativa ${L}` : `Riscar alternativa ${L}`}
          className={cn("-m-1 grid size-10 shrink-0 place-items-center rounded-xl transition-colors",
            risc ? "text-destructive" : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground")}>
          {risc ? <RotateCcw className="size-4" /> : <Scissors className="size-4" />}
        </button>
      )}
    </motion.li>
  );
}

const Feedback = ({ q, r, ref }: { q: Q; r: Resp; ref: React.Ref<HTMLDivElement> }) => {
  const acertou = r.sel === q.gab;
  const [todas, setTodas] = useState(false);
  const outras = Object.keys(q.alt!).filter((L) => L !== q.gab && L !== r.sel);
  return (
    <motion.section ref={ref} aria-live="polite"
      initial={{ opacity: 0, y: 10, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease }}
      className={cn("mt-5 rounded-2xl border p-4 md:p-5", acertou ? "border-success/40 bg-success/[0.07]" : "border-destructive/40 bg-destructive/[0.06]")}>
      <p className={cn("flex items-center gap-2 text-base font-semibold", acertou ? "text-success" : "text-destructive")}>
        <span className={cn("grid size-6 place-items-center rounded-full text-white", acertou ? "bg-success" : "bg-destructive")}>{acertou ? <Check className="size-3.5" /> : <X className="size-3.5" />}</span>
        {acertou ? `Certo — alternativa ${q.gab}` : `Você marcou ${r.sel}. A resposta é ${q.gab}.`}
      </p>
      {!acertou && (
        <div className="mt-4">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-destructive">O que está errado na {r.sel}</h4>
          <p className="mt-1 font-serif text-[16px] leading-relaxed">{q.exp![r.sel!]}</p>
        </div>
      )}
      <div className="mt-4">
        <h4 className="text-xs font-semibold uppercase tracking-wide text-success">Por que a {q.gab} {q.incorreta ? "é a resposta" : "está certa"}</h4>
        <p className="mt-1 font-serif text-[16px] leading-relaxed">{q.exp![q.gab!]}</p>
      </div>
      <p className="mt-4 border-t border-dashed border-border-strong pt-3 text-sm"><strong className="font-semibold">Fundamento:</strong> <span className="text-muted-foreground">{q.fund}</span></p>
      {outras.length > 0 && (
        <div className="mt-3">
          <button onClick={() => setTodas(!todas)} className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-primary" aria-expanded={todas}>
            <motion.span animate={{ rotate: todas ? 90 : 0 }}><ChevronRight className="size-4" /></motion.span>
            Comentário das outras alternativas
          </button>
          <AnimatePresence initial={false}>
            {todas && (
              <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease }} className="overflow-hidden">
                {outras.map((L) => (
                  <li key={L} className="flex gap-3 pt-3">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-foreground/[0.07] text-xs font-semibold">{L}</span>
                    <p className="font-serif text-[15px] leading-relaxed">{q.exp![L]}</p>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      )}
    </motion.section>
  );
};

function notaDisc(q: Q, r: Resp) {
  let n = 0;
  q.itens!.forEach((it) => { const m = r.crit?.[it.letra] || []; it.criterios.forEach((c, i) => { if (m[i]) n += c.p; }); });
  return Math.round(n * 100) / 100;
}

function Discursiva({ q, r, setR }: { q: Q; r: Resp; setR: (p: Partial<Resp>) => void }) {
  return (
    <div className="mt-4">
      {q.itens!.map((it) => {
        const marc = r.crit?.[it.letra] || [];
        return (
          <div key={it.letra} className="mt-5 border-t border-border pt-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-[15px] font-semibold">{it.letra}) {it.pergunta}</h3>
              <span className="shrink-0 rounded-md bg-foreground/[0.06] px-2 py-0.5 text-xs tabular-nums">vale {fmt(it.valor)}</span>
            </div>
            <textarea value={r.texto?.[it.letra] || ""} readOnly={r.conf}
              onChange={(e) => setR({ texto: { ...(r.texto || {}), [it.letra]: e.target.value } })}
              placeholder="Escreva sua resposta fundamentada…"
              className="mt-3 min-h-32 w-full resize-y rounded-2xl border border-border bg-background p-3 font-serif text-[16px] leading-relaxed outline-none focus:border-primary focus:ring-2 focus:ring-primary/30" />
            <AnimatePresence initial={false}>
              {r.espelho && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={{ duration: 0.35, ease }} className="overflow-hidden">
                  <div className="mt-3 rounded-2xl border border-primary/25 bg-primary/[0.05] p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-primary">Padrão de resposta (FGV)</h4>
                    <p className="mt-1 whitespace-pre-line font-serif text-[15px] leading-relaxed">{it.resposta}</p>
                    <h4 className="mt-4 text-xs font-semibold uppercase tracking-wide text-primary">Marque o que a sua resposta contém</h4>
                    <div className="mt-2 space-y-2.5">
                      {it.criterios.map((c, i) => (
                        <div key={i} className="flex items-start justify-between gap-3">
                          <Checkbox checked={!!marc[i]} disabled={r.conf} label={c.t}
                            onCheckedChange={(v) => { const m = [...marc]; m[i] = v; setR({ crit: { ...(r.crit || {}), [it.letra]: m } }); }} />
                          <span className="shrink-0 pt-0.5 text-sm font-semibold tabular-nums text-primary">{fmt(c.p)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
      {r.espelho && (
        <div className="mt-5 flex items-center justify-between rounded-2xl border border-border bg-background p-4">
          <span className="text-sm">Sua nota{r.conf ? " (salva)" : ""}</span>
          <span className="text-2xl font-semibold tabular-nums">{fmt(notaDisc(q, r))} <span className="text-sm font-normal text-muted-foreground">de {fmt(valorMax(q))}</span></span>
        </div>
      )}
      <p className="mt-3 text-sm"><strong className="font-semibold">Fundamento:</strong> <span className="text-muted-foreground">{q.fund}</span></p>
    </div>
  );
}

/* ---------------- resultado ---------------- */
function Resultado({ sessao, onRefazer, onNovo, onRever }: { sessao: Sessao; onRefazer: (ids: string[]) => void; onNovo: () => void; onRever: (i: number) => void }) {
  const { ids, resp } = sessao;
  const feitas = ids.filter((i) => resp[i]?.conf);
  const pontos = feitas.reduce((s, i) => s + (resp[i].nota || 0), 0);
  const erros = feitas.filter((i) => (resp[i].nota || 0) < 1);
  const minutos = Math.max(1, Math.round(((sessao.fim || Date.now()) - sessao.inicio) / 60000));
  const grupos = agrupar(ids.map((i) => POR_ID[i]), "tema", (q) => (resp[q.id]?.conf ? resp[q.id].nota! : null));
  const p = feitas.length ? pct(pontos, feitas.length) : 0;

  return (
    <>
      <section className="relative overflow-hidden rounded-3xl border border-border bg-card p-5 md:p-8">
        <div className="grid-noise mask-radial-fade pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-center">
          <div className="text-6xl font-semibold tabular-nums tracking-tight text-primary md:text-7xl"><AnimatedNumber value={p} startOnView={false} />%</div>
          <div>
            <h1 className="text-xl font-semibold">{feitas.length ? `${fmt(pontos).replace(",00", "")} de ${feitas.length} respondidas` : "Nenhuma questão respondida"}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{ids.length} no simulado{ids.length - feitas.length ? `, ${ids.length - feitas.length} em branco` : ""} · cerca de {minutos} min</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {erros.length > 0 && <Button onClick={() => onRefazer(erros)}><RotateCcw className="size-4" />Refazer as {erros.length} que errei</Button>}
              <Button variant="secondary" onClick={onNovo}>Montar novo simulado</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-4 rounded-3xl border border-border bg-card p-4 md:p-6">
        <h2 className="text-lg font-semibold">Desempenho por tema e assunto</h2>
        <div className="mt-3"><Legenda vazio="em branco" /></div>
        <ul className="mt-2 divide-y divide-border">
          {grupos.map((g) => (
            <li key={g.nome} className="py-3">
              <div className="mb-1.5 flex justify-between gap-3 text-sm"><span className="font-medium">{g.nome}</span><span className="tabular-nums text-muted-foreground">{dadosG(g)}</span></div>
              <Barra g={g} />
              <div className="ml-2 mt-3 space-y-2.5 border-l border-border pl-4">
                {Object.values(g.filhos).map((f) => (
                  <div key={f.nome}>
                    <div className="mb-1 flex justify-between gap-3 text-[13px]"><span>{f.nome}</span><span className="tabular-nums text-muted-foreground">{dadosG(f)}</span></div>
                    <Barra g={f} fina />
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-4 rounded-3xl border border-border bg-card p-4 md:p-6">
        <h2 className="text-lg font-semibold">O que você errou</h2>
        {!erros.length ? <p className="mt-2 text-sm text-muted-foreground">Nenhum erro nas questões respondidas.</p> : (
          <ul className="mt-2 divide-y divide-border">
            {erros.map((i) => {
              const q = POR_ID[i], rr = resp[i], n = ids.indexOf(i);
              return (
                <li key={i} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <strong className="text-sm">Questão {n + 1} — {q.assunto}</strong>
                    <span className="text-xs text-muted-foreground">{q.tema}{q.ga ? ` · Grau A Q${q.ga}` : ""}{q.gb ? ` · Grau B Q${q.gb}` : ""}</span>
                  </div>
                  {eDisc(q) ? (
                    <p className="mt-2 text-sm text-destructive">Nota {fmt((rr.nota || 0) * valorMax(q))} de {fmt(valorMax(q))}</p>
                  ) : (
                    <>
                      <p className="mt-2 font-serif text-[15px] leading-relaxed"><span className="font-sans text-sm font-semibold text-destructive">Você marcou {rr.sel}: </span>{q.exp![rr.sel!]}</p>
                      <p className="mt-2 font-serif text-[15px] leading-relaxed"><span className="font-sans text-sm font-semibold text-success">Resposta {q.gab}: </span>{q.exp![q.gab!]}</p>
                    </>
                  )}
                  <Button variant="ghost" size="sm" className="-ml-3 mt-1" onClick={() => onRever(n)}>Rever a questão<ChevronRight className="size-3.5" /></Button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
