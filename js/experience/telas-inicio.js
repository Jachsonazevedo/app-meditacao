/* Experience - página inicial (descoberta no estilo das plataformas de streaming), Minha rádio e resultados da busca. */
(function () {
  var SV = SOMA.servicos, D = SV.catalogo, R = SV.recomendacoes, W = SOMA.ui.util;
  var esc = W.esc, ic = W.ic, tx = W.tx;
  SOMA.ui.radio = { min: 0 };
  SOMA.ui.pedido = { texto: '', resultado: null };

  /* busca do topo: texto, com o microfone dentro do campo */
  function busca(id, valor, foco) {
    var voz = SV.voz.reconhecimentoDisponivel();
    return '<form class="busca busca-topo" role="search" data-form="pedido" action="#"><label for="' + id + '" class="sr">' + tx('O que você quer descobrir?') + '</label><span class="busca-ic">' + ic('search') + '</span>' +
      '<input id="' + id + '" type="search" value="' + esc(valor || '') + '" placeholder="' + tx('O que você quer descobrir?') + '" autocomplete="off" enterkeyhint="search"' + (foco ? ' data-foco' : '') + '>' +
      (voz ? '<button type="button" class="busca-mic" data-acao="ouvir-pedido" aria-pressed="false" aria-label="' + tx('Falar em vez de digitar') + '">' + ic('mic', 24) + '</button>' : '') + '</form>';
  }
  SOMA.ui.buscaTopo = busca;

  function tempoReal(s) { var m = Math.floor(s / 60), x = Math.round(s % 60); return m + ' min' + (x ? ' ' + x + ' s' : ''); }
  /* Minha rádio: só oferece os tempos que os áudios reais preenchem; mostra sempre a duração real */
  function blocoRadio(parte, completo) {
    var sel = SOMA.ui.radio.min, d = R.duracoesRadio(parte), alguma = d.some(function (x) { return x.disponivel; });
    var h = '<div class="radio-escolha"><p class="radio-pergunta" id="t-radio-tempo">' + tx('Quanto tempo você tem?') + '</p><div class="chips" role="group" aria-labelledby="t-radio-tempo">' + d.map(function (x) {
      return x.disponivel ? '<button class="chip" data-acao="radio-tempo" data-valor="' + x.minutos + '" aria-pressed="' + (sel === x.minutos) + '">' + x.minutos + ' min</button>'
        : '<span class="chip chip-indisponivel" aria-disabled="true">' + x.minutos + ' min<span class="sr"> - ' + tx('ainda não disponível') + '</span></span>';
    }).join('') + '</div>';
    var falta = d.filter(function (x) { return !x.disponivel; }).map(function (x) { return x.minutos; });
    if (falta.length) h += '<p class="nota">' + (alguma ? tx('{lista} minutos: chegam com novos conteúdos.', { lista: falta.join(' e ') }) : tx('A rádio começa a tocar quando houver conteúdos publicados.')) + '</p>';
    if (sel && d.filter(function (x) { return x.minutos === sel && x.disponivel; }).length) {
      var r = R.programarRadio(sel, parte);
      if (completo) h += '<ol class="momento-fila">' + r.itens.map(function (e) { return '<li><span class="item-tit">' + esc(e.titulo) + '</span><span class="item-meta">' + W.mmss(e.duracao) + '</span></li>'; }).join('') + '</ol>';
      h += '<p class="meta radio-duracao"><strong>' + tx('Cerca de {n} minutos', { n: sel }) + '</strong> · ' + tx('duração real: {tempo}', { tempo: tempoReal(r.total) }) + ' · ' + r.itens.length + ' ' + tx('sons em sequência') + '</p>' +
        '<button class="botao botao-primario botao-cheio" data-acao="radio-ouvir" data-valor="' + sel + '">' + ic('play') + '<span>' + tx('Ouvir minha rádio') + '</span></button>';
    }
    return h + '</div>';
  }
  function cartaoRadio(parte) {
    return '<section class="cartao radio" aria-labelledby="t-radio"><a class="radio-cab" href="#/radio">' +
      W.foto('radio', { cor: '#8A4B12', decorativa: true, cls: 'foto-radio' }) +
      '<span class="radio-titulos"><span class="t-cartao radio-titulo" id="t-radio">' + tx('Minha rádio') + '</span><span class="texto2">' + tx('Conhecimento para o seu dia.') + '</span>' +
      '<span class="radio-agora">' + tx('Hoje a programação é feita de sons para relaxar.') + '</span></span>' + ic('chevron-right') + '</a>' + blocoRadio(parte, false) + '</section>';
  }
  function cartaoCat(a, c) {
    return W.cartaoAssunto({ href: a.href, nome: a.nome, imagem: a.imagem, cor: a.cor, icone: a.icone, sub: c && c.disponiveis ? c.disponiveis + ' ' + tx('para ouvir') : '' });
  }

  /* ===================================================== INÍCIO */
  function inicio() {
    var p = SV.usuario.perfil(), m = W.momento(), nome = p.nome;
    var sons = D.disponiveis().filter(function (e) { return e.categoria === 'sons-para-relaxar'; });
    var h = '<header class="topo-inicio"><div class="topo-linha"><span class="topo-logo">' + W.logo('', 30) + '</span>' +
      '<div class="topo-saudacao"><p class="saudacao-mini">' + (nome ? tx('Olá, {nome}!', { nome: esc(nome) }) : tx('Olá!')) + '</p><h1 class="saudacao">' + tx('O que vamos descobrir hoje?') + '</h1></div>' +
      '<div class="topo-acoes">' + W.botaoAjuda('inicio') + '<a class="botao-avatar" href="#/perfil" aria-label="' + tx('nav.perfil') + '">' + W.avatar() + '</a></div></div>' + busca('campo-pedido-inicio') + '</header>';
    h += '<div class="pagina pagina-inicio">';
    h += W.banner({ id: 't-banner', cls: 'banner-inicio', imagem: 'banner-inicio', prioridade: true, chapeu: tx('Conheça-se · Como eu funciono?'),
      titulo: tx('Descubra a pessoa que existe em você.'), acoes: '<a class="botao botao-primario" href="#/mundo/interior">' + ic('compass') + '<span>' + tx('Explorar meu universo') + '</span></a>' });
    h += W.carrossel('t-cats', tx('O que vamos descobrir hoje?'), D.paginaInicial().map(function (a) {
      return cartaoCat(a, a.tipo === 'categoria' ? D.contagem(a.id) : null); }).join(''), { tipo: 'trilho-assuntos', verTodos: '#/explorar' });
    var cont = SV.historico.emAndamento().slice(0, 8);
    if (cont.length) h += W.carrossel('t-cont', tx('Continue ouvindo'), cont.map(function (e) { return W.poster(e); }).join(''), { tipo: 'trilho-posters' });
    h += '<section aria-labelledby="t-universos"><h2 class="t-secao" id="t-universos">' + tx('Seus universos') + '</h2><ul class="grade-universos">' + D.mundos().map(function (mu) {
      return '<li>' + W.banner({ id: 't-m-' + mu.id, cls: 'banner-universo', imagem: mu.imagem, cor: mu.cor, chapeu: esc(mu.pergunta), titulo: esc(mu.nome),
        acoes: '<a class="botao botao-primario" href="#/mundo/' + mu.id + '">' + tx('Explorar') + ic('arrow-right', 20) + '</a>' }) + '</li>'; }).join('') + '</ul></section>';
    h += cartaoRadio(m.id);
    var js = D.jornadas().filter(function (j) { return j.disponivel; });
    if (js.length) h += W.carrossel('t-jornadas', tx('Jornadas'), js.map(W.posterJornada).join(''), { tipo: 'trilho-posters', verTodos: '#/jornadas' });
    if (sons.length) h += W.carrossel('t-sons', tx('Sons para relaxar'), sons.map(function (e) { return W.poster(e); }).join(''), { tipo: 'trilho-posters', verTodos: '#/categoria/sons-para-relaxar' });
    var nManual = SV.manual.todos().length;
    if (nManual) h += '<a class="cartao menu-item atalho-manual" href="#/manual"><span class="menu-ic">' + ic('notebook-pen', 26) + '</span><span class="item-txt"><span class="item-tit">' + tx('Minhas descobertas') + '</span><span class="item-meta">' + nManual + ' ' + tx(nManual === 1 ? 'descoberta anotada' : 'descobertas anotadas') + '</span></span>' + ic('chevron-right') + '</a>';
    h += '<nav class="atalhos" aria-label="' + tx('Atalhos') + '"><a class="atalho" href="#/manual">' + ic('notebook-pen', 22) + '<span>' + tx('Meu Manual') + '</span></a><a class="atalho" href="#/radio">' + ic('radio', 22) + '<span>' + tx('Minha rádio') + '</span></a>' +
      '<a class="atalho" href="#/jornadas">' + ic('route', 22) + '<span>' + tx('Jornadas') + '</span></a><a class="atalho" href="#/perfil/favoritos">' + ic('heart', 22) + '<span>' + tx('Favoritos') + '</span></a></nav>';
    h += '<p class="rodape"><a href="#/perfil/ajuda">' + tx('Ajuda, apoio e privacidade') + '</a></p></div>';
    SV.metricas.registrar('visita_inicio');
    return { html: h, aba: 'inicio', titulo: tx('nav.inicio'), classe: 'tela-inicio' };
  }

  /* ===================================================== MINHA RÁDIO */
  function radio() {
    var m = W.momento();
    var h = W.barra('radio') + '<div class="pagina">' +
      W.banner({ id: 't-radio-pag', h: 'h1', imagem: 'radio', cor: '#8A4B12', titulo: tx('Minha rádio'), texto: tx('Conhecimento para o seu dia.') }) +
      '<section class="cartao">' + blocoRadio(m.id, true) + '</section>' +
      W.aviso('info', tx('Hoje a programação é feita de sons para relaxar.'), tx('São paisagens sonoras e músicas. Os conteúdos de conhecimento entram na programação quando forem publicados. A rádio nunca corta um som pela metade; para parar num horário exato, use o temporizador do tocador.')) + '</div>';
    return { html: h, aba: 'radio', titulo: tx('Minha rádio') };
  }

  /* ===================================================== RESULTADO DA BUSCA */
  function buscar() {
    var p = SOMA.ui.pedido, r = p.resultado, h = W.barra() + '<div class="pagina"><h1 class="t-titulo">' + tx('Busca') + '</h1>' + busca('campo-pedido', p.texto, true);
    if (!r) h += '<p class="texto2">' + tx('Escreva ou fale o assunto que você quer descobrir.') + '</p>';
    else if (r.tipo === 'continuar') h += r.experiencias.length ? W.carrossel('t-cont-b', tx('Continue de onde parou'), r.experiencias.map(function (e) { return W.poster(e); }).join(''), { tipo: 'trilho-posters' })
      : W.vazio('circle-play', tx('Nada pela metade'), tx('Quando você pausar um áudio antes do fim, ele aparece aqui.'));
    else if (r.tipo === 'categoria') {
      h += '<h2 class="t-secao">' + tx('Encontrei estes assuntos') + '</h2><ul class="grade-assuntos">' + r.categorias.map(function (c) {
        return W.cartaoAssunto({ href: '#/categoria/' + c.id, nome: c.nome, imagem: c.imagem, cor: c.cor, icone: c.icone }); }).join('') + '</ul>';
      if (r.experiencias.length) h += '<h2 class="t-secao">' + tx('Conteúdos relacionados') + '</h2>' + W.lista(r.experiencias);
    } else if (r.tipo === 'experiencias') h += '<h2 class="t-secao">' + tx('Encontrei isto') + '</h2>' + W.lista(r.experiencias);
    else h += W.vazio('search', tx('Não encontrei esse assunto'), tx('Tente outras palavras, como “dinheiro”, “sono”, “história” ou “culinária”. Ou veja todos os assuntos.'), '<a class="botao botao-secundario" href="#/explorar">' + tx('Ver todos os assuntos') + '</a>');
    return { html: h + '</div>', aba: 'explorar', titulo: tx('Busca') };
  }

  SOMA.rotas.registrar({ inicio: inicio, radio: radio, buscar: buscar });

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
    },
    carrossel: function (d) {
      var t = document.getElementById(d.alvo); if (!t) return;
      var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      t.scrollBy({ left: (+d.dir) * t.clientWidth * 0.85, behavior: reduz ? 'auto' : 'smooth' });
    }
  });
  SOMA.formularios.registrar({ pedido: function (f) { var c = f.querySelector('input'); pedir(c.value); } });
})();
