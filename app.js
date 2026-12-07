(function(){
"use strict";

var Q = window.QUESTOES;
var POR_ID = {}; Q.forEach(function(q){ POR_ID[q.id] = q; });
var LS_PROG = "emp3.progresso.v1", LS_SESS = "emp3.sessao.v1", LS_CFG = "emp3.config.v1";
var app = document.getElementById("app");
var topoExtra = document.getElementById("topo-extra");

/* ---------- armazenamento ---------- */
function ler(k, padrao){ try{ var v = localStorage.getItem(k); return v ? JSON.parse(v) : padrao; }catch(e){ return padrao; } }
function gravar(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
function apagar(k){ try{ localStorage.removeItem(k); }catch(e){} }

var progresso = ler(LS_PROG, {});          // id -> {n, ok, last (0..1), resp, t}
var sessao = ler(LS_SESS, null);
var cfg = Object.assign({ fonte:"B", temas:[], qtd:20, aleatoria:true, discursivas:true, quais:"todas" }, ler(LS_CFG, {}));
var abaProg = "tema";
var abertos = {};

/* ---------- utilidades ---------- */
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function paragrafos(t){ return String(t).split(/\n\s*\n/).map(function(p){ return "<p>" + esc(p).replace(/\n/g,"<br>") + "</p>"; }).join(""); }
function pct(a, b){ return b ? Math.round(100 * a / b) : 0; }
function embaralhar(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function eDisc(q){ return q.tipo === "discursiva"; }
function fmtNum(n){ return (Math.round(n * 100) / 100).toFixed(2).replace(".", ","); }
function origem(q){
  var s = "";
  if (q.ga) s += '<span class="tag ga">Grau A · questão ' + q.ga + '</span> ';
  if (q.gb) s += '<span class="tag gb">Grau B · questão ' + q.gb + '</span>';
  return s;
}

var TEMAS_ORDEM = ["Nota promissória","Letra de câmbio","Duplicata","Cheque","Teoria geral dos títulos","Operações societárias","Títulos do agronegócio","Armazéns gerais","Cédulas de crédito","Cessão de crédito","Mercado financeiro"];
function ordemTema(t){ var i = TEMAS_ORDEM.indexOf(t); return i < 0 ? 99 : i; }

/* ---------- conjunto de questões por fonte ---------- */
function daFonte(f){
  var lista;
  if (f === "A") lista = Q.filter(function(q){ return q.ga; }).sort(function(a,b){ return a.ga - b.ga; });
  else if (f === "B") lista = Q.filter(function(q){ return q.gb; }).sort(function(a,b){ return a.gb - b.gb; });
  else lista = Q.filter(function(q){ return q.gb; }).sort(function(a,b){ return a.gb - b.gb; }).concat(Q.filter(function(q){ return !q.gb; }).sort(function(a,b){ return a.ga - b.ga; }));
  return lista;
}
function temDiscursiva(f){ return daFonte(f).some(eDisc); }
function poolAtual(){
  var l = daFonte(cfg.fonte);
  if (!cfg.discursivas) l = l.filter(function(q){ return !eDisc(q); });
  if (cfg.temas.length) l = l.filter(function(q){ return cfg.temas.indexOf(q.tema) >= 0; });
  if (cfg.quais === "nao") l = l.filter(function(q){ return !progresso[q.id]; });
  if (cfg.quais === "erradas") l = l.filter(function(q){ return progresso[q.id] && progresso[q.id].last < 1; });
  return l;
}

/* ---------- estatística ---------- */
function agrupar(lista, chave, resultadoDe){
  var g = {};
  lista.forEach(function(q){
    var k = q[chave]; if (!g[k]) g[k] = { nome:k, total:0, feitas:0, pontos:0, erradas:0, ids:[], filhos:{} };
    var r = resultadoDe(q);
    var alvo = [g[k]];
    if (chave === "tema"){
      var a = q.assunto; if (!g[k].filhos[a]) g[k].filhos[a] = { nome:a, total:0, feitas:0, pontos:0, erradas:0, ids:[] };
      alvo.push(g[k].filhos[a]);
    }
    alvo.forEach(function(x){
      x.total++; x.ids.push(q.id);
      if (r != null){ x.feitas++; x.pontos += r; x.erradas += (1 - r); }
    });
  });
  return g;
}
function resultadoGlobal(q){ var p = progresso[q.id]; return p ? p.last : null; }

function barra(x){
  var ok = pct(x.pontos, x.total), er = pct(x.erradas, x.total);
  return '<div class="barra" role="img" aria-label="' + ok + '% certas, ' + er + '% erradas"><b class="ok" style="width:' + ok + '%"></b><b class="er" style="width:' + er + '%"></b></div>';
}
function dados(x){
  if (!x.feitas) return "nenhuma feita · " + x.total + (x.total === 1 ? " questão" : " questões");
  return x.feitas + " de " + x.total + " feitas · " + pct(x.pontos, x.feitas) + "% de acerto";
}

/* ---------- tela inicial ---------- */
function telaInicio(){
  topoExtra.innerHTML = "";
  var pool = poolAtual();
  if (cfg.qtd > pool.length) cfg.qtd = pool.length;
  if (cfg.qtd < 1 && pool.length) cfg.qtd = Math.min(20, pool.length);
  var base = daFonte(cfg.fonte).filter(function(q){ return cfg.discursivas || !eDisc(q); });
  var temas = {};
  base.forEach(function(q){ temas[q.tema] = (temas[q.tema] || 0) + 1; });
  var nomesTemas = Object.keys(temas).sort(function(a,b){ return ordemTema(a) - ordemTema(b); });
  var contA = daFonte("A").length, contB = daFonte("B").length, contAB = daFonte("AB").length;
  var discA = daFonte("A").filter(eDisc).length;

  var h = "";
  if (sessao && !sessao.fim){
    var feitas = Object.keys(sessao.resp).filter(function(k){ return sessao.resp[k].conf; }).length;
    h += '<div class="aviso"><span>Você tem um simulado em andamento: <strong>' + feitas + ' de ' + sessao.ids.length + '</strong> respondidas.</span>' +
      '<span style="display:flex;gap:8px"><button class="btn" data-acao="continuar">Continuar simulado</button><button class="btn txt" data-acao="descartar">Descartar</button></span></div>';
  }
  h += '<h1>Revisão de Empresarial III</h1>' +
    '<p class="lead">Resolva as questões das listas de revisão e veja, a cada erro, o que está errado na alternativa que você marcou e por que a outra está certa.</p>';

  h += '<section class="bloco" style="margin-top:22px" aria-label="Montar simulado">';
  h += '<div class="passo"><div class="passo-t">Qual lista?</div><div class="listas">' +
    btnLista("A","Grau A","Unidade 3 · PDF", contA + " questões (" + discA + " discursivas)") +
    btnLista("B","Grau B","Revisão III · Word", contB + " questões objetivas") +
    btnLista("AB","Ambas","sem repetir as iguais", contAB + " questões") +
    '</div></div>';

  h += '<div class="passo"><div class="passo-t">Temas</div><div class="passo-d">Sem nenhum marcado, entram todos.</div><div class="chips">' +
    nomesTemas.map(function(t){ var on = cfg.temas.indexOf(t) >= 0; return '<button class="chip" aria-pressed="' + on + '" data-tema="' + esc(t) + '">' + esc(t) + ' <small>' + temas[t] + '</small></button>'; }).join("") +
    '</div></div>';

  h += '<div class="passo"><div class="passo-t">Quais questões?</div><div class="seg" role="group" aria-label="Quais questões">' +
    segBtn("quais","todas","Todas") + segBtn("quais","nao","Só as que ainda não fiz") + segBtn("quais","erradas","Só as que errei") + '</div>' +
    '<div class="opcoes">' +
      '<label class="opt"><input type="checkbox" id="opt-ale"' + (cfg.aleatoria ? " checked" : "") + '><span>Embaralhar a ordem das questões<small>Desmarcado, segue a numeração da lista.</small></span></label>' +
      (temDiscursiva(cfg.fonte) ? '<label class="opt"><input type="checkbox" id="opt-disc"' + (cfg.discursivas ? " checked" : "") + '><span>Incluir as 2 discursivas do Grau A<small>Você escreve a resposta e se corrige pelo espelho da FGV.</small></span></label>' : "") +
    '</div></div>';

  h += '<div class="passo"><div class="passo-t"><label for="qtd-r">Quantas questões?</label></div>';
  if (pool.length){
    h += '<div class="qtd"><input type="range" id="qtd-r" min="1" max="' + pool.length + '" value="' + cfg.qtd + '">' +
      '<input class="qtd-num" type="number" id="qtd-n" min="1" max="' + pool.length + '" value="' + cfg.qtd + '" aria-label="Número de questões">' +
      '<div class="qtd-rap">' + [5,10,20].filter(function(n){ return n < pool.length; }).map(function(n){ return '<button class="btn sec min" data-qtd="' + n + '">' + n + '</button>'; }).join("") +
      '<button class="btn sec min" data-qtd="' + pool.length + '">Todas (' + pool.length + ')</button></div></div>';
  } else {
    h += '<p class="vazio">Nenhuma questão com esses filtros. ' + (cfg.quais === "erradas" ? "Você ainda não errou nenhuma — escolha “Todas”." : cfg.quais === "nao" ? "Você já fez todas — escolha “Todas” ou “Só as que errei”." : "Mude os temas selecionados.") + '</p>';
  }
  h += '</div>';
  h += '<div class="iniciar"><button class="btn" data-acao="comecar"' + (pool.length ? "" : " disabled") + '>Começar simulado</button>' +
    '<span class="resumo">' + (pool.length ? cfg.qtd + " de " + pool.length + " questões disponíveis" : "") + '</span></div>';
  h += '</section>';

  h += painelProgresso();
  app.innerHTML = h;
}
function btnLista(v, nome, fonte, qtd){
  return '<button class="lista" aria-pressed="' + (cfg.fonte === v) + '" data-fonte="' + v + '"><span class="lista-n">' + nome + '</span><span class="lista-f">' + fonte + '</span><span class="lista-q">' + qtd + '</span></button>';
}
function segBtn(campo, v, rot){ return '<button aria-pressed="' + (cfg[campo] === v) + '" data-' + campo + '="' + v + '">' + rot + '</button>'; }

function painelProgresso(){
  var todas = Q;
  var feitas = todas.filter(function(q){ return progresso[q.id]; });
  var pontos = feitas.reduce(function(s,q){ return s + progresso[q.id].last; }, 0);
  var tent = Object.keys(progresso).reduce(function(s,k){ return s + (progresso[k].n || 0); }, 0);
  var h = '<section class="bloco" style="margin-top:18px" aria-label="Seu progresso"><div class="prog-cab"><h2>Seu progresso</h2>' +
    '<div class="seg" role="group" aria-label="Agrupar por">' +
    '<button aria-pressed="' + (abaProg === "tema") + '" data-aba="tema">Por tema</button><button aria-pressed="' + (abaProg === "assunto") + '" data-aba="assunto">Por assunto</button></div></div>';
  h += '<div class="prog-geral">' +
    '<div><div class="num">' + feitas.length + '<span style="font-size:.55em;color:var(--suave)"> / ' + todas.length + '</span></div><div class="num-l">questões já feitas</div></div>' +
    '<div><div class="num">' + (feitas.length ? pct(pontos, feitas.length) + "%" : "—") + '</div><div class="num-l">de acerto na última tentativa</div></div>' +
    '<div><div class="num">' + tent + '</div><div class="num-l">respostas no total</div></div></div>';
  h += '<div class="legenda" style="margin-bottom:6px"><span><i style="background:var(--certo)"></i>acertou</span><span><i style="background:var(--caneta)"></i>errou</span><span><i style="background:var(--linha-2)"></i>não fez</span></div>';

  var g = agrupar(todas, abaProg, resultadoGlobal);
  var nomes = Object.keys(g).sort(function(a,b){
    if (abaProg === "tema") return ordemTema(a) - ordemTema(b);
    return a.localeCompare(b, "pt");
  });
  h += '<div>';
  nomes.forEach(function(n){
    var x = g[n], k = abaProg + ":" + n;
    h += '<div class="linha-p">';
    if (abaProg === "tema"){
      h += '<button class="lp-cab" aria-expanded="' + !!abertos[k] + '" data-abrir="' + esc(k) + '"><span class="lp-nome"><span class="seta">▶</span>' + esc(n) + '</span><span class="lp-dados">' + dados(x) + '</span>' + barra(x) + '</button>';
      if (abertos[k]){
        h += '<div class="sub">';
        Object.keys(x.filhos).sort(function(a,b){ return a.localeCompare(b,"pt"); }).forEach(function(s){
          var y = x.filhos[s];
          h += '<div class="linha-p"><div class="lp-cab" style="cursor:default"><span class="lp-nome">' + esc(s) + '</span><span class="lp-dados">' + dados(y) + '</span>' + barra(y) + '</div></div>';
        });
        h += '<div class="lp-acoes"><button class="btn sec min" data-treinar="' + esc(n) + '">Treinar só este tema</button>' +
          (x.erradas > 0 ? '<button class="btn txt min" data-treinar-erros="' + esc(n) + '">Refazer as que errei</button>' : "") + '</div></div>';
      }
    } else {
      h += '<div class="lp-cab" style="cursor:default"><span class="lp-nome">' + esc(n) + '</span><span class="lp-dados">' + dados(x) + '</span>' + barra(x) + '</div>';
    }
    h += '</div>';
  });
  h += '</div>';
  if (feitas.length) h += '<div style="margin-top:14px"><button class="btn perigo min" data-acao="zerar">Apagar meu progresso</button></div>';
  h += '</section>';
  return h;
}

/* ---------- sessão ---------- */
function comecar(ids){
  sessao = { ids: ids, idx: 0, resp: {}, inicio: Date.now(), fonte: cfg.fonte };
  gravar(LS_SESS, sessao);
  telaQuestao();
}
function comecarComConfig(){
  var pool = poolAtual();
  var l = cfg.aleatoria ? embaralhar(pool) : pool.slice();
  l = l.slice(0, cfg.qtd);
  if (!cfg.aleatoria){
    var ordem = pool.map(function(q){ return q.id; });
    l.sort(function(a,b){ return ordem.indexOf(a.id) - ordem.indexOf(b.id); });
  }
  comecar(l.map(function(q){ return q.id; }));
}
function respDe(id){ if (!sessao.resp[id]) sessao.resp[id] = { sel:null, conf:false, risc:[] }; return sessao.resp[id]; }
function salvarSessao(){ gravar(LS_SESS, sessao); }

function registrar(q, nota, resp){
  var p = progresso[q.id] || { n:0, ok:0 };
  p.n++; p.ok += nota; p.last = nota; p.resp = resp; p.t = Date.now();
  progresso[q.id] = p; gravar(LS_PROG, progresso);
}

function placar(){
  var c = 0, e = 0;
  sessao.ids.forEach(function(id){
    var r = sessao.resp[id]; if (!r || !r.conf) return;
    var ok = eDisc(POR_ID[id]) ? r.nota >= .6 : r.nota >= 1;
    if (ok) c++; else e++;
  });
  return { c:c, e:e };
}
function classeMapa(id){
  var r = sessao.resp[id]; if (!r || !r.conf) return "";
  if (eDisc(POR_ID[id])) return r.nota >= .999 ? "ok" : r.nota >= .6 ? "pa" : "er";
  return r.nota >= 1 ? "ok" : "er";
}

/* ---------- tela de questão ---------- */
var ICONE_RISCAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 18 L9 6 L13 18 M6.4 14h5.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 9.5c.6-.9 1.6-1.3 2.6-1.1 1.2.3 1.8 1.3 1.6 2.5v7.1M19.2 13.2c-1.7-.4-4.3.1-4.3 2.4 0 1.6 1.6 2.4 3 1.9.8-.3 1.3-.9 1.3-.9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M2.5 12.5 Q12 10.6 21.5 12" fill="none" stroke="#B42318" stroke-width="2" stroke-linecap="round"/></svg>';

function telaQuestao(foco){
  var id = sessao.ids[sessao.idx], q = POR_ID[id], r = respDe(id);
  var pl = placar(), total = sessao.ids.length;
  var feitas = sessao.ids.filter(function(i){ return sessao.resp[i] && sessao.resp[i].conf; }).length;
  topoExtra.innerHTML = '<button class="btn sec min" data-acao="encerrar" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.55)">Encerrar e ver resultado</button>';

  var h = '<div class="q-topo"><span class="q-pos">Questão ' + (sessao.idx + 1) + ' de ' + total + '</span>' +
    '<span class="q-placar"><span>' + feitas + ' respondidas</span><span class="c">' + pl.c + ' certas</span><span class="e">' + pl.e + ' erradas</span></span></div>';
  h += '<nav class="mapa" aria-label="Ir para a questão">' + sessao.ids.map(function(i, n){
    var cl = classeMapa(i) + (n === sessao.idx ? " at" : "");
    return '<button class="' + cl + '" data-ir="' + n + '" aria-label="Questão ' + (n + 1) + '"' + (n === sessao.idx ? ' aria-current="true"' : "") + '>' + (n + 1) + '</button>';
  }).join("") + '</nav>';

  h += '<article class="cartao"><div class="c-meta">' +
    '<span><strong>' + esc(q.banca) + '</strong>' + (q.ano ? " · " + q.ano : "") + ' · ' + esc(q.prova) + '</span>' +
    '<span>' + origem(q) + '</span>' +
    '<span class="tag">' + esc(q.tema) + ' › ' + esc(q.assunto) + '</span></div><div class="c-corpo">';
  h += '<div class="enunciado">' + paragrafos(q.enunciado) + '</div>';
  if (q.incorreta) h += '<span class="incorreta-aviso">Atenção: a questão pede a alternativa INCORRETA.</span>';

  if (eDisc(q)) h += corpoDiscursiva(q, r);
  else h += corpoObjetiva(q, r);

  h += '</div></article>';
  h += '<div class="acoes-q"><button class="btn sec" data-acao="anterior"' + (sessao.idx === 0 ? " disabled" : "") + '>Anterior</button><div class="dir">';
  if (!eDisc(q) && !r.conf) h += '<button class="btn" data-acao="confirmar"' + (r.sel ? "" : " disabled") + '>Confirmar resposta</button>';
  if (eDisc(q) && !r.conf) h += (r.espelho ? '<button class="btn" data-acao="salvar-disc">Salvar minha nota</button>' : '<button class="btn" data-acao="espelho">Ver espelho de correção</button>');
  if (r.conf || eDisc(q) && r.espelho) h += sessao.idx < total - 1 ? '<button class="btn' + (r.conf ? "" : " sec") + '" data-acao="proxima">Próxima questão</button>' : '<button class="btn' + (r.conf ? "" : " sec") + '" data-acao="encerrar">Ver resultado</button>';
  else if (!eDisc(q)) h += sessao.idx < total - 1 ? '<button class="btn txt" data-acao="proxima">Pular</button>' : "";
  h += '</div></div>';
  if (!eDisc(q)) h += '<p class="dica-teclas">Atalhos: <kbd>A</kbd>–<kbd>E</kbd> marcar · <kbd>Shift</kbd>+letra riscar · <kbd>Enter</kbd> confirmar · <kbd>→</kbd> próxima</p>';
  app.innerHTML = h;
  if (foco){ var f = app.querySelector(foco); if (f) f.focus(); }
}

function corpoObjetiva(q, r){
  var letras = Object.keys(q.alt), h = '<ul class="alts">';
  letras.forEach(function(L){
    var cl = ["alt"], risc = r.risc.indexOf(L) >= 0;
    if (r.conf){ cl.push("trav"); if (L === q.gab) cl.push("certa"); else if (L === r.sel) cl.push("errada"); }
    else if (r.sel === L) cl.push("sel");
    if (risc && !(r.conf && (L === q.gab || L === r.sel))) cl.push("riscada");
    h += '<li class="' + cl.join(" ") + '" data-alt="' + L + '">' +
      '<span class="alt-letra" role="radio" tabindex="' + (r.conf ? -1 : 0) + '" aria-checked="' + (r.sel === L) + '" aria-label="Alternativa ' + L + '" data-marcar="' + L + '">' + L + '</span>' +
      '<span class="alt-txt" data-marcar="' + L + '"><span class="t">' + esc(q.alt[L]) + '</span></span>' +
      '<button class="btn-riscar" data-riscar="' + L + '" aria-pressed="' + risc + '" title="' + (risc ? "Desfazer risco" : "Riscar alternativa") + '">' + ICONE_RISCAR + '<span>' + (risc ? "Desfazer" : "Riscar") + '</span></button></li>';
  });
  h += '</ul>';
  if (r.conf) h += feedback(q, r);
  return h;
}

function feedback(q, r){
  var acertou = r.sel === q.gab;
  var h = '<section class="fb ' + (acertou ? "ok" : "er") + '" aria-live="polite">';
  if (acertou){
    h += '<p class="fb-tit">Certo — alternativa ' + q.gab + '.</p>' +
      '<div class="fb-bloco"><h4>Por que ' + q.gab + (q.incorreta ? " é a resposta" : " está correta") + '</h4><p>' + esc(q.exp[q.gab]) + '</p></div>';
  } else {
    h += '<p class="fb-tit">Você marcou ' + r.sel + '. A resposta é ' + q.gab + '.</p>' +
      '<div class="fb-bloco"><h4>O que está errado na ' + r.sel + '</h4><p>' + esc(q.exp[r.sel]) + '</p></div>' +
      '<div class="fb-bloco"><h4>Por que a ' + q.gab + (q.incorreta ? " é a resposta" : " está certa") + '</h4><p>' + esc(q.exp[q.gab]) + '</p></div>';
  }
  h += '<div class="fb-fund"><strong>Fundamento:</strong> ' + esc(q.fund) + '</div>';
  var outras = Object.keys(q.alt).filter(function(L){ return L !== q.gab && L !== r.sel; });
  if (outras.length){
    h += '<details class="todas"><summary>Ver o comentário das outras alternativas</summary><ul>' +
      outras.map(function(L){ return '<li><b>' + L + '</b><p>' + esc(q.exp[L]) + '</p></li>'; }).join("") + '</ul></details>';
  }
  return h + '</section>';
}

function corpoDiscursiva(q, r){
  r.texto = r.texto || {}; r.crit = r.crit || {};
  var h = '';
  q.itens.forEach(function(it){
    var txt = r.texto[it.letra] || "";
    h += '<div class="item-d"><h3><span>' + it.letra + ') ' + esc(it.pergunta) + '</span><small>vale ' + fmtNum(it.valor) + '</small></h3>' +
      '<textarea data-texto="' + it.letra + '" placeholder="Escreva sua resposta fundamentada…"' + (r.conf ? " readonly" : "") + '>' + esc(txt) + '</textarea>';
    if (r.espelho){
      var marc = r.crit[it.letra] || [];
      h += '<div class="espelho"><h4>Padrão de resposta (FGV)</h4><p>' + esc(it.resposta) + '</p>' +
        '<h4 style="margin-top:10px">Marque o que a sua resposta contém</h4><div class="crit">' +
        it.criterios.map(function(c, i){
          return '<label><input type="checkbox" data-crit="' + it.letra + ':' + i + '"' + (marc[i] ? " checked" : "") + (r.conf ? " disabled" : "") + '><span>' + esc(c.t) + '</span><span class="pt">' + fmtNum(c.p) + '</span></label>';
        }).join("") + '</div></div>';
    }
    h += '</div>';
  });
  if (r.espelho){
    var n = notaDisc(q, r), max = q.itens.reduce(function(s,i){ return s + i.valor; }, 0);
    h += '<p class="nota-d" id="nota-d">Sua nota: ' + fmtNum(n) + ' de ' + fmtNum(max) + (r.conf ? " — salva no seu progresso." : "") + '</p>' +
      '<div class="fb-fund" style="border-top:0;padding-top:0"><strong>Fundamento:</strong> ' + esc(q.fund) + '</div>';
  } else {
    h += '<p class="dica-teclas" style="display:block">Escreva sua resposta e depois abra o espelho para se corrigir item por item.</p>';
  }
  return h;
}
function notaDisc(q, r){
  var n = 0;
  q.itens.forEach(function(it){ var m = (r.crit && r.crit[it.letra]) || []; it.criterios.forEach(function(c, i){ if (m[i]) n += c.p; }); });
  return Math.round(n * 100) / 100;
}

/* ---------- ações da questão ---------- */
function marcar(L){
  var id = sessao.ids[sessao.idx], q = POR_ID[id], r = respDe(id);
  if (r.conf || eDisc(q)) return;
  r.sel = L;
  var i = r.risc.indexOf(L); if (i >= 0) r.risc.splice(i, 1);
  salvarSessao(); telaQuestao('[data-marcar="' + L + '"].alt-letra');
}
function riscar(L){
  var id = sessao.ids[sessao.idx], r = respDe(id);
  if (r.conf) return;
  var i = r.risc.indexOf(L);
  if (i >= 0) r.risc.splice(i, 1); else { r.risc.push(L); if (r.sel === L) r.sel = null; }
  salvarSessao(); telaQuestao('[data-riscar="' + L + '"]');
}
function confirmar(){
  var id = sessao.ids[sessao.idx], q = POR_ID[id], r = respDe(id);
  if (r.conf || !r.sel) return;
  r.conf = true; r.nota = r.sel === q.gab ? 1 : 0;
  registrar(q, r.nota, r.sel);
  salvarSessao(); telaQuestao(".fb");
  var fb = app.querySelector(".fb"); if (fb) fb.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
}
function ir(n){
  if (n < 0 || n >= sessao.ids.length) return;
  sessao.idx = n; salvarSessao(); telaQuestao(); window.scrollTo(0, 0);
}

/* ---------- resultado ---------- */
function encerrar(){
  sessao.fim = Date.now(); salvarSessao();
  telaResultado();
}
function telaResultado(){
  topoExtra.innerHTML = "";
  var ids = sessao.ids, resp = sessao.resp;
  var feitas = ids.filter(function(i){ return resp[i] && resp[i].conf; });
  var pontos = feitas.reduce(function(s,i){ return s + resp[i].nota; }, 0);
  var lista = ids.map(function(i){ return POR_ID[i]; });
  var resSess = function(q){ var r = resp[q.id]; return r && r.conf ? r.nota : null; };
  var min = Math.max(1, Math.round((sessao.fim - sessao.inicio) / 60000));

  var h = '<section class="bloco"><div class="res-topo"><div class="res-num">' + pct(pontos, feitas.length || 1) + '%<br><small>de acerto</small></div><div>' +
    '<h1 style="font-size:1.6rem">' + (feitas.length ? fmtNum(pontos) + " de " + feitas.length + " respondidas" : "Nenhuma questão respondida") + '</h1>' +
    '<p class="lead" style="margin-top:6px">' + ids.length + ' questões no simulado' + (ids.length - feitas.length ? ", " + (ids.length - feitas.length) + " em branco" : "") + ' · cerca de ' + min + ' min.</p>' +
    '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">' +
    (feitas.some(function(i){ return resp[i].nota < 1; }) ? '<button class="btn" data-acao="refazer-erros">Refazer só as que errei</button>' : "") +
    '<button class="btn sec" data-acao="novo">Montar novo simulado</button></div></div></div></section>';

  var g = agrupar(lista, "tema", resSess);
  h += '<section class="bloco"><h2 style="margin-bottom:10px">Desempenho neste simulado</h2><div class="legenda" style="margin-bottom:6px"><span><i style="background:var(--certo)"></i>acertou</span><span><i style="background:var(--caneta)"></i>errou</span><span><i style="background:var(--linha-2)"></i>em branco</span></div>';
  Object.keys(g).sort(function(a,b){ return ordemTema(a) - ordemTema(b); }).forEach(function(n){
    var x = g[n];
    h += '<div class="linha-p"><div class="lp-cab" style="cursor:default"><span class="lp-nome">' + esc(n) + '</span><span class="lp-dados">' + dados(x) + '</span>' + barra(x) + '</div><div class="sub">';
    Object.keys(x.filhos).sort(function(a,b){ return a.localeCompare(b,"pt"); }).forEach(function(s){
      var y = x.filhos[s];
      h += '<div class="linha-p"><div class="lp-cab" style="cursor:default"><span class="lp-nome">' + esc(s) + '</span><span class="lp-dados">' + dados(y) + '</span>' + barra(y) + '</div></div>';
    });
    h += '</div></div>';
  });
  h += '</section>';

  var erros = feitas.filter(function(i){ return resp[i].nota < 1; });
  h += '<section class="bloco"><h2 style="margin-bottom:6px">O que você errou</h2>';
  if (!erros.length) h += '<p class="vazio">Nenhum erro nas questões respondidas.</p>';
  else {
    h += '<ul class="erros">' + erros.map(function(i){
      var q = POR_ID[i], r = resp[i], n = ids.indexOf(i) + 1;
      var corpo;
      if (eDisc(q)) corpo = '<p class="marcou">Nota ' + fmtNum(r.nota * q.itens.reduce(function(s,it){ return s + it.valor; },0)) + ' de ' + fmtNum(q.itens.reduce(function(s,it){ return s + it.valor; },0)) + '</p><p>' + esc(q.fund) + '</p>';
      else corpo = '<p><span class="marcou">Você marcou ' + r.sel + ':</span> ' + esc(q.exp[r.sel]) + '</p><p><span class="certa">Resposta ' + q.gab + ':</span> ' + esc(q.exp[q.gab]) + '</p>';
      return '<li><div class="e-cab"><strong>Questão ' + n + ' — ' + esc(q.assunto) + '</strong><span>' + esc(q.tema) + ' · ' + origem(q) + '</span></div>' + corpo +
        '<button class="btn txt min" data-rever="' + (n - 1) + '">Rever a questão</button></li>';
    }).join("") + '</ul>';
  }
  h += '</section>';
  app.innerHTML = h;
  window.scrollTo(0, 0);
}

/* ---------- eventos ---------- */
app.addEventListener("click", function(ev){
  var t = ev.target.closest("[data-fonte],[data-tema],[data-quais],[data-qtd],[data-aba],[data-abrir],[data-treinar],[data-treinar-erros],[data-acao],[data-marcar],[data-riscar],[data-ir],[data-rever]");
  if (!t) return;
  var d = t.dataset;
  if (d.fonte){ cfg.fonte = d.fonte; cfg.temas = []; salvarCfg(); telaInicio(); return; }
  if (d.tema){ var i = cfg.temas.indexOf(d.tema); if (i >= 0) cfg.temas.splice(i,1); else cfg.temas.push(d.tema); salvarCfg(); telaInicio(); return; }
  if (d.quais){ cfg.quais = d.quais; salvarCfg(); telaInicio(); return; }
  if (d.qtd){ cfg.qtd = +d.qtd; salvarCfg(); telaInicio(); return; }
  if (d.aba){ abaProg = d.aba; telaInicio(); return; }
  if (d.abrir){ abertos[d.abrir] = !abertos[d.abrir]; telaInicio(); var b = app.querySelector('[data-abrir="' + CSS.escape(d.abrir) + '"]'); if (b) b.focus(); return; }
  if (d.treinar){ comecar(embaralhar(Q.filter(function(q){ return q.tema === d.treinar; })).map(function(q){ return q.id; })); return; }
  if (d.treinarErros){ comecar(Q.filter(function(q){ return q.tema === d.treinarErros && progresso[q.id] && progresso[q.id].last < 1; }).map(function(q){ return q.id; })); return; }
  if (d.riscar){ riscar(d.riscar); return; }
  if (d.marcar){ marcar(d.marcar); return; }
  if (d.ir){ ir(+d.ir); return; }
  if (d.rever){ sessao.fim = null; ir(+d.rever); return; }
  switch (d.acao){
    case "comecar": comecarComConfig(); break;
    case "continuar": telaQuestao(); break;
    case "descartar": sessao = null; apagar(LS_SESS); telaInicio(); break;
    case "confirmar": confirmar(); break;
    case "anterior": ir(sessao.idx - 1); break;
    case "proxima": ir(sessao.idx + 1); break;
    case "encerrar": encerrar(); break;
    case "novo": sessao = null; apagar(LS_SESS); telaInicio(); window.scrollTo(0,0); break;
    case "refazer-erros":
      var e = sessao.ids.filter(function(i){ return sessao.resp[i] && sessao.resp[i].conf && sessao.resp[i].nota < 1; });
      comecar(e); break;
    case "espelho": var r = respDe(sessao.ids[sessao.idx]); r.espelho = true; salvarSessao(); telaQuestao(".espelho"); break;
    case "salvar-disc":
      var q = POR_ID[sessao.ids[sessao.idx]], rr = respDe(q.id), max = q.itens.reduce(function(s,i){ return s + i.valor; }, 0);
      rr.conf = true; rr.nota = Math.round(1000 * notaDisc(q, rr) / max) / 1000;
      registrar(q, rr.nota, "discursiva"); salvarSessao(); telaQuestao("#nota-d"); break;
    case "zerar":
      if (confirm("Apagar todo o seu progresso salvo neste navegador?")){ progresso = {}; apagar(LS_PROG); telaInicio(); }
      break;
  }
});
document.querySelector(".marca").addEventListener("click", function(ev){
  ev.preventDefault();
  telaInicio();
  window.scrollTo(0,0);
});
topoExtra.addEventListener("click", function(ev){ var t = ev.target.closest('[data-acao="encerrar"]'); if (t) encerrar(); });

app.addEventListener("contextmenu", function(ev){
  var li = ev.target.closest(".alt"); if (!li || li.classList.contains("trav")) return;
  ev.preventDefault(); riscar(li.dataset.alt);
});
app.addEventListener("input", function(ev){
  var t = ev.target;
  if (t.id === "qtd-r" || t.id === "qtd-n"){
    var max = +t.max, v = Math.max(1, Math.min(max, +t.value || 1));
    cfg.qtd = v; salvarCfg();
    var o = document.getElementById(t.id === "qtd-r" ? "qtd-n" : "qtd-r"); if (o) o.value = v;
    var rs = app.querySelector(".iniciar .resumo"); if (rs) rs.textContent = v + " de " + max + " questões disponíveis";
    return;
  }
  if (t.dataset.texto){ var r = respDe(sessao.ids[sessao.idx]); r.texto = r.texto || {}; r.texto[t.dataset.texto] = t.value; salvarSessao(); }
});
app.addEventListener("change", function(ev){
  var t = ev.target;
  if (t.id === "opt-ale"){ cfg.aleatoria = t.checked; salvarCfg(); }
  if (t.id === "opt-disc"){ cfg.discursivas = t.checked; salvarCfg(); telaInicio(); }
  if (t.id === "qtd-n"){ telaInicio(); }
  if (t.dataset.crit){
    var p = t.dataset.crit.split(":"), r = respDe(sessao.ids[sessao.idx]);
    r.crit = r.crit || {}; r.crit[p[0]] = r.crit[p[0]] || []; r.crit[p[0]][+p[1]] = t.checked; salvarSessao();
    var q = POR_ID[sessao.ids[sessao.idx]], max = q.itens.reduce(function(s,i){ return s + i.valor; }, 0);
    var nd = document.getElementById("nota-d"); if (nd) nd.textContent = "Sua nota: " + fmtNum(notaDisc(q, r)) + " de " + fmtNum(max);
  }
});
document.addEventListener("keydown", function(ev){
  if (!sessao || !app.querySelector(".cartao")) return;
  var tag = (ev.target.tagName || "").toLowerCase();
  if (tag === "textarea" || tag === "input") return;
  if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
  var q = POR_ID[sessao.ids[sessao.idx]], r = respDe(q.id);
  var k = ev.key;
  if (/^[a-eA-E]$/.test(k) && !eDisc(q) && q.alt[k.toUpperCase()]){
    ev.preventDefault();
    if (ev.shiftKey) riscar(k.toUpperCase()); else marcar(k.toUpperCase());
    return;
  }
  if (k === "Enter" && !eDisc(q) && !r.conf && r.sel && !ev.target.closest("button")){ ev.preventDefault(); confirmar(); return; }
  if (k === "ArrowRight"){ ev.preventDefault(); ir(sessao.idx + 1); return; }
  if (k === "ArrowLeft"){ ev.preventDefault(); ir(sessao.idx - 1); return; }
  if (k === " " && ev.target.classList.contains("alt-letra")){ ev.preventDefault(); marcar(ev.target.dataset.marcar); }
});
function salvarCfg(){ gravar(LS_CFG, cfg); }

/* início */
telaInicio();
})();
