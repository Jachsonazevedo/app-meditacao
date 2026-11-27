/* SOMA - controle do app: rotas (#/...), navegação, player, mini player, folhas, ações e preferências.
   Lê e altera dados só pelos serviços (js/servicos.js). */
(function () {
  var SV = SOMA.servicos, D = SV.catalogo, U = SOMA.ui.util, P = SOMA.player, T = SOMA.telas, esc = U.esc, tx = SOMA.t;
  var ic = function (n, t, r) { return SOMA.icone(n, { tamanho: t || 24, rotulo: r }); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var conteudo = $('#conteudo'), nav = $('#navegacao'), mini = $('#mini'), playerEl = $('#player'), folhaEl = $('#folha'), avisoEl = $('#aviso');

  var INICIAL = 'Olá! Estou aqui para ajudar você a descobrir novos conhecimentos e encontrar experiências para o seu momento de vida. O que você gostaria de desenvolver hoje?';
  SOMA.ui.busca = { q: '', dur: '', paginas: 1 };
  SOMA.ui.filtroUniverso = {};
  SOMA.ui.conversa = { mensagens: [{ de: 'guia', texto: INICIAL }], opcoes: SOMA.guia.SUGESTOES.slice() };
  SOMA.ui.mix = { sel: {}, sons: {} };
  SOMA.ui.resp = { tipo: 'leve', min: 3, on: false, pausado: false, tambor: true, voz: false, vib: false, i: 0, rest: 0, total: 0 };
  SOMA.ui.abaAtual = 'inicio';
  SOMA.ui.momento = { min: 0 };

  /* ---------------- avisos curtos (lidos pelo leitor de tela) ---------------- */
  var tAviso;
  SOMA.avisar = function (msg) {
    /* dentro de uma janela aberta (player ou folha), o aviso precisa estar nela para aparecer por cima */
    var dono = folhaEl.open ? folhaEl : playerEl.open ? playerEl : document.body;
    if (avisoEl.parentNode !== dono) dono.appendChild(avisoEl);
    avisoEl.classList.remove('on'); avisoEl.textContent = '';
    setTimeout(function () { avisoEl.textContent = msg; avisoEl.classList.add('on'); }, 40);
    clearTimeout(tAviso); tAviso = setTimeout(function () { avisoEl.classList.remove('on'); }, 4500);
  };

  /* ---------------- preferências: tamanho do texto e modo de cores ---------------- */
  var mqEscuro = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function aplicarPrefs() {
    var p = SV.preferencias.obter(), html = document.documentElement;
    html.style.fontSize = p.fonte + '%'; html.setAttribute('data-fonte', p.fonte);
    var tema = p.tema === 'sistema' ? (mqEscuro && mqEscuro.matches ? 'escuro' : 'claro') : p.tema;
    html.setAttribute('data-tema', tema);
    var m = $('meta[name=theme-color]'); if (m) m.setAttribute('content', tema === 'escuro' ? '#101F28' : '#132F29');
    try { localStorage.setItem('soma.aparencia', JSON.stringify({ fonte: p.fonte, tema: tema })); } catch (e) {}
  }
  if (mqEscuro && mqEscuro.addEventListener) mqEscuro.addEventListener('change', aplicarPrefs);

  /* ---------------- navegação inferior (ou lateral, no computador) ---------------- */
  var ABAS = [['inicio', tx('nav.inicio'), 'house', '#/inicio'], ['explorar', tx('nav.explorar'), 'compass', '#/explorar'], ['guia', tx('nav.guia'), 'headphones', '#/guia'], ['espaco', tx('nav.espaco'), 'user-round', '#/espaco']];
  function pintarNav(aba) {
    nav.innerHTML = '<div class="nav-logo">' + U.logo() + '</div><ul>' + ABAS.map(function (a) {
      return '<li><a class="aba" href="' + a[3] + '"' + (aba === a[0] ? ' aria-current="page"' : '') + '>' + ic(a[2], 26) + '<span>' + a[1] + '</span></a></li>';
    }).join('') + '</ul>';
  }

  /* ---------------- rotas ---------------- */
  /* o endereço vem de fora (link, digitação): partes malformadas viram texto vazio, e só passam letras, números e hífens */
  function parte(t) { try { t = decodeURIComponent(t); } catch (e) { t = ''; } return /^[A-Za-z0-9_-]{1,80}$/.test(t) ? t : ''; }
  function rota(h) { var x = (h || location.hash).replace(/^#\/?/, '').split('?')[0].split('/'); return { nome: parte(x[0] || 'inicio') || 'nao-encontrado', p: x.slice(1, 4).map(parte) }; }
  var pilha = [], rolagens = {}, ultimaTela = '#/inicio', primeiraVez = true;
  var TELAS = {
    inicio: function () { return T.inicio(); }, explorar: function () { return T.explorar(); },
    universo: function (p) { return T.universo(p[0]); }, necessidade: function (p) { return T.necessidade(p[0]); }, area: function (p) { return T.area(p[0]); },
    experiencia: function (p) { return T.experiencia(p[0]); }, jornada: function (p) { return T.jornada(p[0]); },
    guia: function () { return T.guia(); }, espaco: function (p) { return T.espaco(p[0]); }, lista: function (p) { return T.lista(p[0]); },
    sintonias: function () { return T.sintonias(); }, respirar: function () { return T.respirar(); }, 'boas-vindas': function (p) { return T.boasVindas(p[0]); }
  };

  function pintarTela(opcoes) {
    opcoes = opcoes || {};
    var r = rota(ultimaTela), t;
    try { t = (Object.prototype.hasOwnProperty.call(TELAS, r.nome) ? TELAS[r.nome] : T.naoEncontrado)(r.p); }
    catch (e) {
      /* uma tela com problema não pode derrubar o app: registra o fato técnico e mostra uma saída simples */
      SV.eventos.registrar('erro-tela', { tela: r.nome, mensagem: String(e && e.message).slice(0, 160) }); if (window.console) console.error(e);
      t = { html: U.barra() + '<div class="pagina">' + U.vazio('circle-help', tx('erro.telaTitulo'), tx('erro.telaTexto'), '<a class="botao botao-primario" href="#/inicio">' + tx('erro.paginaBotao') + '</a>', true) + '</div>', aba: null, titulo: tx('erro.telaTitulo') };
    }
    if (t.aba) SOMA.ui.abaAtual = t.aba;
    conteudo.innerHTML = t.html;
    conteudo.className = t.classe || '';
    document.body.classList.toggle('sem-nav', !!t.semNav);
    document.title = (t.titulo && r.nome !== 'inicio' ? t.titulo + ' · ' : '') + SOMA.CONFIG.marca.nomeExibicao + ' · ' + SOMA.CONFIG.marca.slogan;
    pintarNav(t.aba || SOMA.ui.abaAtual);
    depoisDe(r);
    if (opcoes.manterRolagem) return;
    if (opcoes.voltando && rolagens[ultimaTela] != null) window.scrollTo(0, rolagens[ultimaTela]);
    else window.scrollTo(0, 0);
    if (!opcoes.inicial && !opcoes.voltando) {
      var alvo = conteudo.querySelector('[data-foco]') || conteudo.querySelector('h1');
      if (alvo) { alvo.setAttribute('tabindex', '-1'); alvo.focus({ preventScroll: true }); }
    }
  }
  function repintar() { rolagens[ultimaTela] = window.scrollY; pintarTela({ manterRolagem: true }); window.scrollTo(0, rolagens[ultimaTela]); }

  function aoMudarRota() {
    var h = location.hash || '#/inicio', r = rota(h), s = SV.retrato();
    var voltando = pilha.length > 1 && pilha[pilha.length - 2] === h;
    if (voltando) pilha.pop(); else if (pilha[pilha.length - 1] !== h) pilha.push(h);

    if (r.nome === 'ouvindo') {
      if (!P.estado().exp) { location.replace(ultimaTela); return; }
      if (primeiraVez) pintarTela({ inicial: true });
      abrirPlayer(); primeiraVez = false; return;
    }
    if (playerEl.open) playerEl.close();
    if (!s.perfil.boasVindas && r.nome !== 'boas-vindas' && r.nome !== 'experiencia') { location.replace('#/boas-vindas'); return; }
    if (r.nome !== 'respirar' && SOMA.ui.resp.on) respEncerrar(false);
    if (ultimaTela !== h) rolagens[ultimaTela] = window.scrollY;
    ultimaTela = h;
    pintarTela({ inicial: primeiraVez, voltando: voltando });
    primeiraVez = false;
  }
  function voltar() {
    if (pilha.length > 1) history.back();
    else { var r = rota(ultimaTela); location.hash = r.nome === 'experiencia' || r.nome === 'universo' || r.nome === 'sintonias' || r.nome === 'area' ? '#/explorar' : r.nome === 'lista' ? '#/espaco/listas' : '#/inicio'; }
  }

  /* ações depois de desenhar cada tela */
  function depoisDe(r) {
    if (r.nome === 'guia') {
      rolarConversa(false);
      if (SOMA.ui.ouvirAoAbrir) { SOMA.ui.ouvirAoAbrir = false; ouvirVoz(); }
    }
    if (r.nome === 'experiencia') atualizarBotaoBaixar(r.p[0]);
    if (r.nome === 'espaco' && r.p[0] === 'ajuda' && convite) { var b = $('#botao-instalar'); if (b) b.hidden = false; }
  }

  /* ---------------- player completo ---------------- */
  var ultimoExp = null, arrastando = false;
  function textoTempo(s) { s = Math.floor(s || 0); var m = Math.floor(s / 60), x = s % 60; return (m ? m + (m === 1 ? ' minuto' : ' minutos') : '') + (m && x ? ' e ' : '') + (x || !m ? x + ' segundos' : ''); }
  function montarPlayer(e) {
    var u = D.universo(e.universo) || {}, fav = SV.favoritos.tem(e.id);
    playerEl.innerHTML = '<div class="player-int"><header class="player-cab"><button class="botao-icone" data-acao="p-minimizar" aria-label="Minimizar o player">' + ic('chevron-down', 28) + '</button>' +
      '<span class="player-cat">' + esc(u.nome || '') + '</span><span class="esp48"></span></header>' +
      '<div class="player-capa">' + U.capaExp(e, 'capa-player') + '</div>' +
      '<h2 class="player-tit" id="player-tit">' + esc(e.titulo) + '</h2><p class="player-sub">' + esc(e.narrador ? 'Narração: ' + e.narrador : (e.creditos || '').split('.')[0]) + '</p>' +
      '<div class="player-barra"><input type="range" id="p-barra" min="0" max="' + Math.round(e.duracao || 0) + '" step="1" value="0" aria-label="Posição na faixa">' +
      '<div class="player-tempos"><span id="p-agora">00:00</span><span id="p-total">' + U.mmss(e.duracao) + '</span></div></div>' +
      '<p class="player-erro" id="p-erro" role="alert"></p>' +
      '<div class="player-controles"><button class="botao-ctl" data-acao="p-voltar15" aria-label="Voltar 15 segundos">' + ic('rotate-ccw', 30) + '<span>15</span></button>' +
      '<button class="botao-play" id="p-play" data-acao="p-alternar" aria-label="Reproduzir"></button>' +
      '<button class="botao-ctl" data-acao="p-avancar15" aria-label="Avançar 15 segundos">' + ic('rotate-cw', 30) + '<span>15</span></button></div>' +
      '<div class="player-extras">' +
      '<button class="extra" data-acao="p-favorito" id="p-fav" aria-pressed="' + fav + '">' + SOMA.icone('heart', { tamanho: 24 }) + '<span>' + (fav ? 'Favorito' : 'Favoritar') + '</span></button>' +
      '<button class="extra" data-acao="p-velocidade" id="p-vel">' + ic('gauge') + '<span>1x</span></button>' +
      '<button class="extra" data-acao="p-timer" id="p-tim">' + ic('timer') + '<span>Temporizador</span></button>' +
      '<button class="extra" data-acao="p-repetir" id="p-rep" aria-pressed="false">' + ic('repeat') + '<span>Repetir</span></button>' +
      (e.transcricao ? '<button class="extra" data-acao="p-transcricao">' + ic('file-text') + '<span>Transcrição</span></button>' : '') +
      '</div><p class="player-timer" id="p-timer-txt" aria-live="polite"></p></div>';
    var barra = $('#p-barra');
    barra.addEventListener('input', function () { arrastando = true; $('#p-agora').textContent = U.mmss(barra.value); });
    barra.addEventListener('change', function () { arrastando = false; P.irPara(+barra.value); });
  }
  function abrirPlayer() {
    var st = P.estado(); if (!st.exp) return;
    if (ultimoExp !== st.exp.id || !playerEl.firstChild) { montarPlayer(st.exp); ultimoExp = st.exp.id; atualizar(st); }
    if (!playerEl.open) { try { playerEl.showModal(); } catch (e) { playerEl.setAttribute('open', ''); } }
    var b = $('#p-play'); if (b) b.focus({ preventScroll: true });
  }
  function abrirPlayerRota() { if (rota().nome !== 'ouvindo') location.hash = '#/ouvindo'; else abrirPlayer(); }
  function minimizar() {
    if (rota().nome === 'ouvindo') { if (pilha.length > 1) history.back(); else location.replace(ultimaTela); }
    else if (playerEl.open) playerEl.close();
  }
  playerEl.addEventListener('cancel', function (ev) { ev.preventDefault(); minimizar(); });

  function atualizar(st) {
    var e = st.exp;
    /* mini player */
    if (!e) { mini.hidden = true; document.body.classList.remove('com-mini'); ultimoExp = null; if (playerEl.open) minimizar(); return; }
    if (mini.dataset.id !== e.id) {
      mini.dataset.id = e.id;
      mini.innerHTML = '<button class="mini-abrir" data-acao="abrir-player" aria-label="Abrir o player: ' + esc(e.titulo) + '">' + U.capaExp(e, 'capa-44') +
        '<span class="mini-txt"><span class="mini-tit">' + esc(e.titulo) + '</span><span class="mini-sub">' + esc((D.universo(e.universo) || {}).nome || '') + '</span></span></button>' +
        '<button class="botao-icone" data-acao="p-alternar" id="mini-play"></button><button class="botao-icone" data-acao="p-fechar" aria-label="Fechar o player">' + ic('x') + '</button>' +
        '<div class="mini-prog" aria-hidden="true"><i id="mini-i"></i></div>';
    }
    mini.hidden = false; document.body.classList.add('com-mini');
    var mp = $('#mini-play'); mp.innerHTML = ic(st.tocando ? 'pause' : 'play'); mp.setAttribute('aria-label', st.tocando ? 'Pausar' : 'Reproduzir');
    var mi = $('#mini-i'); if (mi) mi.style.width = (st.duracao ? Math.min(100, st.tempo / st.duracao * 100) : 0) + '%';
    /* player completo */
    if (ultimoExp !== e.id && playerEl.open) { montarPlayer(e); ultimoExp = e.id; }
    if (!$('#p-play')) return;
    var b = $('#p-play');
    b.innerHTML = st.carregando && !st.erro ? '<span class="girando" aria-hidden="true"></span>' : ic(st.tocando ? 'pause' : 'play', 36);
    b.setAttribute('aria-label', st.carregando ? 'Carregando' : st.tocando ? 'Pausar' : 'Reproduzir');
    var barra = $('#p-barra'); barra.max = Math.round(st.duracao || 0);
    if (!arrastando) { barra.value = Math.floor(st.tempo); $('#p-agora').textContent = U.mmss(st.tempo); }
    barra.setAttribute('aria-valuetext', textoTempo(st.tempo) + ' de ' + textoTempo(st.duracao));
    $('#p-total').textContent = U.mmss(st.duracao);
    $('#p-erro').textContent = st.erro || '';
    $('#p-vel span').textContent = String(st.velocidade).replace('.', ',') + 'x';
    $('#p-vel').setAttribute('aria-label', 'Velocidade: ' + String(st.velocidade).replace('.', ',') + ' vezes');
    var rep = $('#p-rep'); rep.setAttribute('aria-pressed', st.repetir);
    var tt = $('#p-timer-txt'), tim = $('#p-tim');
    if (st.timer === 'fim') { tt.textContent = 'O som para ao terminar esta experiência.'; tim.setAttribute('aria-pressed', 'true'); }
    else if (st.timer > 0) { tt.textContent = 'O som para em ' + U.mmss(st.timer) + '.'; tim.setAttribute('aria-pressed', 'true'); }
    else { tt.textContent = ''; tim.setAttribute('aria-pressed', 'false'); }
  }
  P.ouvir(atualizar);
  SOMA.aoConcluir = function (e) {
    var noJornada = SV.jornadas.contemExperiencia(e.id);
    if (noJornada) SOMA.avisar('Etapa concluída: ' + e.titulo + '.');
    var r = rota(ultimaTela); if (!playerEl.open && (r.nome === 'jornada' || r.nome === 'inicio')) repintar();
  };

  /* tocar: pergunta se continua de onde parou */
  function filaIds(ref, id) {
    if (!ref) return [];
    var l = ref === 'favoritos' ? SV.favoritos.lista() : ref.indexOf('lista:') === 0 ? ((SV.listas.obter(ref.slice(6)) || {}).itens || []) : [];
    var i = l.indexOf(id); return i < 0 ? [] : l.slice(i + 1);
  }
  function tocar(id, desde, ref) {
    var e = D.exp(id);
    if (!e || !e.disponivel) { SOMA.avisar(tx('conteudo.emPreparacao')); return; }
    var st = P.estado();
    if (st.exp && st.exp.id === id && desde == null) { if (!st.tocando) P.tocar(); abrirPlayerRota(); return; }
    if (desde == null) {
      var pos = SV.historico.posicao(id);
      if (pos > 10) {
        folha('Continuar de onde parou?', '<p class="texto-grande">' + esc(e.titulo) + '</p><div class="pilha-botoes">' +
          '<button class="botao botao-primario botao-cheio" data-acao="tocar" data-id="' + id + '" data-desde="' + pos + '"' + (ref ? ' data-fila="' + ref + '"' : '') + '>' + ic('play') + '<span>Continuar de onde parei (' + U.mmss(pos) + ')</span></button>' +
          '<button class="botao botao-secundario botao-cheio" data-acao="tocar" data-id="' + id + '" data-desde="0"' + (ref ? ' data-fila="' + ref + '"' : '') + '>' + ic('rotate-ccw') + '<span>Começar do início</span></button></div>');
        return;
      }
      desde = 0;
    }
    fecharFolha();
    P.carregar(e, { tocar: true, desde: desde, fila: filaIds(ref, id) });
    abrirPlayerRota();
  }

  /* ---------------- folhas (caixas que sobem de baixo) ---------------- */
  var focoAntes = null;
  function folha(titulo, corpo) {
    focoAntes = document.activeElement;
    folhaEl.innerHTML = '<div class="folha-int"><div class="folha-cab"><h2 class="t-cartao" id="folha-tit">' + titulo + '</h2>' +
      '<button class="botao-icone" data-acao="fechar-folha" aria-label="Fechar">' + ic('x') + '</button></div>' + corpo + '</div>';
    if (!folhaEl.open) { try { folhaEl.showModal(); } catch (e) { folhaEl.setAttribute('open', ''); } }
    var alvo = folhaEl.querySelector('input,.folha-int .pilha-botoes button,.folha-int .botao');
    if (alvo) setTimeout(function () { alvo.focus(); }, 30);
  }
  function fecharFolha() { if (folhaEl.open) folhaEl.close(); }
  folhaEl.addEventListener('close', function () { if (focoAntes && document.contains(focoAntes)) try { focoAntes.focus({ preventScroll: true }); } catch (e) {} });
  folhaEl.addEventListener('click', function (ev) { if (ev.target === folhaEl) fecharFolha(); });

  /* ---------------- Sintonias (mistura de sons gerados) ---------------- */
  function pararMix() { var m = SOMA.ui.mix; Object.keys(m.sons).forEach(function (k) { m.sons[k].parar(); }); m.sons = {}; m.sel = {}; }
  function tocarAmbiente(tipo, vol) { var m = SOMA.ui.mix; m.sel[tipo] = vol; m.sons[tipo] = SOMA.som.criar(tipo); m.sons[tipo].vol(vol); }
  SOMA.pararOutrosSons = function (quem) { if (quem === 'player') { var tinha = Object.keys(SOMA.ui.mix.sel).length; pararMix(); if (SOMA.ui.resp.on) respEncerrar(false); if (tinha && rota(ultimaTela).nome === 'sintonias') repintar(); } };

  /* ---------------- respiração guiada ---------------- */
  var RT = null;
  function respFase() {
    var R = SOMA.ui.resp, f = U.RESP[R.tipo].f[R.i], bola = $('#bola');
    R.rest = f[1];
    if (bola) { bola.style.transitionDuration = f[1] + 's'; bola.style.transform = 'scale(' + f[2] + ')'; }
    var n = $('#fase-nome'), s = $('#fase-seg'); if (n) n.textContent = f[0]; if (s) s.textContent = f[1];
    if (R.tambor && SOMA.som.disponivel) SOMA.som.batida(null, .55);
    if (R.vib && navigator.vibrate) navigator.vibrate(f[0] === 'Puxe o ar' ? 90 : [40, 70, 40]);
    if (R.voz && window.speechSynthesis) { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(f[0]); u.lang = 'pt-BR'; u.rate = .85; speechSynthesis.speak(u); }
  }
  function respTick() {
    var R = SOMA.ui.resp; if (!R.on || R.pausado) return;
    R.total--; R.rest--;
    if (R.total <= 0) { respEncerrar(true); return; }
    if (R.rest <= 0) { R.i = (R.i + 1) % U.RESP[R.tipo].f.length; respFase(); }
    else { var s = $('#fase-seg'); if (s) s.textContent = R.rest; if (R.tambor && SOMA.som.disponivel) SOMA.som.batida(null, .2); }
  }
  function respIniciar() {
    var R = SOMA.ui.resp; P.pausar(); pararMix();
    R.on = true; R.pausado = false; R.i = 0; R.total = R.min * 60;
    repintar(); respFase(); clearInterval(RT); RT = setInterval(respTick, 1000);
  }
  function respEncerrar(fim) {
    var R = SOMA.ui.resp; clearInterval(RT); R.on = false; R.pausado = false;
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (rota(ultimaTela).nome === 'respirar') { repintar(); var n = $('#fase-nome'); if (n && fim) n.textContent = 'Muito bem. Você concluiu.'; }
  }

  /* ---------------- guia ---------------- */
  function rolarConversa(suave) { if ($('#conversa')) window.scrollTo({ top: document.documentElement.scrollHeight, behavior: suave ? 'smooth' : 'auto' }); }
  function pintarConversa() {
    var c = SOMA.ui.conversa, l = $('#conversa'), r = $('#respostas'); if (!l) return;
    l.innerHTML = c.mensagens.map(U.mensagemHtml).join('');
    r.innerHTML = c.opcoes.map(function (o) { return '<button class="chip" data-acao="guia-opcao" data-valor="' + esc(o) + '">' + esc(o) + '</button>'; }).join('');
    rolarConversa(true);
  }
  function enviarGuia(texto) {
    texto = String(texto || '').trim(); if (!texto) return;
    var c = SOMA.ui.conversa; c.mensagens.push({ de: 'pessoa', texto: texto }); c.opcoes = [];
    c.mensagens.push({ de: 'guia', texto: '…', pensando: true }); pintarConversa();
    SOMA.guia.responder(texto).then(function (r) {
      c.mensagens = c.mensagens.filter(function (m) { return !m.pensando; });
      (r.mensagens || []).forEach(function (m) { c.mensagens.push({ de: 'guia', texto: m.texto, cards: m.cards, links: m.links }); });
      c.opcoes = r.opcoes || [];
      pintarConversa();
      if (r.ir) setTimeout(function () { location.hash = r.ir; }, 600);
    });
  }
  var reconhecendo = null;
  function ouvirVoz() {
    var R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return;
    if (reconhecendo) { reconhecendo.stop(); return; }
    var r = new R(), b = $('#botao-mic'); r.lang = 'pt-BR'; r.interimResults = false; r.maxAlternatives = 1;
    if (b) { b.setAttribute('aria-pressed', 'true'); b.setAttribute('aria-label', 'Ouvindo. Toque para parar.'); }
    SOMA.avisar('Pode falar. Estou ouvindo.');
    r.onresult = function (ev) { enviarGuia(ev.results[0][0].transcript); };
    r.onerror = function (ev) { SOMA.avisar(ev.error === 'not-allowed' || ev.error === 'service-not-allowed' ? 'O microfone não foi liberado. Você pode escrever a sua mensagem.' : 'Não consegui ouvir. Tente de novo ou escreva.'); };
    r.onend = function () { reconhecendo = null; var bb = $('#botao-mic'); if (bb) { bb.setAttribute('aria-pressed', 'false'); bb.setAttribute('aria-label', 'Falar em vez de escrever'); } };
    reconhecendo = r; try { r.start(); } catch (e) { reconhecendo = null; }
  }

  /* ---------------- baixar para ouvir sem internet ---------------- */
  var CACHE_DL = 'soma-downloads';
  function atualizarBotaoBaixar(id) {
    var b = $('#botao-baixar'), e = D.exp(id); if (!b || !e || !SV.audios.baixavel(e)) return;
    caches.open(CACHE_DL).then(function (c) { return c.match(SV.audios.endereco(e)); }).then(function (r) {
      b.dataset.baixado = r ? '1' : '';
      b.innerHTML = r ? ic('circle-check') + '<span>Disponível sem internet · remover</span>' : ic('download') + '<span>Baixar para ouvir sem internet</span>';
    });
  }
  function baixar(id, b) {
    var e = D.exp(id); if (!e || !SV.audios.baixavel(e)) return;
    var arquivo = SV.audios.endereco(e);
    if (b.dataset.baixado) {
      caches.open(CACHE_DL).then(function (c) { return c.delete(arquivo); }).then(function () { SOMA.avisar('Áudio removido deste aparelho.'); atualizarBotaoBaixar(id); });
      return;
    }
    b.disabled = true; b.innerHTML = '<span class="girando" aria-hidden="true"></span><span>Baixando…</span>';
    caches.open(CACHE_DL).then(function (c) { return c.add(arquivo); })
      .then(function () { SOMA.avisar('Pronto. Este áudio agora toca sem internet.'); })
      .catch(function () { SOMA.avisar('Não foi possível baixar agora. Verifique a conexão.'); })
      .then(function () { b.disabled = false; atualizarBotaoBaixar(id); });
  }

  /* ---------------- proteção com 4 números (trava local) ---------------- */
  function resumo(p) {
    if (window.crypto && crypto.subtle && window.TextEncoder) return crypto.subtle.digest('SHA-256', new TextEncoder().encode('trilha-do-triunfo:' + p)   /* prefixo mantido da versão 1 para não invalidar proteções já criadas */)
      .then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return x.toString(16).padStart(2, '0'); }).join(''); });
    var h = 7; for (var i = 0; i < p.length; i++) h = (h * 31 + p.charCodeAt(i)) | 0; return Promise.resolve('x' + h);
  }
  var trava = $('#trava');
  function mostrarTrava() {
    var p = SV.usuario.perfil();
    trava.innerHTML = '<div class="trava-int">' + U.logo() + '<h1 class="t-titulo">' + (p.nome ? 'Olá, ' + esc(p.nome) : 'Olá') + '</h1><p class="texto-grande">Digite os seus 4 números.</p>' +
      '<form data-form="trava" action="#"><label for="campo-trava" class="sr">Seus 4 números</label><input id="campo-trava" class="campo-pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off">' +
      '<p class="erro" id="erro-trava" role="alert"></p><button class="botao botao-primario botao-cheio botao-grande" type="submit">Entrar</button></form>' +
      '<button class="botao botao-terciario botao-cheio" data-acao="esqueci-pin">Esqueci os números</button></div>';
    trava.hidden = false; document.body.classList.add('travado');
    setTimeout(function () { var c = $('#campo-trava'); if (c) c.focus(); }, 60);
  }
  function soltarTrava() { trava.hidden = true; trava.innerHTML = ''; document.body.classList.remove('travado'); }

  /* ---------------- instalação ---------------- */
  var convite = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); convite = e; var b = $('#botao-instalar'); if (b) b.hidden = false; });

  /* ---------------- cliques ---------------- */
  function lerFoto() { var i = $('#foto-in'); i.value = ''; i.click(); }
  $('#foto-in').addEventListener('change', function (ev) {
    var f = ev.target.files[0]; if (!f) return; var r = new FileReader();
    r.onload = function () {
      var im = new Image();
      im.onload = function () { var c = document.createElement('canvas'), n = 240, l = Math.min(im.width, im.height); c.width = c.height = n;
        c.getContext('2d').drawImage(im, (im.width - l) / 2, (im.height - l) / 2, l, l, 0, 0, n, n); SV.usuario.definirFoto(c.toDataURL('image/jpeg', .82)); repintar(); SOMA.avisar('Foto atualizada.'); };
      im.onerror = function () { SOMA.avisar('Não consegui abrir esta imagem.'); }; im.src = r.result;
    };
    r.readAsDataURL(f);
  });
  function formNome(form, rotulo, valor, botao) {
    return '<form data-form="' + form + '" action="#"><label for="campo-folha" class="rotulo">' + rotulo + '</label><input id="campo-folha" class="campo-grande" type="text" maxlength="40" value="' + esc(valor || '') + '">' +
      '<p class="erro" id="erro-folha" role="alert"></p><button class="botao botao-primario botao-cheio" type="submit">' + botao + '</button></form>';
  }

  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-acao]'); if (!b) return;
    var d = b.dataset, s = SV.retrato();   /* 's' é só leitura */
    switch (d.acao) {
      case 'voltar': voltar(); break;
      case 'tocar': ev.preventDefault(); tocar(d.id, d.desde != null && d.desde !== '' ? +d.desde : null, d.fila); break;
      case 'favorito': {
        var on = SV.favoritos.alternar(d.id); b.setAttribute('aria-pressed', on); b.querySelector('span').textContent = on ? 'Salvo nos favoritos' : 'Salvar nos favoritos';
        SOMA.avisar(on ? 'Salvo nos favoritos.' : 'Removido dos favoritos.'); break;
      }
      case 'add-lista': {
        var e = D.exp(d.id);
        folha('Pôr numa lista', '<p class="texto2">' + esc(e.titulo) + '</p><ul class="lista-folha">' + s.listas.map(function (l) {
          var tem = l.itens.indexOf(d.id) >= 0;
          return '<li><button class="botao botao-terciario botao-cheio" data-acao="lista-alternar" data-lista="' + l.id + '" data-id="' + d.id + '">' + ic(tem ? 'circle-check' : 'list') + '<span>' + esc(l.nome) + (tem ? ' · já está (tirar)' : '') + '</span></button></li>';
        }).join('') + '</ul>' + formNome('lista-nova:' + d.id, 'Ou crie uma lista nova', '', 'Criar e pôr nesta lista'));
        break;
      }
      case 'lista-alternar': {
        var l = SV.listas.obter(d.lista); if (!l) break;
        var entrou = SV.listas.alternarItem(d.lista, d.id); fecharFolha();
        SOMA.avisar(entrou ? 'Colocado em ' + l.nome + '.' : 'Tirado de ' + l.nome + '.'); break;
      }
      case 'compartilhar': {
        var ex = D.exp(d.id), url = SOMA.CONFIG.enderecoPublico + '#/experiencia/' + ex.id, txt = ex.titulo + ' · ' + SOMA.CONFIG.marca.nomeExibicao;
        if (navigator.share) { navigator.share({ title: txt, text: ex.descricao, url: url }).catch(function () {}); break; }
        folha('Compartilhar', '<div class="pilha-botoes"><a class="botao botao-primario botao-cheio" href="https://wa.me/?text=' + encodeURIComponent(txt + '\n' + url) + '" target="_blank" rel="noopener noreferrer">' + ic('message-circle') + '<span>Enviar pelo WhatsApp</span></a>' +
          '<button class="botao botao-secundario botao-cheio" data-acao="copiar" data-valor="' + esc(url) + '">' + ic('copy') + '<span>Copiar o link</span></button></div>');
        break;
      }
      case 'copiar':
        (navigator.clipboard ? navigator.clipboard.writeText(d.valor) : Promise.reject()).then(function () { SOMA.avisar('Link copiado.'); fecharFolha(); }, function () { SOMA.avisar('Não foi possível copiar. O link é: ' + d.valor); });
        break;
      case 'baixar': baixar(d.id, b); break;
      case 'jornada-continuar': {
        var j = D.jornada(d.id); if (!j) break;
        var g = U.progressoJornada(j); SV.jornadas.iniciar(j.id);
        var resto = j.experiencias.filter(function (x) { return !g.p || g.p.concluidas.indexOf(x) < 0; });
        var prox = resto[0] || j.experiencias[0], e2 = D.exp(prox);
        P.carregar(e2, { tocar: true, desde: SV.historico.posicao(prox) || 0, fila: resto.slice(1) }); abrirPlayerRota(); break;
      }
      case 'etapa-feita': SV.jornadas.iniciar(d.jornada); SV.historico.concluir(d.id); SOMA.avisar('Etapa marcada como concluída.'); repintar(); break;
      case 'filtro-dur': {
        var bb = SOMA.ui.busca; bb.dur = bb.dur === d.valor ? '' : d.valor; bb.paginas = 1;
        document.querySelectorAll('[data-acao="filtro-dur"]').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.valor === bb.dur); });
        $('#resultados').innerHTML = U.resultadosExplorar(); break;
      }
      case 'mais-resultados': {
        SOMA.ui.busca.paginas = (SOMA.ui.busca.paginas || 1) + 1; var antes = document.querySelectorAll('#resultados .item').length;
        $('#resultados').innerHTML = U.resultadosExplorar();
        var novo = document.querySelectorAll('#resultados .item-link')[antes]; if (novo) novo.focus();
        break;
      }
      case 'filtro-tipo': case 'filtro-dur-univ': {
        var f = SOMA.ui.filtroUniverso[d.univ], campo = d.acao === 'filtro-tipo' ? 'tipo' : 'dur';
        f[campo] = f[campo] === d.valor ? '' : d.valor; repintar(); break;
      }
      /* guia */
      case 'guia-voz': SOMA.ui.ouvirAoAbrir = true; location.hash = '#/guia'; break;
      case 'guia-opcao': enviarGuia(d.valor); break;
      case 'guia-ouvir': ouvirVoz(); break;
      /* boas-vindas */
      case 'objetivo': {
        b.setAttribute('aria-pressed', SV.usuario.alternarObjetivo(d.valor)); break;
      }
      case 'ja-tenho':
        folha('Já tenho acesso', '<p class="texto-grande">Nesta versão, o seu acesso fica guardado no próprio aparelho. Se você já usou o SOMA neste celular e neste navegador, ele abre direto.</p>' +
          '<p class="texto2">Se usou em outro aparelho, ainda não dá para trazer os seus dados para cá. Isso vai ser possível quando chegar o acesso pelo número de telefone.</p>' +
          '<a class="botao botao-primario botao-cheio" href="#/boas-vindas/nome" data-acao="fechar-folha">Começar mesmo assim</a>');
        break;
      case 'visitante': SV.usuario.definirVisitante(true); location.hash = '#/boas-vindas/primeira'; break;
      case 'concluir-bv': SV.usuario.concluirBoasVindas(); break;
      case 'momento': SOMA.ui.momento.min = SOMA.ui.momento.min === +d.valor ? 0 : +d.valor; repintar(); break;
      case 'momento-ouvir': {
        var mm2 = SV.recomendacoes.montarMomento(+d.valor, U.momento().id).itens;
        if (mm2.length) { P.carregar(mm2[0], { tocar: true, desde: 0, fila: mm2.slice(1).map(function (e) { return e.id; }), emFila: true }); abrirPlayerRota(); }
        break;
      }
      case 'decidir-depois': SV.usuario.limparObjetivos(); break;
      case 'primeira': SV.usuario.concluirBoasVindas(); location.replace('#/inicio'); setTimeout(function () { tocar(d.id, 0); }, 50); break;
      /* meu espaço */
      case 'limpar-historico': SV.historico.limpar(); repintar(); SOMA.avisar('Histórico limpo.'); break;
      case 'nova-lista': folha('Criar uma lista', formNome('lista-nova', 'Nome da lista', '', 'Criar')); break;
      case 'renomear-lista': folha('Mudar o nome', formNome('lista-renomear:' + d.id, 'Novo nome', (SV.listas.obter(d.id) || {}).nome, 'Guardar')); break;
      case 'apagar-lista':
        folha('Apagar esta lista?', '<p class="texto-grande">As experiências continuam no SOMA. Só a sua lista é apagada.</p><button class="botao botao-perigo botao-cheio" data-acao="apagar-lista-sim" data-id="' + d.id + '">Apagar a lista</button>'); break;
      case 'apagar-lista-sim': SV.listas.apagar(d.id); fecharFolha(); location.hash = '#/espaco/listas'; break;
      case 'tirar-da-lista': SV.listas.tirarItem(d.lista, d.id); repintar(); break;
      case 'tocar-lista': {
        var lt = SV.listas.obter(d.id); if (!lt) break;
        var disp = lt.itens.filter(function (x) { var e3 = D.exp(x); return e3 && e3.disponivel; });
        if (disp.length) { P.carregar(D.exp(disp[0]), { tocar: true, desde: 0, fila: disp.slice(1) }); abrirPlayerRota(); }
        break;
      }
      case 'foto': lerFoto(); break;
      case 'tirar-foto': SV.usuario.definirFoto(''); repintar(); break;
      case 'pin-criar':
        folha('Proteção com 4 números', '<p class="texto2">Escolha 4 números fáceis de lembrar. Eles só valem neste aparelho.</p><form data-form="pin" action="#">' +
          '<label class="rotulo" for="pin1">Seus 4 números</label><input id="pin1" class="campo-pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off">' +
          '<label class="rotulo" for="pin2">Repita os 4 números</label><input id="pin2" class="campo-pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off">' +
          '<p class="erro" id="erro-pin" role="alert"></p><button class="botao botao-primario botao-cheio" type="submit">Criar a proteção</button></form>');
        break;
      case 'pin-tirar': SV.usuario.definirProtecao(''); repintar(); SOMA.avisar('Proteção retirada.'); break;
      case 'esqueci-pin':
        folha('Esqueceu os números?', '<p class="texto-grande">Você pode tirar a proteção. Seu nome, favoritos e progresso continuam guardados neste aparelho.</p><button class="botao botao-primario botao-cheio" data-acao="pin-zerar">Tirar a proteção e entrar</button>'); break;
      case 'pin-zerar': SV.usuario.definirProtecao(''); fecharFolha(); soltarTrava(); break;
      case 'limpar-dados':
        folha('Limpar seus dados?', '<p class="texto-grande">Isto apaga deste aparelho o seu nome, favoritos, listas, histórico, progresso e os áudios baixados. Não dá para desfazer.</p><button class="botao botao-perigo botao-cheio" data-acao="limpar-dados-sim">Apagar tudo deste aparelho</button>'); break;
      case 'limpar-dados-sim':
        P.fechar(); pararMix(); SV.usuario.apagarTudo();
        try { localStorage.removeItem('soma.aparencia'); } catch (e) {}
        (('caches' in window) ? caches.delete(CACHE_DL) : Promise.resolve()).then(function () { location.replace(location.pathname + '#/boas-vindas'); location.reload(); });
        break;
      case 'exportar-dados': {
        /* a pessoa leva uma cópia de tudo o que o SOMA guarda sobre ela (o arquivo é criado no próprio aparelho) */
        try {
          var arq = new Blob([JSON.stringify(SV.usuario.exportar(), null, 2)], { type: 'application/json' }), end = URL.createObjectURL(arq), a = document.createElement('a');
          a.href = end; a.download = 'soma-meus-dados.json'; document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(end); }, 4000);
          SOMA.avisar('Cópia criada: soma-meus-dados.json.');
        } catch (e) { SOMA.avisar('Não foi possível criar a cópia neste navegador.'); }
        break;
      }
      case 'instalar': if (convite) { convite.prompt(); convite = null; b.hidden = true; } break;
      /* sintonias */
      case 'amb': {
        var m = SOMA.ui.mix;
        if (m.sel[d.tipo] != null) { m.sons[d.tipo].parar(); delete m.sons[d.tipo]; delete m.sel[d.tipo]; }
        else { if (Object.keys(m.sel).length >= 3) { SOMA.avisar('No máximo três sons ao mesmo tempo.'); break; } P.pausar(); if (SOMA.ui.resp.on) respEncerrar(false); tocarAmbiente(d.tipo, .6); }
        repintar(); var foco = document.querySelector('[data-acao="amb"][data-tipo="' + d.tipo + '"]'); if (foco) foco.focus({ preventScroll: true }); break;
      }
      case 'amb-parar': pararMix(); repintar(); break;
      case 'amb-guardar': folha('Guardar esta mistura', formNome('mix-nome', 'Nome da mistura', '', 'Guardar')); break;
      case 'mix-tocar': { var mm = s.misturas[+d.i]; if (!mm) break; pararMix(); P.pausar(); Object.keys(mm.sons).forEach(function (k) { tocarAmbiente(k, mm.sons[k]); }); repintar(); break; }
      case 'mix-apagar': SV.misturas.apagar(+d.i); repintar(); break;
      /* respiração */
      case 'resp-tipo': SOMA.ui.resp.tipo = d.valor; repintar(); break;
      case 'resp-min': SOMA.ui.resp.min = +d.valor; if (SOMA.ui.resp.on) SOMA.ui.resp.total = SOMA.ui.resp.min * 60; repintar(); break;
      case 'resp-sw': SOMA.ui.resp[d.k] = !SOMA.ui.resp[d.k]; b.setAttribute('aria-checked', SOMA.ui.resp[d.k]); break;
      case 'resp-iniciar': respIniciar(); break;
      case 'resp-pausar': SOMA.ui.resp.pausado = !SOMA.ui.resp.pausado; { var nm = $('#fase-nome'), keep = nm && nm.textContent; repintar(); if (nm) $('#fase-nome').textContent = SOMA.ui.resp.pausado ? 'Pausado' : keep; } break;
      case 'resp-encerrar': respEncerrar(false); break;
      /* player */
      case 'abrir-player': abrirPlayerRota(); break;
      case 'p-alternar': P.alternar(); break;
      case 'p-voltar15': P.pular(-15); break;
      case 'p-avancar15': P.pular(15); break;
      case 'p-minimizar': minimizar(); break;
      case 'p-fechar': P.fechar(); break;
      case 'p-favorito': {
        var id = P.estado().exp.id, on2 = SV.favoritos.alternar(id); b.setAttribute('aria-pressed', on2); b.querySelector('span').textContent = on2 ? 'Favorito' : 'Favoritar';
        SOMA.avisar(on2 ? 'Salvo nos favoritos.' : 'Removido dos favoritos.'); break;
      }
      case 'p-velocidade': {
        var v = P.estado().velocidade;
        folha('Velocidade', '<div class="grade-opcoes">' + P.VELOCIDADES.map(function (x) {
          return '<button class="botao botao-terciario" data-acao="vel" data-valor="' + x + '" aria-pressed="' + (x === v) + '">' + String(x).replace('.', ',') + 'x' + (x === 1 ? ' (normal)' : '') + '</button>'; }).join('') + '</div>');
        break;
      }
      case 'vel': P.velocidade(+d.valor); fecharFolha(); SOMA.avisar('Velocidade: ' + d.valor.replace('.', ',') + 'x.'); break;
      case 'p-timer': {
        var t0 = P.estado().timer;
        folha('Temporizador', '<p class="texto2">O som para sozinho, com uma saída suave.</p><div class="grade-opcoes">' + [10, 15, 30, 45, 60].map(function (x) {
          return '<button class="botao botao-terciario" data-acao="timer" data-valor="' + x + '">' + x + ' minutos</button>'; }).join('') +
          '<button class="botao botao-terciario" data-acao="timer" data-valor="fim" aria-pressed="' + (t0 === 'fim') + '">Ao terminar a experiência</button></div>' +
          (t0 ? '<button class="botao botao-secundario botao-cheio" data-acao="timer" data-valor="0">Desligar o temporizador</button>' : ''));
        break;
      }
      case 'timer': {
        var val = d.valor === 'fim' ? 'fim' : +d.valor; P.temporizador(val); fecharFolha();
        SOMA.avisar(!val ? 'Temporizador desligado.' : val === 'fim' ? 'O som vai parar ao terminar a experiência.' : 'O som vai parar em ' + val + ' minutos.'); break;
      }
      case 'p-repetir': { var rp = !P.estado().repetir; P.repetir(rp); SOMA.avisar(rp ? 'Vai repetir ao terminar.' : 'Não vai repetir.'); break; }
      case 'p-transcricao': { var ex2 = P.estado().exp; folha('Transcrição', '<div class="transcricao">' + esc(ex2.transcricao).replace(/\n/g, '<br>') + '</div>'); break; }
      case 'fechar-folha': fecharFolha(); break;
    }
  });

  /* ---------------- formulários ---------------- */
  document.addEventListener('submit', function (ev) {
    var f = ev.target, tipo = f.dataset.form; if (!tipo) return;
    ev.preventDefault();
    var campo = f.querySelector('input'), val = campo ? campo.value.trim() : '';
    if (tipo === 'busca') { campo.blur(); return; }
    if (tipo === 'guia') { enviarGuia(val); campo.value = ''; return; }
    if (tipo === 'bv-nome') {
      SV.usuario.definirNome(val); SV.usuario.definirVisitante(!val); location.hash = '#/boas-vindas/objetivos'; return;
    }
    if (tipo === 'nome') { SV.usuario.definirNome(val); SOMA.avisar('Nome guardado.'); repintar(); return; }
    if (tipo === 'trava') {
      resumo(val).then(function (h) {
        if (h === SV.usuario.protecao()) soltarTrava(); else { $('#erro-trava').textContent = 'Números diferentes. Tente de novo.'; campo.value = ''; campo.focus(); }
      });
      return;
    }
    if (tipo === 'pin') {
      var a = $('#pin1').value, b = $('#pin2').value;
      if (!/^\d{4}$/.test(a)) { $('#erro-pin').textContent = 'Use exatamente 4 números.'; return; }
      if (a !== b) { $('#erro-pin').textContent = 'Os números não são iguais. Tente de novo.'; return; }
      resumo(a).then(function (h) { SV.usuario.definirProtecao(h); fecharFolha(); repintar(); SOMA.avisar('Proteção criada.'); });
      return;
    }
    if (!val) { var er = $('#erro-folha'); if (er) er.textContent = 'Escreva um nome.'; return; }
    if (tipo === 'lista-nova' || tipo.indexOf('lista-nova:') === 0) {
      var alvo = tipo.split(':')[1], nova = SV.listas.criar(val, alvo && D.exp(alvo) ? alvo : null); fecharFolha();
      if (alvo) SOMA.avisar('Lista criada: ' + val + '.'); else location.hash = '#/lista/' + nova.id;
      return;
    }
    if (tipo.indexOf('lista-renomear:') === 0) { SV.listas.renomear(tipo.split(':')[1], val); fecharFolha(); repintar(); return; }
    if (tipo === 'mix-nome') { var sons = {}; Object.keys(SOMA.ui.mix.sel).forEach(function (k) { sons[k] = SOMA.ui.mix.sel[k]; }); SV.misturas.guardar(val, sons); fecharFolha(); repintar(); SOMA.avisar('Mistura guardada.'); }
  });

  /* ---------------- campos ---------------- */
  var tBusca;
  document.addEventListener('input', function (ev) {
    var t = ev.target;
    if (t.id === 'campo-busca') { SOMA.ui.busca.q = t.value; SOMA.ui.busca.paginas = 1; clearTimeout(tBusca); tBusca = setTimeout(function () { var r = $('#resultados'); if (r) r.innerHTML = U.resultadosExplorar(); }, 150); }
    if (t.dataset.vol) { var m = SOMA.ui.mix, v = t.value / 100; m.sel[t.dataset.vol] = v; if (m.sons[t.dataset.vol]) m.sons[t.dataset.vol].vol(v); }
  });
  document.addEventListener('change', function (ev) {
    var t = ev.target; if (!t.dataset.pref) return;
    SV.preferencias.definir(t.dataset.pref, t.value); aplicarPrefs();
    SOMA.avisar(t.dataset.pref === 'fonte' ? 'Tamanho do texto alterado.' : 'Modo de cores alterado.');
  });

  /* ---------------- conexão ---------------- */
  window.addEventListener('offline', function () { SOMA.avisar(tx('conexao.caiu')); });
  window.addEventListener('online', function () { SOMA.avisar(tx('conexao.voltou')); });

  /* ---------------- início ---------------- */
  var pular = $('.pular');   /* "Pular para o conteúdo": leva o foco sem mexer no endereço */
  if (pular) pular.addEventListener('click', function (ev) { ev.preventDefault(); conteudo.focus(); });
  aplicarPrefs();
  window.addEventListener('hashchange', aoMudarRota);
  if (!location.hash) history.replaceState(null, '', '#/inicio');
  aoMudarRota();
  if (SV.usuario.protecao()) mostrarTrava();

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    var jaControlado = !!navigator.serviceWorker.controller;   /* só avisa de atualização se já havia uma versão antes */
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        if (!jaControlado) return;
        reg.addEventListener('updatefound', function () {
          var w = reg.installing; if (!w) return;
          w.addEventListener('statechange', function () { if (w.state === 'activated' && navigator.serviceWorker.controller) SOMA.avisar('O SOMA foi atualizado. A nova versão vale na próxima vez que você abrir o app.'); });
        });
      }).catch(function () {});
    });
  }
})();
