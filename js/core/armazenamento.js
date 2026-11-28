/* Core - armazenamento local (adaptador de persistência).
   Guarda neste aparelho (localStorage) só dados não sensíveis: nome, preferências, favoritos, histórico, progresso.
   O Meu Manual tem guarda separada e só é gravado se a pessoa pedir (js/method/manual.js).
   Nunca guardar aqui: senha, telefone verificado, dados de pagamento, conversa com o guia.
   As telas não falam com este arquivo: usam os serviços. No futuro, um adaptador remoto ocupa este lugar. */
(function () {
  var CHAVE = SOMA.CONFIG.armazenamento.chave, ESQUEMA = SOMA.CONFIG.armazenamento.esquema;

  function padrao() {
    return {
      esquema: ESQUEMA,
      sessao: { ativa: false, desde: null },          /* "entrou" neste aparelho; Sair encerra sem apagar o perfil */
      perfil: { id: '', nome: '', visitante: true, boasVindas: false, objetivos: [], interesses: [], foto: '', pin: '', criadoEm: null },
      prefs: { fonte: 100, tema: 'escuro', ajudaSonora: true, idioma: 'pt-BR', velocidade: 1, autoProxima: true, manualNoAparelho: false },
      favoritos: [], historico: [], posicoes: {}, concluidas: {}, jornadas: {}, listas: [], misturas: [],
      estatisticas: { segundos: 0 },
      origem: null,                                     /* de onde a pessoa chegou (link de campanha ou indicação), sem dados pessoais */
      ultima: null, ultimaJornada: null
    };
  }

  /* Traz o que for compatível da versão 1 (Trilha do Triunfo). Não apaga a chave antiga. */
  function migrarDaVersao1() {
    var v1; try { v1 = JSON.parse(localStorage.getItem('trilha_v1')); } catch (e) { v1 = null; }
    if (!v1) return null;
    var s = padrao(), mapa = { 'estresse-0': 'soltar-os-ombros' }, tr = function (id) { return mapa[id]; };
    s.perfil.nome = v1.nome || ''; s.perfil.foto = v1.foto || ''; s.perfil.pin = v1.pin || ''; s.perfil.boasVindas = !!v1.nome;
    s.favoritos = (v1.favs || []).map(tr).filter(Boolean);
    s.listas = (v1.trilhas || []).map(function (t) { return { id: t.id, nome: t.nome, itens: (t.itens || []).map(tr).filter(Boolean) }; });
    s.misturas = (v1.mixes || []).filter(function (m) { return m && m.nome && m.sons; });
    var seg = 0; Object.keys(v1.dias || {}).forEach(function (d) { seg += +v1.dias[d] || 0; }); s.estatisticas.segundos = seg;
    return s;
  }

  function novoId() {
    try { if (crypto.randomUUID) return crypto.randomUUID(); } catch (e) {}
    var b = new Uint8Array(16); try { crypto.getRandomValues(b); } catch (e) { for (var i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256); }
    b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    var h = Array.prototype.map.call(b, function (x) { return (x + 256).toString(16).slice(1); }).join('');
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
  }

  var objeto = function (x) { return !!x && typeof x === 'object' && !Array.isArray(x); };
  function carregar() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(CHAVE)); } catch (e) { s = null; }
    if (!objeto(s)) s = migrarDaVersao1() || padrao();
    var antes = +s.esquema || 1, p = padrao();
    Object.keys(p).forEach(function (k) {
      if (s[k] === undefined || (Array.isArray(p[k]) && !Array.isArray(s[k])) || (objeto(p[k]) && !objeto(s[k]))) s[k] = p[k];
    });
    ['perfil', 'prefs', 'sessao'].forEach(function (g) { Object.keys(p[g]).forEach(function (k) { if (s[g][k] === undefined) s[g][k] = p[g][k]; }); });
    /* consertos de tipos (dados antigos ou alterados à mão) */
    if ([100, 115, 130, 150].indexOf(+s.prefs.fonte) < 0) s.prefs.fonte = 100;
    if (['claro', 'escuro', 'sistema'].indexOf(s.prefs.tema) < 0) s.prefs.tema = 'claro';
    if ([0.75, 1, 1.25, 1.5, 2].indexOf(+s.prefs.velocidade) < 0) s.prefs.velocidade = 1;
    s.prefs.ajudaSonora = s.prefs.ajudaSonora !== false; s.prefs.autoProxima = s.prefs.autoProxima !== false; s.prefs.manualNoAparelho = s.prefs.manualNoAparelho === true;
    if (typeof s.perfil.nome !== 'string') s.perfil.nome = '';
    if (typeof s.perfil.foto !== 'string' || (s.perfil.foto && s.perfil.foto.indexOf('data:image/') !== 0)) s.perfil.foto = '';
    if (!Array.isArray(s.perfil.objetivos)) s.perfil.objetivos = [];
    if (!Array.isArray(s.perfil.interesses)) s.perfil.interesses = [];
    s.perfil.interesses = s.perfil.interesses.filter(function (x) { return typeof x === 'string'; }).slice(0, 40);
    var novos = { conhecer: 'mente', emocoes: 'equilibrio', mundo: 'aprender', possibilidades: 'proposito' };
    s.perfil.objetivos = s.perfil.objetivos.map(function (o) { return novos[o] || o; }).filter(function (o, i, l) { return typeof o === 'string' && l.indexOf(o) === i; });
    if (typeof s.perfil.id !== 'string' || !/^[0-9a-f-]{36}$/.test(s.perfil.id)) s.perfil.id = novoId();
    /* esquema 2 -> 3: quem já tinha passado pela entrada continua "dentro" */
    if (antes < 3) { s.sessao = { ativa: !!s.perfil.boasVindas, desde: s.perfil.boasVindas ? Date.now() : null }; s.perfil.visitante = true; }
    s.sessao.ativa = s.sessao.ativa === true;
    s.esquema = ESQUEMA;
    return s;
  }

  var S = carregar(), espera = null;
  function gravarAgora() {
    clearTimeout(espera);
    try { localStorage.setItem(CHAVE, JSON.stringify(S)); }
    catch (e) { SOMA.avisar && SOMA.avisar(SOMA.t('erro.semEspaco')); }
  }
  function gravar() { clearTimeout(espera); espera = setTimeout(gravarAgora, 250); }
  window.addEventListener('pagehide', gravarAgora);

  SOMA.estado = {
    get: function () { return S; },
    gravar: gravar,
    gravarAgora: gravarAgora,
    novoId: novoId,
    padrao: padrao,
    limparTudo: function () {
      try { localStorage.removeItem(CHAVE); localStorage.removeItem('trilha_v1'); localStorage.removeItem('soma.manual'); localStorage.removeItem('soma.metricas'); } catch (e) {}
      S = padrao(); S.perfil.id = novoId();
    }
  };
})();
