/* Audio - interface do tocador: tocador em tela cheia, miniplayer (celular, acima do menu) e barra fixa embaixo
   (computador). Só aparece quando existe um áudio real selecionado; nunca mostra informação inventada. */
(function () {
  var SV = SOMA.servicos, D = SV.catalogo, W = SOMA.ui.util, P = SOMA.player;
  var esc = W.esc, ic = W.ic, tx = W.tx;
  var $ = function (s) { return document.querySelector(s); };
  var mini = $('#mini'), playerEl = $('#player'), ultimoExp = null, arrastando = false;

  function textoTempo(s) { s = Math.floor(s || 0); var m = Math.floor(s / 60), x = s % 60; return (m ? m + ' ' + tx(m === 1 ? 'minuto' : 'minutos') : '') + (m && x ? ' ' + tx('e') + ' ' : '') + (x || !m ? x + ' ' + tx('segundos') : ''); }
  function montar(e) {
    var c = D.categoria(e.categoria) || {}, fav = SV.favoritos.tem(e.id), st = P.estado();
    playerEl.innerHTML = '<div class="player-int"><header class="player-cab"><button class="botao-icone" data-acao="p-minimizar" aria-label="' + tx('Minimizar o tocador') + '">' + ic('chevron-down', 28) + '</button>' +
      '<span class="player-cat">' + esc(c.nome || '') + '</span>' + W.botaoAjuda('player', true) + '</header>' +
      '<div class="player-capa">' + W.capaExp(e, 'capa-player') + '</div>' +
      '<h2 class="player-tit" id="player-tit">' + esc(e.titulo) + '</h2><p class="player-sub">' + esc(e.narrador ? tx('Narração') + ': ' + e.narrador : (e.creditos || '').split('.')[0]) + '</p>' +
      '<div class="player-barra"><input type="range" id="p-barra" min="0" max="' + Math.round(e.duracao || 0) + '" step="1" value="0" aria-label="' + tx('Posição no áudio') + '">' +
      '<div class="player-tempos"><span id="p-agora">00:00</span><span id="p-total">' + W.mmss(e.duracao) + '</span></div></div>' +
      '<p class="player-erro" id="p-erro" role="alert"></p>' +
      '<div class="player-controles"><button class="botao-ctl botao-ctl-p" data-acao="p-anterior" id="p-ant" aria-label="' + tx('Anterior') + '">' + ic('skip-back', 26) + '</button>' +
      '<button class="botao-ctl" data-acao="p-voltar15" aria-label="' + tx('Voltar 15 segundos') + '">' + ic('rotate-ccw', 30) + '<span>15</span></button>' +
      '<button class="botao-play" id="p-play" data-acao="p-alternar" aria-label="' + tx('Reproduzir') + '"></button>' +
      '<button class="botao-ctl" data-acao="p-avancar15" aria-label="' + tx('Avançar 15 segundos') + '">' + ic('rotate-cw', 30) + '<span>15</span></button>' +
      '<button class="botao-ctl botao-ctl-p" data-acao="p-proxima" id="p-prox" aria-label="' + tx('Próxima') + '">' + ic('skip-forward', 26) + '</button></div>' +
      (st.volumeControlavel ? '<label class="player-volume">' + ic('volume-2', 22) + '<span class="sr">' + tx('Volume') + '</span><input type="range" id="p-volume" min="0" max="100" value="' + Math.round(st.volume * 100) + '" aria-label="' + tx('Volume') + '"></label>' : '') +
      '<div class="player-extras">' +
      (SV.usuario.sessaoAtiva() ? '<button class="extra" data-acao="p-favorito" id="p-fav" aria-pressed="' + fav + '">' + SOMA.icone('heart', { tamanho: 24 }) + '<span>' + tx(fav ? 'Favorito' : 'Favoritar') + '</span></button>' : '') +
      '<button class="extra" data-acao="p-velocidade" id="p-vel">' + ic('gauge') + '<span>1x</span></button>' +
      '<button class="extra" data-acao="p-timer" id="p-tim">' + ic('timer') + '<span>' + tx('Temporizador') + '</span></button>' +
      '<button class="extra" data-acao="p-repetir" id="p-rep" aria-pressed="false">' + ic('repeat') + '<span>' + tx('Repetir') + '</span></button>' +
      (e.transcricao ? '<button class="extra" data-acao="p-transcricao">' + ic('file-text') + '<span>' + tx('Transcrição') + '</span></button>' : '') +
      '</div><p class="player-timer" id="p-timer-txt" aria-live="polite"></p></div>';
    var barra = $('#p-barra');
    barra.addEventListener('input', function () { arrastando = true; $('#p-agora').textContent = W.mmss(barra.value); });
    barra.addEventListener('change', function () { arrastando = false; P.irPara(+barra.value); });
    var vol = $('#p-volume'); if (vol) vol.addEventListener('input', function () { P.volume(vol.value / 100); });
  }
  function abrir() {
    var st = P.estado(); if (!st.exp) return;
    if (ultimoExp !== st.exp.id || !playerEl.firstChild) { montar(st.exp); ultimoExp = st.exp.id; atualizar(st); }
    if (!playerEl.open) { try { playerEl.showModal(); } catch (e) { playerEl.setAttribute('open', ''); } }
    var b = $('#p-play'); if (b) b.focus({ preventScroll: true });
  }
  function atualizar(st) {
    var e = st.exp;
    if (!e) { mini.hidden = true; document.body.classList.remove('com-mini'); ultimoExp = null; if (playerEl.open) SOMA.app.minimizarPlayer(); return; }
    if (mini.dataset.id !== e.id) {
      mini.dataset.id = e.id;
      mini.innerHTML = '<button class="mini-abrir" data-acao="abrir-player" aria-label="' + esc(tx('Abrir o tocador:') + ' ' + e.titulo) + '">' + W.capaExp(e, 'capa-44') +
        '<span class="mini-txt"><span class="mini-tit">' + esc(e.titulo) + '</span><span class="mini-sub" id="mini-sub">' + esc((D.categoria(e.categoria) || {}).nome || '') + '</span></span></button>' +
        '<button class="botao-icone mini-extra" data-acao="p-anterior" id="mini-ant" aria-label="' + tx('Anterior') + '">' + ic('skip-back', 22) + '</button>' +
        '<button class="botao-icone mini-play" data-acao="p-alternar" id="mini-play"></button>' +
        '<button class="botao-icone mini-extra" data-acao="p-proxima" id="mini-prox" aria-label="' + tx('Próxima') + '">' + ic('skip-forward', 22) + '</button>' +
        '<span class="mini-tempo" id="mini-tempo" aria-hidden="true"></span>' +
        '<button class="botao-icone" data-acao="p-fechar" aria-label="' + tx('Fechar o tocador') + '">' + ic('x') + '</button><div class="mini-prog" aria-hidden="true"><i id="mini-i"></i></div>';
    }
    mini.hidden = false; document.body.classList.add('com-mini');
    var mp = $('#mini-play'); mp.innerHTML = st.carregando && !st.erro ? '<span class="girando girando-p" aria-hidden="true"></span>' : ic(st.tocando ? 'pause' : 'play'); mp.setAttribute('aria-label', tx(st.carregando ? 'Carregando' : st.tocando ? 'Pausar' : 'Reproduzir'));
    var ma = $('#mini-ant'), mx = $('#mini-prox'); if (ma) ma.disabled = !st.temAnterior && st.tempo < 5; if (mx) mx.disabled = !st.temProxima;
    var mt = $('#mini-tempo'); if (mt) mt.textContent = W.mmss(st.tempo) + ' / ' + W.mmss(st.duracao);
    var mi = $('#mini-i'); if (mi) mi.style.width = (st.duracao ? Math.min(100, st.tempo / st.duracao * 100) : 0) + '%';
    if (ultimoExp !== e.id && playerEl.open) { montar(e); ultimoExp = e.id; }
    var b = $('#p-play'); if (!b) return;
    b.innerHTML = st.carregando && !st.erro ? '<span class="girando" aria-hidden="true"></span>' : ic(st.tocando ? 'pause' : 'play', 36);
    b.setAttribute('aria-label', tx(st.carregando ? 'Carregando' : st.tocando ? 'Pausar' : 'Reproduzir'));
    var barra = $('#p-barra'); barra.max = Math.round(st.duracao || 0);
    if (!arrastando) { barra.value = Math.floor(st.tempo); $('#p-agora').textContent = W.mmss(st.tempo); }
    barra.setAttribute('aria-valuetext', textoTempo(st.tempo) + ' ' + tx('de') + ' ' + textoTempo(st.duracao));
    $('#p-total').textContent = W.mmss(st.duracao);
    $('#p-erro').textContent = st.erro || '';
    $('#p-ant').disabled = !st.temAnterior && st.tempo < 5; $('#p-prox').disabled = !st.temProxima;
    $('#p-vel span').textContent = String(st.velocidade).replace('.', ',') + 'x';
    $('#p-vel').setAttribute('aria-label', tx('Velocidade') + ': ' + String(st.velocidade).replace('.', ',') + ' ' + tx('vezes'));
    $('#p-rep').setAttribute('aria-pressed', st.repetir);
    var tt = $('#p-timer-txt'), tim = $('#p-tim');
    if (st.timer === 'fim') { tt.textContent = tx('O som para ao terminar este áudio.'); tim.setAttribute('aria-pressed', 'true'); }
    else if (st.timer > 0) { tt.textContent = tx('O som para em') + ' ' + W.mmss(st.timer) + '.'; tim.setAttribute('aria-pressed', 'true'); }
    else { tt.textContent = ''; tim.setAttribute('aria-pressed', 'false'); }
  }
  P.ouvir(atualizar);
  SOMA.aoConcluir = function (e) {
    if (SV.jornadas.contemExperiencia(e.id)) SOMA.avisar(tx('Etapa concluída:') + ' ' + e.titulo + '.');
    var r = SOMA.app.rotaAtual(); if (!playerEl.open && (r === 'jornada' || r === 'inicio')) SOMA.app.repintar();
  };
  SOMA.playerUI = { abrir: abrir, elemento: playerEl };

  SOMA.acoes.registrar({
    'abrir-player': function () { SOMA.app.abrirPlayer(); },
    'p-alternar': function () { P.alternar(); },
    'p-voltar15': function () { P.pular(-15); },
    'p-avancar15': function () { P.pular(15); },
    'p-anterior': function () { P.anterior(); },
    'p-proxima': function () { if (!P.proxima()) SOMA.avisar(tx('Não há próximo áudio nesta sequência.')); },
    'p-minimizar': function () { SOMA.app.minimizarPlayer(); },
    'p-fechar': function () { P.fechar(); },
    'p-favorito': function (d, b) {
      var on = SV.favoritos.alternar(P.estado().exp.id); b.setAttribute('aria-pressed', on); b.querySelector('span').textContent = tx(on ? 'Favorito' : 'Favoritar');
      SOMA.avisar(tx(on ? 'Salvo nos favoritos.' : 'Removido dos favoritos.'));
    },
    'p-velocidade': function () {
      var v = P.estado().velocidade;
      SOMA.app.folha(tx('Velocidade'), '<div class="grade-opcoes">' + P.VELOCIDADES.map(function (x) {
        return '<button class="botao botao-terciario" data-acao="vel" data-valor="' + x + '" aria-pressed="' + (x === v) + '">' + String(x).replace('.', ',') + 'x' + (x === 1 ? ' (' + tx('normal') + ')' : '') + '</button>'; }).join('') + '</div>');
    },
    vel: function (d) { P.velocidade(+d.valor); SOMA.app.fecharFolha(); SOMA.avisar(tx('Velocidade:') + ' ' + d.valor.replace('.', ',') + 'x.'); },
    'p-timer': function () {
      var t0 = P.estado().timer;
      SOMA.app.folha(tx('Temporizador'), '<p class="texto2">' + tx('O som para sozinho, com uma saída suave.') + '</p><div class="grade-opcoes">' + [10, 15, 30, 45, 60].map(function (x) {
        return '<button class="botao botao-terciario" data-acao="timer" data-valor="' + x + '">' + x + ' ' + tx('minutos') + '</button>'; }).join('') +
        '<button class="botao botao-terciario" data-acao="timer" data-valor="fim" aria-pressed="' + (t0 === 'fim') + '">' + tx('Ao terminar este áudio') + '</button></div>' +
        (t0 ? '<button class="botao botao-secundario botao-cheio" data-acao="timer" data-valor="0">' + tx('Desligar o temporizador') + '</button>' : ''));
    },
    timer: function (d) {
      var val = d.valor === 'fim' ? 'fim' : +d.valor; P.temporizador(val); SOMA.app.fecharFolha();
      SOMA.avisar(!val ? tx('Temporizador desligado.') : val === 'fim' ? tx('O som vai parar ao terminar este áudio.') : tx('O som vai parar em {n} minutos.', { n: val }));
    },
    'p-repetir': function () { var rp = !P.estado().repetir; P.repetir(rp); SOMA.avisar(tx(rp ? 'Vai repetir ao terminar.' : 'Não vai repetir.')); },
    'p-transcricao': function () { var ex = P.estado().exp; SOMA.app.folha(tx('Transcrição'), '<div class="transcricao">' + esc(ex.transcricao).replace(/\n/g, '<br>') + '</div>'); }
  });
})();
