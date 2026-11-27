/* SOMA - dados guardados neste aparelho (localStorage).
   Só dados não sensíveis: nome, preferências, favoritos, histórico e progresso.
   A conversa com o guia NÃO é guardada. Nada aqui é uma conta online. */
(function () {
  var CHAVE = SOMA.CONFIG.armazenamento.chave, ESQUEMA = SOMA.CONFIG.armazenamento.esquema;

  function padrao() {
    return {
      esquema: ESQUEMA,
      perfil: { nome: '', visitante: false, boasVindas: false, objetivos: [], foto: '', pin: '' },
      prefs: { fonte: 100, tema: 'claro' },
      favoritos: [],          /* ids */
      historico: [],          /* [{ id, quando }] mais recente primeiro */
      posicoes: {},           /* id -> segundos onde parou */
      concluidas: {},         /* id -> data da última conclusão */
      jornadas: {},           /* id -> { iniciada, concluidas: [ids], concluida } */
      listas: [],             /* [{ id, nome, itens: [ids] }] */
      misturas: [],           /* Sintonias guardadas: [{ nome, sons: { tipo: volume } }] */
      estatisticas: { segundos: 0 },
      ultima: null,
      ultimaJornada: null
    };
  }

  /* Traz o que for compatível da versão anterior (Trilha do Triunfo). Não apaga a chave antiga. */
  function migrarDaVersao1() {
    var v1; try { v1 = JSON.parse(localStorage.getItem('trilha_v1')); } catch (e) { v1 = null; }
    if (!v1) return null;
    var s = padrao(), mapa = { 'estresse-0': 'soltar-os-ombros' };
    s.perfil.nome = v1.nome || ''; s.perfil.foto = v1.foto || ''; s.perfil.pin = v1.pin || '';
    s.perfil.boasVindas = !!v1.nome;
    var tr = function (id) { return mapa[id]; };
    s.favoritos = (v1.favs || []).map(tr).filter(Boolean);
    s.listas = (v1.trilhas || []).map(function (t) {
      return { id: t.id, nome: t.nome, itens: (t.itens || []).map(tr).filter(Boolean) };
    });
    s.misturas = (v1.mixes || []).filter(function (m) { return m && m.nome && m.sons; });
    var seg = 0; Object.keys(v1.dias || {}).forEach(function (d) { seg += +v1.dias[d] || 0; });
    s.estatisticas.segundos = seg;
    return s;
  }

  function carregar() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(CHAVE)); } catch (e) { s = null; }
    if (!s) s = migrarDaVersao1() || padrao();
    var p = padrao();
    /* completa campos que faltarem (versões futuras do esquema entram aqui) */
    Object.keys(p).forEach(function (k) { if (s[k] === undefined) s[k] = p[k]; });
    Object.keys(p.perfil).forEach(function (k) { if (s.perfil[k] === undefined) s.perfil[k] = p.perfil[k]; });
    Object.keys(p.prefs).forEach(function (k) { if (s.prefs[k] === undefined) s.prefs[k] = p.prefs[k]; });
    /* objetivos renomeados em 27/11/2026 (2.1) */
    var novos = { conhecer: 'mente', emocoes: 'equilibrio', mundo: 'aprender', possibilidades: 'proposito' };
    s.perfil.objetivos = (s.perfil.objetivos || []).map(function (o) { return novos[o] || o; }).filter(function (o, i, l) { return l.indexOf(o) === i; });
    s.esquema = ESQUEMA;
    return s;
  }

  var S = carregar(), espera = null;
  function gravarAgora() {
    try { localStorage.setItem(CHAVE, JSON.stringify(S)); }
    catch (e) { SOMA.avisar && SOMA.avisar('Não há espaço para guardar neste aparelho.'); }
  }
  function gravar() { clearTimeout(espera); espera = setTimeout(gravarAgora, 250); }
  window.addEventListener('pagehide', gravarAgora);

  SOMA.estado = {
    get: function () { return S; },
    gravar: gravar,
    gravarAgora: gravarAgora,

    favorito: function (id) { return S.favoritos.indexOf(id) >= 0; },
    alternarFavorito: function (id) {
      var i = S.favoritos.indexOf(id);
      if (i >= 0) S.favoritos.splice(i, 1); else S.favoritos.unshift(id);
      gravar(); return i < 0;
    },

    registrarInicio: function (id) {
      S.historico = [{ id: id, quando: Date.now() }].concat(S.historico.filter(function (h) { return h.id !== id; })).slice(0, 60);
      S.ultima = id; gravar();
    },
    posicao: function (id) { return S.posicoes[id] || 0; },
    guardarPosicao: function (id, seg, dur) {
      if (!id) return;
      if (seg < 10 || (dur && seg > dur * 0.95)) delete S.posicoes[id]; else S.posicoes[id] = Math.floor(seg);
      gravar();
    },
    somarEscuta: function (seg) { S.estatisticas.segundos += seg; gravar(); },

    /* Conclusão: chamada pelo player quando a pessoa ouviu de fato 90% da faixa,
       ou quando ela marca a etapa como concluída na jornada. */
    concluir: function (id) {
      S.concluidas[id] = Date.now(); delete S.posicoes[id];
      Object.keys(S.jornadas).forEach(function (jid) {
        var j = SOMA.dados.jornada(jid), p = S.jornadas[jid];
        if (!j || !p || j.experiencias.indexOf(id) < 0) return;
        if (p.concluidas.indexOf(id) < 0) p.concluidas.push(id);
        if (!p.concluida && j.experiencias.every(function (e) { return p.concluidas.indexOf(e) >= 0; })) p.concluida = Date.now();
      });
      gravar();
    },
    iniciarJornada: function (jid) {
      if (!S.jornadas[jid]) S.jornadas[jid] = { iniciada: Date.now(), concluidas: [], concluida: null };
      S.ultimaJornada = jid; gravar(); return S.jornadas[jid];
    },
    progressoJornada: function (jid) { return S.jornadas[jid] || null; },

    limparTudo: function () {
      try { localStorage.removeItem(CHAVE); localStorage.removeItem('trilha_v1'); } catch (e) {}
      S = padrao();
    }
  };

  /* Acesso ao catálogo, com índices. */
  var C = SOMA.CATALOGO, porId = {}, jornadaPorId = {}, universoPorId = {}, necPorId = {};
  C.experiencias.forEach(function (e) {
    e.necessidades = e.necessidades || []; e.tags = e.tags || []; e.momentos = e.momentos || [];
    e.referencias = e.referencias || []; e.seguranca = e.seguranca || {}; e.versoes = e.versoes || [];
    e.ambientes = e.ambientes || []; if (e.duracao === undefined) e.duracao = null; if (!e.audio) e.audio = null;
    e.acesso = e.acesso || 'gratuito';   /* futuro: 'premium'. Com CONFIG.acesso.premiumAtivo = false, tudo é tratado como gratuito */
    porId[e.id] = e;
  });
  C.jornadas.forEach(function (j) { jornadaPorId[j.id] = j; });
  C.universos.forEach(function (u) { universoPorId[u.id] = u; });
  C.necessidades.forEach(function (n) { necPorId[n.id] = n; });

  SOMA.dados = {
    exp: function (id) { return porId[id] || null; },
    jornada: function (id) { return jornadaPorId[id] || null; },
    universo: function (id) { return universoPorId[id] || null; },
    necessidade: function (id) { return necPorId[id] || null; },
    todas: function () { return C.experiencias; },
    disponiveis: function () { return C.experiencias.filter(function (e) { return e.disponivel && e.audio; }); },
    /* ordena: primeiro as disponíveis */
    ordenar: function (l) { return l.slice().sort(function (a, b) { return (b.disponivel ? 1 : 0) - (a.disponivel ? 1 : 0); }); },
    doUniverso: function (u) { return SOMA.dados.ordenar(C.experiencias.filter(function (e) { return e.universo === u; })); },
    daNecessidade: function (n) { return SOMA.dados.ordenar(C.experiencias.filter(function (e) { return e.necessidades.indexOf(n) >= 0; })); },
    jornadasDe: function (u) { return C.jornadas.filter(function (j) { return j.categoria === u; }); },
    corDe: function (e) { var u = universoPorId[e.universo]; return u ? u.cor : '#48796C'; },
    normalizar: function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); },
    /* busca por título, assunto, palavras-chave, objetivo, universo e formato */
    buscar: function (q) {
      var t = SOMA.dados.normalizar(q).trim(); if (!t) return [];
      var VAZIAS = ['de', 'da', 'do', 'das', 'dos', 'em', 'no', 'na', 'nos', 'nas', 'um', 'uma', 'uns', 'umas', 'os', 'as', 'para', 'pra', 'por', 'com', 'sem',
        'que', 'qual', 'quais', 'quero', 'queria', 'gostaria', 'eu', 'me', 'meu', 'minha', 'meus', 'minhas', 'mais', 'sobre', 'como', 'algo', 'alguma', 'algum',
        'ser', 'ter', 'estou', 'esta', 'isso', 'isto', 'muito', 'pouco', 'ouvir', 'ouvi', 'agora', 'hoje', 'voce', 'tem', 'quer', 'nao', 'sim', 'ao', 'aos', 'se', 'mim'];
      var partes = t.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(function (p) { return p.length > 1 && VAZIAS.indexOf(p) < 0; });
      if (!partes.length) return [];
      var res = C.experiencias.map(function (e) {
        var u = universoPorId[e.universo] || {}, f = C.formatos[e.formato] || {};
        var nec = e.necessidades.map(function (n) { return (necPorId[n] || {}).nome; }).join(' ');
        var campo = SOMA.dados.normalizar([e.titulo, e.descricao, e.objetivo, e.tags.join(' '), u.nome, f.nome, nec].join(' '));
        var tit = SOMA.dados.normalizar(e.titulo), pts = 0;
        /* palavra inteira (ou o começo dela, para palavras com 5 letras ou mais): "sono" não acha "sonoro" */
        var tem = function (txt, p) { return txt.split(/[^a-z0-9]+/).some(function (w) { return w === p || w === p + 's' || (p.length >= 5 && w.indexOf(p) === 0); }); };
        partes.forEach(function (p) { if (tem(campo, p)) pts += 1; if (tem(tit, p)) pts += 2; });
        if (partes.length > 1 && campo.indexOf(t) >= 0) pts += 3;
        return { e: e, pts: pts + (e.disponivel ? 0.5 : 0) };
      }).filter(function (r) { return r.pts >= 1; });
      res.sort(function (a, b) { return b.pts - a.pts; });
      return res.map(function (r) { return r.e; });
    }
  };
})();
