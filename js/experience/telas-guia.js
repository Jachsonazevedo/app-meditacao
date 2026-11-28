/* Experience - Meu guia: conversa por texto ou voz. Hoje funciona por regras (demonstração), com indicador de
   processamento, cancelamento, estados de erro e histórico só desta sessão. Ver js/intelligence/guia.js e ia.js. */
(function () {
  var SV = SOMA.servicos, D = SV.catalogo, W = SOMA.ui.util;
  var esc = W.esc, ic = W.ic, tx = W.tx;
  var INICIAL = tx('Olá! Estou aqui para ajudar você a encontrar conhecimentos e experiências para o seu momento. O que você gostaria de descobrir hoje?');
  function nova() { return { mensagens: [{ de: 'guia', texto: INICIAL }], opcoes: SOMA.guia.SUGESTOES.slice(), pensando: false }; }
  SOMA.ui.conversa = nova();

  function mensagemHtml(m) {
    var h = '<li class="msg ' + (m.de === 'pessoa' ? 'msg-pessoa' : 'msg-guia') + (m.erro ? ' msg-erro' : '') + '">' + '<span class="sr">' + tx(m.de === 'pessoa' ? 'Você:' : 'Guia:') + ' </span>';
    if (m.texto) h += '<p>' + esc(m.texto) + '</p>';
    if (m.de !== 'pessoa' && m.texto && SV.voz.falaDisponivel()) h += '<button class="ouvir-resposta" data-acao="guia-falar" data-valor="' + esc(m.texto) + '">' + ic('volume-2', 18) + '<span>' + tx('Ouvir') + '</span></button>';
    (m.cards || []).forEach(function (id) {
      var e = D.exp(id); if (!e) return;
      h += '<div class="msg-card">' + W.capaExp(e, 'capa-mini') + '<div class="item-txt"><a class="item-tit" href="#/experiencia/' + e.id + '">' + esc(e.titulo) + '</a><span class="item-meta">' + W.meta(e) + '</span></div>' +
        (e.disponivel ? '<button class="botao-icone botao-play-p" data-acao="tocar" data-id="' + e.id + '" aria-label="' + esc(tx('Ouvir') + ' ' + e.titulo) + '">' + ic('play') + '</button>' : '') + '</div>';
    });
    (m.links || []).forEach(function (l) { h += '<a class="botao botao-secundario botao-msg" href="' + esc(l.href) + '">' + esc(l.rotulo) + '</a>'; });
    return h + '</li>';
  }
  function opcoesHtml(c) { return c.opcoes.map(function (o) { return '<button class="chip" data-acao="guia-opcao" data-valor="' + esc(o) + '">' + esc(o) + '</button>'; }).join(''); }
  function guia() {
    var c = SOMA.ui.conversa, voz = SV.voz.reconhecimentoDisponivel(), demo = SOMA.guia.demonstracao();
    var inicial = c.mensagens.length <= 1;
    var h = '<div class="pagina pagina-guia"><header class="guia-topo"><span class="guia-ic">' + W.simbolo(30) + '</span><div><p class="meta">' + tx('nav.guia') + '</p><h1 class="t-titulo">' + tx('O que você quer aprender?') + '</h1></div>' + W.botaoAjuda('guia') + '</header>' +
      (demo ? '<p class="nota guia-capacidade">' + ic('info', 18) + ' ' + tx('O guia encontra os assuntos e sons que existem no {marca}, com regras simples. O guia com inteligência artificial ainda não está habilitado.') + '</p>' : '') +
      (inicial ? '<ul class="guia-sugestoes">' + [['Quero entender minha mente', 'mente'], ['Quero aprender a economizar dinheiro', 'dinheiro'], ['Quero conhecer o Japão', 'paises-culturas'], ['Quero fazer um bolo de chocolate', 'culinaria'],
        ['Quero entender minhas emoções', 'emocoes'], ['Quero aprender sobre agricultura', 'agricultura'], ['Quero dormir melhor', 'sono'], ['Quero aprender matemática', 'matematica']].map(function (x) {
          var cat = D.categoria(x[1]) || {};
          return '<li><button class="sugestao" data-acao="guia-opcao" data-valor="' + esc(tx(x[0])) + '">' + W.foto(cat.imagem, { cor: cat.cor, decorativa: true, cls: 'sugestao-foto' }) + '<span>' + esc(tx(x[0])) + '</span></button></li>';
        }).join('') + '</ul>' : '') +
      '<ol class="conversa" id="conversa" aria-live="polite">' + c.mensagens.map(mensagemHtml).join('') + '</ol>' +
      '<div class="pensando" id="pensando"' + (c.pensando ? '' : ' hidden') + '><span class="girando" aria-hidden="true"></span><span>' + tx('Procurando…') + '</span><button class="botao botao-terciario" data-acao="guia-cancelar">' + tx('Cancelar') + '</button></div>' +
      '<div class="respostas" id="respostas">' + opcoesHtml(c) + '</div>' +
      '<form class="caixa-msg" data-form="guia" action="#"><label for="campo-msg" class="sr">' + tx('Sua mensagem para o guia') + '</label>' +
      '<input id="campo-msg" type="text" placeholder="' + tx('Escreva aqui') + '" autocomplete="off" enterkeyhint="send" maxlength="500">' +
      (voz ? '<button type="button" class="botao-icone botao-borda" data-acao="guia-ouvir" id="botao-mic" aria-pressed="false" aria-label="' + tx('Falar em vez de escrever') + '">' + ic('mic') + '</button>' : '') +
      '<button type="submit" class="botao-icone botao-enviar" aria-label="' + tx('Enviar mensagem') + '">' + ic('send') + '</button></form>' +
      '<details class="detalhe"><summary>' + ic('shield-check') + '<span>' + tx('Privacidade do guia') + '</span>' + ic('chevron-down', 20) + '</summary><div>' +
      '<p>' + tx('A conversa fica só na memória deste aparelho e some quando você fecha o app ou sai. Ela não é enviada a nenhum servidor.') + '</p>' +
      (voz ? '<p>' + tx('Se você usar o microfone, o reconhecimento de voz é feito pelo serviço do seu navegador.') + '</p>' : '') +
      '<p>' + tx('O guia não faz diagnóstico e não substitui um profissional. Em sofrimento intenso, ligue 188 (CVV).') + '</p>' +
      '<button class="botao botao-terciario" data-acao="guia-limpar">' + ic('trash-2') + '<span>' + tx('Apagar esta conversa') + '</span></button></div></details></div>';
    return { html: h, aba: 'guia', titulo: tx('nav.guia') };
  }
  SOMA.rotas.registrar({ guia: guia });

  function rolar(suave) { if (document.getElementById('conversa')) window.scrollTo({ top: document.documentElement.scrollHeight, behavior: suave ? 'smooth' : 'auto' }); }
  function pintar() {
    var c = SOMA.ui.conversa, l = document.getElementById('conversa'), r = document.getElementById('respostas'), p = document.getElementById('pensando'); if (!l) return;
    l.innerHTML = c.mensagens.map(mensagemHtml).join(''); r.innerHTML = opcoesHtml(c); if (p) p.hidden = !c.pensando; rolar(true);
  }
  function enviar(texto) {
    texto = String(texto || '').trim(); if (!texto || SOMA.ui.conversa.pensando) return;
    var c = SOMA.ui.conversa, eraInicio = c.mensagens.length <= 1; c.mensagens.push({ de: 'pessoa', texto: texto }); c.opcoes = []; c.pensando = true;
    if (eraInicio) { var sg = document.querySelector('.guia-sugestoes'); if (sg) sg.remove(); }
    pintar();
    SV.metricas.registrar('guia_mensagem');
    SOMA.guia.responder(texto).then(function (r) {
      c.pensando = false;
      if (r.cancelado) { c.mensagens.push({ de: 'guia', texto: tx('Tudo bem, cancelei. O que você gostaria de descobrir?') }); c.opcoes = r.opcoes || []; pintar(); return; }
      (r.mensagens || []).forEach(function (m) { c.mensagens.push({ de: 'guia', texto: m.texto, cards: m.cards, links: m.links }); });
      c.opcoes = r.opcoes || []; pintar();
      if (r.ir) setTimeout(function () { location.hash = r.ir; }, 600);
    }, function () {
      c.pensando = false; c.mensagens.push({ de: 'guia', erro: true, texto: tx('Não consegui responder agora. Tente de novo em instantes.') }); c.opcoes = SOMA.guia.SUGESTOES.slice(); pintar();
    });
  }
  SOMA.ui.guia = { rolar: rolar, reiniciar: function () { SOMA.guia.cancelar(); SOMA.guia.reiniciar(); SOMA.ui.conversa = nova(); } };
  SOMA.acoes.registrar({
    'guia-opcao': function (d) { enviar(d.valor); },
    'guia-cancelar': function () { SOMA.guia.cancelar(); },
    'guia-falar': function (d) { SV.voz.falar(d.valor); },
    'guia-limpar': function () { SOMA.ui.guia.reiniciar(); SOMA.app.repintar(); SOMA.avisar(tx('Conversa apagada.')); },
    'guia-ouvir': function (d, b) {
      if (SV.voz.ouvindo()) { SV.voz.parar(); return; }
      SOMA.app.confirmarMicrofone(function () {
        b.setAttribute('aria-pressed', 'true'); b.setAttribute('aria-label', tx('Ouvindo. Toque para parar.')); SOMA.avisar(tx('Pode falar. Estou ouvindo.'));
        SV.voz.ouvir({ aoResultado: enviar, aoErro: function (e) { SOMA.avisar(e === 'negado' ? tx('O microfone não foi liberado. Você pode escrever a sua mensagem.') : tx('Não consegui ouvir. Tente de novo ou escreva.')); },
          aoTerminar: function () { var bb = document.getElementById('botao-mic'); if (bb) { bb.setAttribute('aria-pressed', 'false'); bb.setAttribute('aria-label', tx('Falar em vez de escrever')); } } });
      });
    }
  });
  SOMA.formularios.registrar({ guia: function (f, val) { enviar(val); f.querySelector('input').value = ''; } });
})();
