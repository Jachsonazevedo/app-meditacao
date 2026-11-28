/* Experience - página inicial, Minha rádio e resultados de "Toque e fale" / "Digitar". */
(function () {
  var SV = SOMA.servicos, D = SV.catalogo, R = SV.recomendacoes, W = SOMA.ui.util, CFG = SOMA.CONFIG;
  var esc = W.esc, ic = W.ic, tx = W.tx;
  SOMA.ui.radio = { min: 0 };
  SOMA.ui.pedido = { texto: '', resultado: null };

  var EXEMPLOS = ['Quero entender minha mente', 'Quero aprender sobre dinheiro', 'Quero conhecer o Japão', 'Quero dormir melhor'];

  function cartaoVoz() {
    var voz = SV.voz.reconhecimentoDisponivel();
    return '<section class="cartao voz" aria-labelledby="t-voz"><h2 class="sr" id="t-voz">' + tx('Peça um assunto') + '</h2>' +
      (voz ? '<button class="botao-microfone" data-acao="ouvir-pedido" id="botao-microfone" aria-pressed="false"><span class="mic-circulo">' + ic('mic', 44) + '</span><span class="mic-txt">' + tx('Toque e fale') + '</span></button>' : '') +
      '<button class="botao botao-secundario botao-digitar" data-acao="digitar-pedido">' + ic('keyboard') + '<span>' + tx('Digitar') + '</span></button>' +
      (voz ? '' : '<p class="nota">' + tx('O microfone não está disponível neste navegador. Você pode digitar o que procura.') + '</p>') +
      '<p class="voz-exemplos-tit">' + tx('Experimente pedir:') + '</p><div class="chips chips-exemplos">' + EXEMPLOS.map(function (e) {
        return '<button class="chip" data-acao="pedido-exemplo" data-valor="' + esc(e) + '">' + esc(tx(e)) + '</button>'; }).join('') + '</div></section>';
  }

  /* Minha rádio: só oferece os tempos que os áudios reais conseguem preencher */
  function blocoRadio(parte, completo) {
    var sel = SOMA.ui.radio.min, d = R.duracoesRadio(parte), alguma = d.some(function (x) { return x.disponivel; });
    var h = '<div class="radio-escolha"><p class="radio-pergunta" id="t-radio-tempo">' + tx('Quanto tempo você tem?') + '</p><div class="chips" role="group" aria-labelledby="t-radio-tempo">' + d.map(function (x) {
      return x.disponivel ? '<button class="chip" data-acao="radio-tempo" data-valor="' + x.minutos + '" aria-pressed="' + (sel === x.minutos) + '">' + x.minutos + ' ' + tx('minutos') + '</button>'
        : '<span class="chip chip-indisponivel" aria-disabled="true">' + x.minutos + ' ' + tx('minutos') + '<span class="sr"> - ' + tx('ainda não disponível') + '</span></span>';
    }).join('') + '</div>';
    var falta = d.filter(function (x) { return !x.disponivel; }).map(function (x) { return x.minutos; });
    if (falta.length) h += '<p class="nota">' + (alguma ? tx('As opções de {lista} minutos chegam com novos conteúdos.', { lista: falta.join(' e ') }) : tx('A rádio começa a tocar quando houver conteúdos publicados.')) + '</p>';
    if (sel && d.filter(function (x) { return x.minutos === sel && x.disponivel; }).length) {
      var r = R.programarRadio(sel, parte);
      if (completo) h += '<ol class="momento-fila">' + r.itens.map(function (e) { return '<li><span class="item-tit">' + esc(e.titulo) + '</span><span class="item-meta">' + W.mmss(e.duracao) + '</span></li>'; }).join('') + '</ol>';
      h += '<p class="meta">' + tx('{n} áudios em sequência · {tempo} no total', { n: r.itens.length, tempo: W.dur(r.total) }) + '</p>' +
        '<button class="botao botao-primario botao-cheio" data-acao="radio-ouvir" data-valor="' + sel + '">' + ic('play') + '<span>' + tx('Ouvir minha rádio') + '</span></button>';
    }
    return h + '</div>';
  }
  function cartaoRadio(parte) {
    return '<section class="cartao radio" aria-labelledby="t-radio"><a class="radio-cab" href="#/radio">' +
      W.foto('radio', { icone: 'radio', cor: '#7A4E2E', decorativa: true, cls: 'foto-radio' }) +
      '<span class="radio-titulos"><span class="t-cartao radio-titulo" id="t-radio">' + tx('Minha rádio') + '</span><span class="texto2">' + tx('Conhecimento para o seu dia.') + '</span></span>' + ic('chevron-right') + '</a>' +
      blocoRadio(parte, false) + '</section>';
  }

  /* ===================================================== INÍCIO */
  function inicio() {
    var p = SV.usuario.perfil(), m = W.momento(), nome = p.nome;
    var h = '<header class="topo-inicio"><div class="topo-linha">' + W.logo('logo-claro', 30) + '<div class="topo-acoes">' + W.botaoAjuda('inicio', true) +
      '<a class="botao-avatar" href="#/perfil" aria-label="' + tx('nav.perfil') + '">' + W.avatar() + '</a></div></div>' +
      '<p class="saudacao-mini">' + (nome ? tx('Olá, {nome}!', { nome: esc(nome) }) : tx('Olá!')) + '</p><h1 class="saudacao">' + tx('O que vamos descobrir hoje?') + '</h1></header>';
    h += '<div class="pagina">' + cartaoVoz();
    /* continuidade (só aparece com dados reais) */
    var cont = SV.historico.emAndamento().slice(0, 3);
    if (cont.length) h += '<section aria-labelledby="t-cont"><h2 class="t-secao" id="t-cont">' + tx('Continue ouvindo') + '</h2><ul class="lista">' + cont.map(function (e) { return W.item(e, { rotulo: tx('Parou em') + ' ' + W.mmss(SV.historico.posicao(e.id)) }); }).join('') + '</ul></section>';
    h += cartaoRadio(m.id);
    h += '<section aria-labelledby="t-cats"><div class="secao-cab"><h2 id="t-cats" class="t-secao">' + tx('Escolha um assunto') + '</h2><a class="link-ver" href="#/explorar">' + tx('Ver todos') + ic('chevron-right', 20) + '</a></div><ul class="grade-assuntos">' +
      D.paginaInicial().map(function (a) {
        var c = a.tipo === 'categoria' ? D.contagem(a.id) : { disponiveis: D.doMundo(a.id).filter(function (e) { return e.disponivel; }).length };
        return W.cartaoAssunto({ href: a.href, nome: a.nome, imagem: a.imagem, cor: a.cor, icone: a.icone, sub: c.disponiveis ? c.disponiveis + ' ' + tx('para ouvir') : '', selo: c.disponiveis ? '' : W.seloPrep() });
      }).join('') + '</ul><a class="botao botao-secundario botao-cheio botao-ver-todos" href="#/explorar">' + ic('compass') + '<span>' + tx('Ver todos os assuntos') + '</span></a></section>';
    var j = R.jornadaEmAndamento();
    if (j) { var g = SV.jornadas.resumo(j);
      h += '<section aria-labelledby="t-jornada"><h2 id="t-jornada" class="t-secao">' + tx('Minha jornada') + '</h2><article class="cartao jornada-destaque">' + W.capaJornada(j, 'capa-mini') + '<div class="item-txt">' +
        '<h3 class="t-cartao"><a href="#/jornada/' + j.id + '">' + esc(j.nome) + '</a></h3><p class="meta">' + tx('Etapa') + ' ' + Math.min(g.feitas + 1, g.total) + ' ' + tx('de') + ' ' + g.total + '</p>' + W.barraProgresso(g.pct, g.feitas + ' de ' + g.total + ' concluídas') + '</div>' +
        '<button class="botao botao-secundario botao-cheio" data-acao="jornada-continuar" data-id="' + j.id + '">' + ic('play') + '<span>' + tx('Continuar') + '</span></button></article></section>'; }
    var fav = SV.favoritos.lista().map(D.exp).filter(Boolean).slice(0, 3);
    if (fav.length) h += '<section aria-labelledby="t-fav"><div class="secao-cab"><h2 class="t-secao" id="t-fav">' + tx('Favoritos') + '</h2><a class="link-ver" href="#/perfil/favoritos">' + tx('Ver todos') + ic('chevron-right', 20) + '</a></div>' + W.lista(fav, { fila: 'favoritos' }) + '</section>';
    var nManual = SV.manual.todos().length;
    if (nManual) h += '<section aria-labelledby="t-desc"><h2 class="t-secao" id="t-desc">' + tx('Minhas descobertas') + '</h2><a class="cartao menu-item" href="#/manual"><span class="menu-ic">' + ic('notebook-pen', 26) + '</span><span class="item-txt"><span class="item-tit">' + tx('Meu Manual') + '</span><span class="item-meta">' + nManual + ' ' + tx(nManual === 1 ? 'descoberta anotada' : 'descobertas anotadas') + '</span></span>' + ic('chevron-right') + '</a></section>';
    h += '<p class="rodape"><a href="#/perfil/ajuda">' + tx('Ajuda, apoio e privacidade') + '</a></p></div>';
    SV.metricas.registrar('visita_inicio');
    return { html: h, aba: 'inicio', titulo: tx('nav.inicio'), classe: 'tela-inicio' };
  }

  /* ===================================================== MINHA RÁDIO */
  function radio() {
    var m = W.momento();
    var h = W.barra('radio') + '<div class="pagina"><div class="radio-hero">' + W.foto('radio', { icone: 'radio', cor: '#7A4E2E', decorativa: true, cls: 'foto-radio-g', prioridade: true }) +
      '<div><h1 class="t-titulo">' + tx('Minha rádio') + '</h1><p class="texto-grande">' + tx('Conhecimento para o seu dia. Escolha quanto tempo você tem: o {marca} monta uma sequência com os áudios que já existem.') + '</p></div></div>' +
      '<section class="cartao">' + blocoRadio(m.id, true) + '</section>' +
      '<p class="nota">' + tx('Hoje a rádio usa as paisagens sonoras e as músicas já publicadas. Os conteúdos falados entram na programação quando forem publicados.') + '</p></div>';
    return { html: h, aba: 'radio', titulo: tx('Minha rádio') };
  }

  /* ===================================================== RESULTADO DO PEDIDO */
  function buscar() {
    var p = SOMA.ui.pedido, r = p.resultado, h = W.barra() + '<div class="pagina"><h1 class="t-titulo">' + tx('O que você pediu') + '</h1>';
    h += '<form class="busca" role="search" data-form="pedido" action="#"><label for="campo-pedido" class="sr">' + tx('O que você quer descobrir?') + '</label><span class="busca-ic">' + ic('search') + '</span>' +
      '<input id="campo-pedido" type="search" value="' + esc(p.texto) + '" placeholder="' + tx('O que você quer descobrir?') + '" autocomplete="off" enterkeyhint="search" data-foco>' +
      (SV.voz.reconhecimentoDisponivel() ? '<button type="button" class="botao-icone busca-mic" data-acao="ouvir-pedido" aria-label="' + tx('Falar em vez de digitar') + '">' + ic('mic') + '</button>' : '') + '</form>';
    if (!r) h += '<p class="texto2">' + tx('Escreva ou fale o assunto que você quer descobrir.') + '</p>';
    else if (r.tipo === 'continuar') h += r.experiencias.length ? '<h2 class="t-secao">' + tx('Continue de onde parou') + '</h2><ul class="lista">' + r.experiencias.map(function (e) { return W.item(e, { rotulo: tx('Parou em') + ' ' + W.mmss(SV.historico.posicao(e.id)) }); }).join('') + '</ul>'
      : W.vazio('circle-play', tx('Nada pela metade'), tx('Quando você pausar um áudio antes do fim, ele aparece aqui.'));
    else if (r.tipo === 'categoria') {
      h += '<h2 class="t-secao">' + tx('Encontrei este assunto') + '</h2><ul class="grade-assuntos">' + r.categorias.map(function (c) {
        var n = D.contagem(c.id); return W.cartaoAssunto({ href: '#/categoria/' + c.id, nome: c.nome, imagem: c.imagem, cor: c.cor, icone: c.icone, sub: n.disponiveis ? n.disponiveis + ' ' + tx('para ouvir') : '', selo: n.disponiveis ? '' : W.seloPrep() });
      }).join('') + '</ul>';
      if (r.experiencias.length) h += '<h2 class="t-secao">' + tx('Conteúdos relacionados') + '</h2>' + W.lista(r.experiencias);
    } else if (r.tipo === 'experiencias') h += '<h2 class="t-secao">' + tx('Encontrei isto') + '</h2>' + W.lista(r.experiencias);
    else h += W.vazio('search', tx('Não encontrei esse assunto'), tx('Tente outras palavras, como “dinheiro”, “sono”, “história” ou “culinária”. Ou veja todos os assuntos.'), '<a class="botao botao-secundario" href="#/explorar">' + tx('Ver todos os assuntos') + '</a>');
    return { html: h + '</div>', aba: 'inicio', titulo: tx('Busca') };
  }

  SOMA.rotas.registrar({ inicio: inicio, radio: radio, buscar: buscar });

  /* ---------------- ações ---------------- */
  function pedir(texto, porVoz) {
    texto = String(texto || '').trim(); if (!texto) return;
    var r = SV.busca.interpretar(texto);
    SV.metricas.registrar(porVoz ? 'busca_voz' : 'busca', { resultado: r.tipo });
    if (r.tipo === 'radio') { location.hash = '#/radio'; return; }
    if (r.tipo === 'manual') { location.hash = '#/manual'; return; }
    if (r.tipo === 'categoria' && r.categorias.length === 1) { location.hash = '#/categoria/' + r.categoria.id; return; }
    SOMA.ui.pedido = { texto: texto, resultado: r };
    if (location.hash === '#/buscar') SOMA.app.repintar(); else location.hash = '#/buscar';
  }
  SOMA.ui.pedir = pedir;
  SOMA.acoes.registrar({
    'ouvir-pedido': function (d, b) {
      if (SV.voz.ouvindo()) { SV.voz.parar(); return; }
      SOMA.app.confirmarMicrofone(function () {
        b.setAttribute('aria-pressed', 'true'); b.classList.add('ouvindo'); SOMA.avisar(tx('Pode falar. Estou ouvindo.'));
        SV.voz.ouvir({ aoResultado: function (t) { pedir(t, true); },
          aoErro: function (e) { SOMA.avisar(e === 'negado' ? tx('O microfone não foi liberado. Você pode digitar.') : e === 'silencio' ? tx('Não ouvi nada. Toque e fale de novo.') : tx('Não consegui ouvir. Tente de novo ou digite.')); },
          aoTerminar: function () { b.setAttribute('aria-pressed', 'false'); b.classList.remove('ouvindo'); } });
      });
    },
    'digitar-pedido': function () { SOMA.ui.pedido = { texto: '', resultado: null }; location.hash = '#/buscar'; },
    'pedido-exemplo': function (d) { pedir(d.valor); },
    'radio-tempo': function (d) { SOMA.ui.radio.min = SOMA.ui.radio.min === +d.valor ? 0 : +d.valor; SOMA.app.repintar(); },
    'radio-ouvir': function (d) {
      var r = R.programarRadio(+d.valor, W.momento().id); if (!r.suficiente || !r.itens.length) return;
      SV.metricas.registrar('radio_iniciada', { minutos: +d.valor });
      SOMA.player.carregar(r.itens[0], { tocar: true, desde: 0, fila: r.itens.slice(1).map(function (e) { return e.id; }), emFila: true });
      SOMA.app.abrirPlayer();
    }
  });
  SOMA.formularios.registrar({ pedido: function (f) { var c = f.querySelector('input'); pedir(c.value); } });
})();
