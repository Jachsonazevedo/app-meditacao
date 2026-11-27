/* SOMA - armazenamento local (adaptador de persistência).
   Guarda neste aparelho (localStorage) só dados não sensíveis: nome, preferências, favoritos, histórico e progresso.
   A conversa com o guia NÃO é guardada. Nada aqui é uma conta online.
   As telas não falam com este arquivo: elas usam os serviços (js/servicos.js). No futuro, um adaptador
   remoto (API) pode ocupar o lugar deste, mantendo os mesmos serviços. */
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

  var objeto = function (x) { return !!x && typeof x === 'object' && !Array.isArray(x); };
  function carregar() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(CHAVE)); } catch (e) { s = null; }
    if (!objeto(s)) s = migrarDaVersao1() || padrao();
    var p = padrao();
    /* completa campos que faltarem e conserta tipos inesperados (dados antigos ou alterados à mão) */
    Object.keys(p).forEach(function (k) {
      if (s[k] === undefined || (Array.isArray(p[k]) && !Array.isArray(s[k])) || (objeto(p[k]) && !objeto(s[k]))) s[k] = p[k];
    });
    Object.keys(p.perfil).forEach(function (k) { if (s.perfil[k] === undefined) s.perfil[k] = p.perfil[k]; });
    Object.keys(p.prefs).forEach(function (k) { if (s.prefs[k] === undefined) s.prefs[k] = p.prefs[k]; });
    if ([100, 115, 130, 150].indexOf(+s.prefs.fonte) < 0) s.prefs.fonte = 100;
    if (['claro', 'escuro', 'sistema'].indexOf(s.prefs.tema) < 0) s.prefs.tema = 'claro';
    if (typeof s.perfil.nome !== 'string') s.perfil.nome = '';
    if (typeof s.perfil.foto !== 'string' || (s.perfil.foto && s.perfil.foto.indexOf('data:image/') !== 0)) s.perfil.foto = '';
    if (!Array.isArray(s.perfil.objetivos)) s.perfil.objetivos = [];
    /* objetivos renomeados em 27/11/2026 (2.1) */
    var novos = { conhecer: 'mente', emocoes: 'equilibrio', mundo: 'aprender', possibilidades: 'proposito' };
    s.perfil.objetivos = s.perfil.objetivos.map(function (o) { return novos[o] || o; }).filter(function (o, i, l) { return l.indexOf(o) === i; });
    s.esquema = ESQUEMA;
    return s;
  }

  var S = carregar(), espera = null;
  function gravarAgora() {
    try { localStorage.setItem(CHAVE, JSON.stringify(S)); }
    catch (e) { SOMA.avisar && SOMA.avisar(SOMA.t ? SOMA.t('erro.semEspaco') : 'Não há espaço para guardar neste aparelho.'); }
  }
  function gravar() { clearTimeout(espera); espera = setTimeout(gravarAgora, 250); }
  window.addEventListener('pagehide', gravarAgora);

  SOMA.estado = {
    get: function () { return S; },
    gravar: gravar,
    gravarAgora: gravarAgora,
    limparTudo: function () {
      try { localStorage.removeItem(CHAVE); localStorage.removeItem('trilha_v1'); } catch (e) {}
      S = padrao();
    }
  };
})();
