/* Audio - serviço central de reprodução. Uma única instância de <audio> para o app inteiro: a reprodução continua
   ao trocar de tela e nunca há dois áudios principais ao mesmo tempo. Não existe um player por página.
   Fila: 'fila' (próximas) e 'anteriores' (já tocadas nesta sequência), para Próxima e Anterior.
   Volume: só onde o aparelho deixa a página controlar (no iPhone o volume é sempre o do aparelho).
   Critério de conclusão: a experiência conta como concluída quando a pessoa ouviu de fato 90% da
   duração (avançar a barra não conta), ou quando marca a etapa como concluída na jornada. */
(function () {
  var el = document.getElementById('soma-audio');
  var VELOCIDADES = [0.75, 1, 1.25, 1.5, 2];
  var atual = null, fila = [], anteriores = [], emFila = false, ouvintes = [], carregando = false, erro = '', vel = 1, repetir = false, volume = 1;
  var volumeControlavel = (function () { try { var a = document.createElement('audio'); a.volume = 0.5; return Math.abs(a.volume - 0.5) < 0.01 && !/iPad|iPhone|iPod/.test(navigator.userAgent); } catch (e) { return false; } })();
  var ultimoT = null, escutado = 0, concluidoAgora = false, pendenteEstat = 0, ultimaGravacao = 0;
  var timer = { modo: null, fim: 0 }, desvanecendo = false;
  var SV = SOMA.servicos, T = SOMA.t, pedido = 0, novasTentativas = 0, MAX_TENTATIVAS = 2;

  function duracao() { return (isFinite(el.duration) && el.duration > 0) ? el.duration : ((atual && atual.duracao) || 0); }
  function restante() {
    if (timer.modo === 'fim') return 'fim';
    if (timer.modo === 'min') return Math.max(0, Math.round((timer.fim - Date.now()) / 1000));
    return 0;
  }
  function estado() {
    return { exp: atual, tocando: !!atual && !el.paused && !el.ended, tempo: el.currentTime || 0, duracao: duracao(),
      carregando: carregando, erro: erro, velocidade: vel, repetir: repetir, timer: restante(), fila: fila.slice(), anteriores: anteriores.slice(),
      temProxima: fila.length > 0, temAnterior: anteriores.length > 0, volume: volume, volumeControlavel: volumeControlavel };
  }
  var agendado = false;
  function avisa() {
    if (agendado) return; agendado = true;
    requestAnimationFrame(function () { agendado = false; var s = estado(); ouvintes.forEach(function (f) { try { f(s); } catch (e) { console.error(e); } }); });
  }
  function msgErro() {
    return T(navigator.onLine === false ? 'audio.semInternet' : 'audio.falha');
  }
  function guardarPosicao() { if (atual) SV.historico.guardarPosicao(atual.id, el.currentTime || 0, duracao()); }
  function fecharEstat() { if (pendenteEstat > 0) { SV.historico.somarEscuta(Math.round(pendenteEstat)); pendenteEstat = 0; } }

  /* ---------- Media Session: controles na tela bloqueada, no fone e no carro ---------- */
  var ms = 'mediaSession' in navigator ? navigator.mediaSession : null;
  function metadados() {
    if (!ms || !atual || !window.MediaMetadata) return;
    var u = SV.catalogo.categoria(atual.categoria);
    ms.metadata = new MediaMetadata({
      title: atual.titulo, artist: atual.narrador || SOMA.CONFIG.marca.nomeExibicao, album: u ? u.nome : '',
      artwork: [{ src: 'icones/icone-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icones/icone-512.png', sizes: '512x512', type: 'image/png' }]
    });
  }
  function posicaoMidia() {
    if (!ms || !ms.setPositionState || !atual) return;
    var d = duracao(); if (!d) return;
    try { ms.setPositionState({ duration: d, playbackRate: vel, position: Math.min(el.currentTime || 0, d) }); } catch (e) {}
  }
  if (ms) {
    var acao = function (n, f) { try { ms.setActionHandler(n, f); } catch (e) {} };
    acao('play', function () { P.tocar(); });
    acao('pause', function () { P.pausar(); });
    acao('stop', function () { P.pausar(); });
    acao('seekbackward', function (d) { P.pular(-((d && d.seekOffset) || 15)); });
    acao('seekforward', function (d) { P.pular((d && d.seekOffset) || 15); });
    acao('seekto', function (d) { if (d && d.seekTime != null) P.irPara(d.seekTime); });
    acao('nexttrack', function () { P.proxima(); });
    acao('previoustrack', function () { P.anterior(); });
  }

  /* ---------- eventos do elemento de áudio ---------- */
  el.addEventListener('playing', function () { carregando = false; erro = ''; novasTentativas = 0; if (ms) ms.playbackState = 'playing'; avisa(); });
  el.addEventListener('play', function () { if (SOMA.pararOutrosSons) SOMA.pararOutrosSons('player'); avisa(); });
  el.addEventListener('waiting', function () { carregando = true; avisa(); });
  el.addEventListener('canplay', function () { carregando = false; avisa(); });
  el.addEventListener('pause', function () { if (ms) ms.playbackState = 'paused'; guardarPosicao(); fecharEstat(); avisa(); });
  el.addEventListener('loadedmetadata', function () { posicaoMidia(); avisa(); });
  el.addEventListener('ratechange', posicaoMidia);
  /* Falha ao carregar ou no meio da reprodução: tenta de novo sozinho, até duas vezes, do ponto onde parou.
     Depois disso mostra a mensagem, e o botão de reproduzir serve para tentar outra vez. */
  el.addEventListener('error', function () {
    if (!atual || !el.getAttribute('src')) return;
    var onde = el.currentTime || 0, exp = atual, n = pedido;
    SV.audios.registrarFalha(exp, 'elemento:' + ((el.error && el.error.code) || 0));
    if (novasTentativas < MAX_TENTATIVAS && navigator.onLine !== false) {
      novasTentativas++; carregando = true; avisa();
      setTimeout(function () { if (n === pedido && atual === exp) abrirFonte(exp, onde, true); }, 1200 * novasTentativas);
      return;
    }
    carregando = false; erro = msgErro(); precisaRecarregar = true; avisa();
  });
  el.addEventListener('timeupdate', function () {
    var t = el.currentTime;
    if (ultimoT !== null && !el.paused) {
      var d = t - ultimoT;
      if (d > 0 && d < 1.6 * Math.max(1, vel)) {            /* escuta real (pulos não contam) */
        escutado += d; pendenteEstat += d;
        var dur = duracao();
        if (!concluidoAgora && dur && escutado >= dur * 0.9) { concluidoAgora = true; SV.historico.concluir(atual.id); if (SV.metricas) SV.metricas.registrar('reproducao_concluida', { id: atual.id }); if (SOMA.aoConcluir) SOMA.aoConcluir(atual); }
      }
    }
    ultimoT = t;
    if (Date.now() - ultimaGravacao > 5000) { ultimaGravacao = Date.now(); guardarPosicao(); fecharEstat(); posicaoMidia(); }
    avisa();
  });
  el.addEventListener('seeking', function () { ultimoT = null; });
  el.addEventListener('ended', function () {
    var id = atual && atual.id;
    if (id) SV.historico.guardarPosicao(id, 0, 0);
    fecharEstat();
    if (timer.modo === 'fim') { timer = { modo: null, fim: 0 }; el.loop = repetir; avisa(); return; }
    if (SV.preferencias && SV.preferencias.obter().autoProxima === false) { avisa(); return; }
    if (P.proxima(true)) return;
    avisa();
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { guardarPosicao(); fecharEstat(); } });

  /* ---------- temporizador (com saída suave de volume onde o aparelho permite) ---------- */
  setInterval(function () {
    if (timer.modo !== 'min' || !atual) return;
    var r = restante();
    if (r <= 6 && !desvanecendo && !el.paused) {
      desvanecendo = true; var v0 = el.volume, passos = 30, i = 0;
      var f = setInterval(function () {
        i++; el.volume = Math.max(0, v0 * (1 - i / passos));
        if (i >= passos) { clearInterval(f); el.pause(); el.volume = v0; desvanecendo = false; timer = { modo: null, fim: 0 }; if (SOMA.avisar) SOMA.avisar(T('audio.temporizadorFim')); avisa(); }
      }, 200);
    } else if (r > 0) avisa();
  }, 1000);

  /* Pede o endereço do áudio ao serviço (local, CDN ou endereço temporário) e só então carrega. */
  var precisaRecarregar = false;
  function abrirFonte(exp, desde, tocarDepois) {
    var n = ++pedido; carregando = true; erro = ''; precisaRecarregar = false; avisa();
    SV.audios.resolver(exp).then(function (r) {
      if (n !== pedido || atual !== exp) return;
      el.preload = tocarDepois ? 'auto' : 'metadata';        /* sem tocar, busca só as informações da faixa */
      el.src = r.url; el.playbackRate = vel; el.defaultPlaybackRate = vel;
      if (desde > 0) el.addEventListener('loadedmetadata', function () { try { el.currentTime = desde; } catch (e) {} }, { once: true });
      if (tocarDepois) P.tocar(); else { carregando = false; avisa(); }
    }, function (e) {
      if (n !== pedido || atual !== exp) return;
      SV.audios.registrarFalha(exp, 'endereco:' + ((e && e.tipo) || 'erro'));
      carregando = false; precisaRecarregar = true;
      erro = e && e.tipo === 'indisponivel' ? T('audio.indisponivel') : msgErro(); avisa();
    });
  }

  try { var pv = SV.preferencias.obter().velocidade; if (VELOCIDADES.indexOf(pv) >= 0) { vel = pv; el.defaultPlaybackRate = pv; } } catch (e) {}

  var P = SOMA.player = {
    VELOCIDADES: VELOCIDADES,
    estado: estado,
    ouvir: function (f) { ouvintes.push(f); f(estado()); },
    /* opts: { tocar, desde, fila } */
    carregar: function (exp, opts) {
      opts = opts || {};
      if (!exp || !exp.audio || !exp.disponivel) { if (SOMA.avisar) SOMA.avisar(T('conteudo.emPreparacao')); return; }
      if (!opts.navegando) anteriores = (opts.anteriores || []).slice();
      fila = (opts.fila || []).slice();
      emFila = fila.length > 0 || anteriores.length > 0 || !!opts.emFila;     /* numa sequência, cada faixa toca uma vez para a fila poder andar */
      if (atual && atual.id === exp.id && el.getAttribute('src') && !precisaRecarregar) {
        if (opts.desde != null) P.irPara(opts.desde);
        if (opts.tocar !== false) P.tocar();
        return;
      }
      guardarPosicao(); fecharEstat();
      if (opts.navegando && atual && opts.navegando === 'frente') anteriores.push(atual.id);
      atual = exp; erro = ''; ultimoT = null; escutado = 0; concluidoAgora = false; novasTentativas = 0;
      if (SV.metricas) SV.metricas.registrar('reproducao_iniciada', { id: exp.id, categoria: exp.categoria });
      repetir = !!exp.repetir && !emFila; el.loop = repetir && timer.modo !== 'fim';
      SV.historico.registrarInicio(exp.id);
      metadados();
      abrirFonte(exp, opts.desde || 0, opts.tocar !== false);
    },
    tocar: function () {
      if (!atual) return;
      if (precisaRecarregar) { novasTentativas = 0; abrirFonte(atual, SV.historico.posicao(atual.id), true); return; }
      carregando = true; erro = ''; avisa();
      var p = el.play();
      if (p && p.catch) p.catch(function (e) {
        carregando = false;
        if (e && e.name === 'NotAllowedError') erro = T('audio.toqueParaComecar');
        else if (!e || e.name !== 'AbortError') erro = msgErro();
        avisa();
      });
    },
    pausar: function () { el.pause(); },
    alternar: function () { if (el.paused || el.ended) P.tocar(); else P.pausar(); },
    pular: function (s) { if (!atual) return; P.irPara((el.currentTime || 0) + s); },
    irPara: function (t) {
      if (!atual) return; var d = duracao();
      try { el.currentTime = Math.max(0, Math.min(t, d ? d - 0.25 : t)); } catch (e) {}
      ultimoT = null; posicaoMidia(); avisa();
    },
    velocidade: function (v) { if (VELOCIDADES.indexOf(+v) < 0) return; vel = +v; el.playbackRate = vel; el.defaultPlaybackRate = vel; avisa(); },
    volume: function (v) { if (!volumeControlavel) return; volume = Math.max(0, Math.min(1, +v)); el.volume = volume; avisa(); },
    /* próxima da fila; 'automatica' = chamada pelo fim da faixa */
    proxima: function (automatica) {
      var prox = null;
      while (fila.length && !prox) { var e = SV.catalogo.exp(fila.shift()); if (e && e.disponivel && e.audio) prox = e; }
      if (!prox) { if (!automatica) avisa(); return false; }
      P.carregar(prox, { tocar: true, desde: 0, fila: fila, emFila: true, navegando: 'frente' }); return true;
    },
    /* volta para a faixa anterior da sequência; se já passou de 5 s, volta ao começo da atual */
    anterior: function () {
      if (!atual) return false;
      if ((el.currentTime || 0) > 5 || !anteriores.length) { P.irPara(0); return true; }
      var id = anteriores.pop(), e = SV.catalogo.exp(id); if (!e) return false;
      var resto = [atual.id].concat(fila);
      P.carregar(e, { tocar: true, desde: 0, fila: resto, emFila: true, navegando: 'tras' }); return true;
    },
    repetir: function (b) { repetir = !!b; el.loop = repetir && timer.modo !== 'fim'; avisa(); },
    temporizador: function (m) {
      if (!m) timer = { modo: null, fim: 0 };
      else if (m === 'fim') timer = { modo: 'fim', fim: 0 };
      else timer = { modo: 'min', fim: Date.now() + m * 60000 };
      el.loop = repetir && timer.modo !== 'fim'; avisa();
    },
    fechar: function () {
      guardarPosicao(); fecharEstat(); el.pause();
      pedido++; precisaRecarregar = false; el.removeAttribute('src'); try { el.load(); } catch (e) {}
      atual = null; fila = []; anteriores = []; emFila = false; erro = ''; carregando = false; timer = { modo: null, fim: 0 };
      if (ms) { ms.metadata = null; ms.playbackState = 'none'; }
      avisa();
    }
  };
})();
