/* Experience - Explorar, universos (Conheça-se / Descubra o mundo), categorias, experiências, jornadas, Sintonias e respiração. */
(function () {
  var SV = SOMA.servicos, D = SV.catalogo, W = SOMA.ui.util, CFG = SOMA.CONFIG;
  var esc = W.esc, ic = W.ic, tx = W.tx;
  SOMA.ui.busca = { q: '', filtro: '', paginas: 1 };
  SOMA.ui.filtroCat = {};
  SOMA.ui.mix = { sel: {}, sons: {} };
  SOMA.ui.resp = { tipo: 'leve', min: 3, on: false, pausado: false, tambor: true, voz: false, vib: false, i: 0, rest: 0, total: 0 };

  function cartaoCategoria(c) {
    var n = D.contagem(c.id);
    return W.cartaoAssunto({ href: '#/categoria/' + c.id, nome: c.nome, imagem: c.imagem, cor: c.cor, icone: c.icone, sub: n.disponiveis ? n.disponiveis + ' ' + tx('para ouvir') : '' });
  }

  /* ===================================================== EXPLORAR */
  var FILTROS = [['', 'Todos'], ['interior', 'Conheça-se'], ['exterior', 'Descubra o mundo'], ['audio', 'Para ouvir agora']];
  function resultadosExplorar() {
    var b = SOMA.ui.busca, q = b.q.trim(), h = '';
    if (q) {
      var cats = D.buscarCategorias(q), exps = D.buscar(q), pg = D.pagina(exps, 12, b.paginas || 1), total = cats.length + exps.length;
      h += '<h2 class="t-secao" id="t-res">' + (total ? total + ' ' + tx(total === 1 ? 'resultado' : 'resultados') : tx('Nada encontrado')) + '</h2>';
      if (cats.length) h += '<ul class="grade-assuntos">' + cats.slice(0, 6).map(cartaoCategoria).join('') + '</ul>';
      if (exps.length) h += W.lista(pg.itens) + (pg.temMais ? '<button class="botao botao-secundario botao-cheio botao-mais" data-acao="mais-resultados">' + ic('plus') + '<span>' + tx('Mostrar mais') + ' (' + (pg.total - pg.itens.length) + ')</span></button>' : '');
      if (!total) h += '<p class="texto2">' + tx('Tente outra palavra, como “dinheiro”, “sono”, “história” ou “culinária”.') + '</p>';
      return h;
    }
    var cats2 = D.categorias(b.filtro === 'interior' || b.filtro === 'exterior' ? b.filtro : null);
    var nDisp = function (c) { return D.contagem(c.id).disponiveis; };
    if (b.filtro === 'audio') { var sonsCat = D.categoria('sons-para-relaxar'); cats2 = cats2.filter(function (c) { return nDisp(c) > 0; }); if (sonsCat) cats2 = cats2.concat([sonsCat]); }
    h += '<h2 class="t-secao" id="t-todas">' + tx('Todos os assuntos') + '</h2>' + (cats2.length ? '<ul class="grade-assuntos">' + cats2.map(cartaoCategoria).join('') + '</ul>' : '<p class="texto2">' + tx('Nenhum assunto com esse filtro.') + '</p>');
    return h;
  }
  function explorar() {
    var b = SOMA.ui.busca, voz = SV.voz.reconhecimentoDisponivel(), sons = D.disponiveis().filter(function (e) { return e.categoria === 'sons-para-relaxar'; });
    var h = '<div class="pagina"><div class="titulo-linha"><h1 class="t-titulo">' + tx('nav.explorar') + '</h1>' + W.botaoAjuda('explorar') + '</div>' +
      '<form class="busca busca-topo" role="search" data-form="busca" action="#"><label for="campo-busca" class="sr">' + tx('O que você quer descobrir?') + '</label>' +
      '<span class="busca-ic">' + ic('search') + '</span><input id="campo-busca" type="search" placeholder="' + tx('O que você quer descobrir?') + '" value="' + esc(b.q) + '" autocomplete="off" enterkeyhint="search">' +
      (voz ? '<button type="button" class="busca-mic" data-acao="ouvir-busca" aria-pressed="false" aria-label="' + tx('Falar em vez de digitar') + '">' + ic('mic', 24) + '</button>' : '') + '</form>' +
      '<ul class="grade-universos grade-universos-explorar">' + D.mundos().map(function (m) {
        return '<li>' + W.banner({ id: 'ex-m-' + m.id, cls: 'banner-universo', imagem: m.imagem, cor: m.cor, chapeu: esc(m.pergunta), titulo: esc(m.nome),
          acoes: '<a class="botao botao-primario" href="#/mundo/' + m.id + '">' + tx('Explorar') + ic('arrow-right', 20) + '</a>' }) + '</li>';
      }).join('') + '</ul>' +
      W.chips(tx('Filtrar os assuntos'), FILTROS.map(function (f) { return [f[0], tx(f[1])]; }), b.filtro, 'filtro-explorar') +
      '<div id="resultados" aria-live="polite">' + resultadosExplorar() + '</div>' +
      (sons.length ? W.carrossel('ex-sons', tx('Sons para relaxar'), sons.map(function (e) { return W.poster(e); }).join(''), { tipo: 'trilho-posters', verTodos: '#/categoria/sons-para-relaxar' }) : '') +
      '<section aria-labelledby="t-ferr"><h2 class="t-secao" id="t-ferr">' + tx('Para relaxar agora') + '</h2><ul class="lista">' +
      '<li class="item"><a class="item-link" href="#/sintonias">' + W.capaIcone('#1F4E5F', 'audio-lines', 'capa-mini') + '<span class="item-txt"><span class="item-tit">' + tx('Sintonias') + '</span><span class="item-meta">' + tx('Misture sons da natureza') + '</span></span></a></li>' +
      '<li class="item"><a class="item-link" href="#/respirar">' + W.capaIcone('#1E6B5A', 'wind', 'capa-mini') + '<span class="item-txt"><span class="item-tit">' + tx('Respiração guiada') + '</span><span class="item-meta">' + tx('Ritmo suave, de 1 a 10 minutos') + '</span></span></a></li></ul></section></div>';
    return { html: h, aba: 'explorar', titulo: tx('nav.explorar') };
  }

  /* ===================================================== MUNDO */
  function mundo(id) {
    var m = D.mundo(id); if (!m) return SOMA.telas.naoEncontrado();
    var disp = D.doMundo(id).filter(function (e) { return e.disponivel; });
    var h = W.barra('explorar') + '<div class="pagina">' + W.banner({ id: 'mundo-tit', h: 'h1', imagem: m.imagem, cor: m.cor, prioridade: true, chapeu: esc(m.pergunta), titulo: esc(m.nome), texto: esc(m.descricao) }) +
      '<ul class="grade-assuntos">' + D.categorias(id).map(cartaoCategoria).join('') + '</ul>';
    if (disp.length) h += '<section aria-labelledby="t-agora"><h2 class="t-secao" id="t-agora">' + tx('Para ouvir agora') + '</h2>' + W.lista(disp) + '</section>';
    h += '<div class="linha-botoes"><button class="botao botao-terciario" data-acao="compartilhar-rota" data-rota="mundo/' + id + '" data-titulo="' + esc(m.nome) + '">' + ic('share-2') + '<span>' + tx('Compartilhar') + '</span></button></div></div>';
    SV.metricas.registrar('mundo_aberto', { id: id });
    return { html: h, aba: 'explorar', titulo: m.nome };
  }

  /* ===================================================== CATEGORIA */
  function categoria(id) {
    var c = D.categoria(id); if (!c) return SOMA.telas.naoEncontrado();
    var m = D.mundo(c.mundo), l = D.daCategoria(id), disp = l.filter(function (e) { return e.disponivel; }), prep = l.filter(function (e) { return !e.disponivel; });
    var js = D.jornadasDe(id), sub = D.categorias().filter(function (x) { return x.pai === id; });
    var h = W.barra('categoria') + '<div class="pagina">' + W.banner({ id: 'cat-tit', h: 'h1', imagem: c.imagem, cor: c.cor, prioridade: true, chapeu: m ? '<a href="#/mundo/' + m.id + '">' + esc(m.nome) + '</a>' : tx('Coleção'), titulo: esc(c.nome), texto: esc(c.descricao) });
    if (sub.length) h += '<section aria-labelledby="t-sub"><h2 class="t-secao" id="t-sub">' + tx('Assuntos dentro de') + ' ' + esc(c.nome) + '</h2><ul class="grade-assuntos">' + sub.map(cartaoCategoria).join('') + '</ul></section>';
    if (disp.length && c.colecao) h += '<ul class="grade-posters">' + disp.map(function (e) { return W.poster(e); }).join('') + '</ul>';
    else if (disp.length) h += '<section aria-labelledby="t-agora"><h2 class="t-secao" id="t-agora">' + tx('Para ouvir agora') + '</h2>' + W.lista(disp) + '</section>';
    else h += W.aviso('clock', tx('Os áudios deste assunto estão em produção.'), tx('Quando ficarem prontos, eles aparecem aqui. Enquanto isso, veja outros assuntos ou converse com o seu guia.'), 'aviso-breve') +
      '<div class="linha-botoes"><a class="botao botao-secundario" href="#/explorar">' + ic('compass') + '<span>' + tx('Ver outros assuntos') + '</span></a><a class="botao botao-terciario" href="#/categoria/sons-para-relaxar">' + ic('audio-lines') + '<span>' + tx('Enquanto isso, sons para relaxar') + '</span></a>' + (SV.usuario.sessaoAtiva() ? '<a class="botao botao-terciario" href="#/guia">' + ic('message-circle') + '<span>' + tx('Conversar com meu guia') + '</span></a>' : '') + '</div>';
    if (js.length) h += '<section aria-labelledby="t-jor"><h2 class="t-secao" id="t-jor">' + tx('Jornadas') + '</h2><ul class="lista-jornadas">' + js.map(W.cartaoJornada).join('') + '</ul></section>';
    if (prep.length) h += '<section aria-labelledby="t-prep"><h2 class="t-secao" id="t-prep">' + tx('Em preparação') + '</h2>' + W.lista(prep) + '</section>';
    if (c.id === 'corpo' || c.id === 'sono' || c.id === 'sons-para-relaxar') h += '<section aria-labelledby="t-mais"><h2 class="t-secao" id="t-mais">' + tx('Também ajuda') + '</h2><ul class="lista">' +
      '<li class="item"><a class="item-link" href="#/respirar">' + W.capaIcone('#3F7566', 'wind', 'capa-mini') + '<span class="item-txt"><span class="item-tit">' + tx('Respiração guiada') + '</span><span class="item-meta">' + tx('Ritmo suave, de 1 a 10 minutos') + '</span></span></a></li>' +
      '<li class="item"><a class="item-link" href="#/sintonias">' + W.capaIcone('#34445D', 'audio-lines', 'capa-mini') + '<span class="item-txt"><span class="item-tit">' + tx('Sintonias') + '</span><span class="item-meta">' + tx('Misture sons para relaxar') + '</span></span></a></li></ul></section>';
    h += '<div class="linha-botoes"><button class="botao botao-terciario" data-acao="compartilhar-rota" data-rota="categoria/' + id + '" data-titulo="' + esc(c.nome) + '">' + ic('share-2') + '<span>' + tx('Compartilhar este assunto') + '</span></button></div></div>';
    SV.metricas.registrar('categoria_aberta', { id: id });
    return { html: h, aba: 'explorar', titulo: c.nome };
  }
  /* endereços antigos: #/universo/<id>, #/area/<id>, #/necessidade/<id> */
  function universo(id) { var c = D.categoriaDoUniverso(id); return c ? { redirecionar: '#/categoria/' + c.id } : SOMA.telas.naoEncontrado(); }
  function area(id) { var c = D.categoriaDaArea(id); return c ? { redirecionar: '#/categoria/' + c.id } : SOMA.telas.naoEncontrado(); }
  function necessidade(id) {
    var n = D.necessidade(id); if (!n) return SOMA.telas.naoEncontrado();
    var l = D.daNecessidade(id), disp = l.filter(function (e) { return e.disponivel; }), prep = l.filter(function (e) { return !e.disponivel; });
    var h = W.barra() + '<div class="pagina"><div class="hero hero-nec" style="--cor:' + n.cor + '"><span class="nec-ic nec-ic-g">' + ic(n.icone, 40) + '</span><div><h1 class="t-titulo">' + esc(n.nome) + '</h1>' +
      '<p class="texto-grande">' + (disp.length ? tx('Escolha uma experiência para este momento.') : tx('Os conteúdos para este momento estão em preparação.')) + '</p></div></div>';
    if (disp.length) h += '<section aria-labelledby="t-agora"><h2 class="t-secao" id="t-agora">' + tx('Para ouvir agora') + '</h2>' + W.lista(disp) + '</section>';
    if (prep.length) h += '<section aria-labelledby="t-prep"><h2 class="t-secao" id="t-prep">' + tx('Em preparação') + '</h2>' + W.lista(prep) + '</section>';
    return { html: h + '</div>', aba: 'explorar', titulo: n.nome };
  }

  /* ===================================================== EXPERIÊNCIA */
  function experiencia(id) {
    var e = D.exp(id); if (!e) return SOMA.telas.naoEncontrado();
    var c = D.categoria(e.categoria) || {}, pos = SV.historico.posicao(id), fav = SV.favoritos.tem(id), seg = e.seguranca, avisos = [], logado = SV.usuario.sessaoAtiva();
    if (seg.ambienteTranquilo) avisos.push(['home', tx('Ouça num lugar tranquilo')]);
    if (seg.fones) avisos.push(['headphones', tx('Melhor com fones de ouvido')]);
    if (seg.olhosFechados) avisos.push(['eye', tx('Pode ser ouvida de olhos fechados')]);
    if (seg.atencaoExclusiva) avisos.push(['shield-check', tx('Exige atenção total: não ouça dirigindo')]);
    if (seg.aviso) avisos.push(['info', seg.aviso]);
    var h = W.barra() + '<div class="pagina pagina-exp"><div class="exp-capa">' + W.capaExp(e, 'capa-exp') + '</div><div class="exp-corpo">' +
      '<p class="meta"><a href="#/categoria/' + esc(c.id) + '">' + esc(c.nome) + '</a> · ' + esc(W.formato(e)) + '</p><h1 class="t-titulo">' + esc(e.titulo) + '</h1>' +
      '<p class="meta">' + (e.disponivel ? ic('clock', 18) + ' ' + W.dur(e.duracao) + (e.repetir ? ' · ' + tx('repete até você parar') : '') : W.seloPrep()) + (e.narrador ? ' · ' + tx('Narração') + ': ' + esc(e.narrador) : '') + '</p>' +
      (e.objetivo ? '<p class="objetivo"><strong>' + tx('Para que serve:') + '</strong> ' + esc(e.objetivo) + '</p>' : '') + '<p class="texto-grande">' + esc(e.descricao) + '</p>';
    if (avisos.length) h += '<ul class="avisos-exp">' + avisos.map(function (a) { return '<li>' + ic(a[0], 20) + '<span>' + esc(a[1]) + '</span></li>'; }).join('') + '</ul>';
    if (e.disponivel) {
      h += '<div class="pilha-botoes">';
      if (pos > 10) h += '<button class="botao botao-primario botao-cheio" data-acao="tocar" data-id="' + id + '" data-desde="' + pos + '">' + ic('play') + '<span>' + tx('Continuar de onde parei') + ' (' + W.mmss(pos) + ')</span></button>' +
        '<button class="botao botao-secundario botao-cheio" data-acao="tocar" data-id="' + id + '" data-desde="0">' + ic('rotate-ccw') + '<span>' + tx('Começar do início') + '</span></button>';
      else h += '<button class="botao botao-primario botao-cheio botao-grande" data-acao="tocar" data-id="' + id + '" data-desde="0">' + ic('play') + '<span>' + tx('Ouvir agora') + '</span></button>';
      if (logado) h += '<button class="botao botao-secundario botao-cheio" data-acao="favorito" data-id="' + id + '" aria-pressed="' + fav + '">' + SOMA.icone('heart', { tamanho: 24 }) + '<span>' + tx(fav ? 'Salvo nos favoritos' : 'Salvar nos favoritos') + '</span></button>';
      h += '<div class="linha-botoes">' + (logado ? '<button class="botao botao-terciario" data-acao="add-lista" data-id="' + id + '">' + ic('list-plus') + '<span>' + tx('Pôr numa lista') + '</span></button>' : '') +
        '<button class="botao botao-terciario" data-acao="compartilhar-rota" data-rota="experiencia/' + id + '" data-titulo="' + esc(e.titulo) + '">' + ic('share-2') + '<span>' + tx('Compartilhar') + '</span></button></div>' +
        (SV.audios.baixavel(e) ? '<button class="botao botao-terciario botao-cheio" data-acao="baixar" data-id="' + id + '" id="botao-baixar">' + ic('download') + '<span>' + tx('Baixar para ouvir sem internet') + '</span></button>' : '') + '</div>';
    } else {
      h += '<div class="cartao aviso-prep"><p><strong>' + tx('Este conteúdo está em preparação.') + '</strong> ' + tx('Ele aparece aqui para mostrar o que vem por aí, mas ainda não pode ser ouvido.') + '</p>' +
        '<a class="botao botao-secundario" href="#/categoria/' + esc(c.id) + '">' + tx('Ver o assunto') + ' ' + esc(c.nome) + '</a></div>';
    }
    var cls = D.classificacao(e.classificacao);
    var pil = [e.pilar].concat(e.pilares).filter(Boolean).map(function (p) { var x = D.pilar(p); return esc(x.nome) + ' (' + esc(x.explicacao.replace(/\.$/, '').toLowerCase()) + ')'; }).join('; ');
    var rel = e.categorias.map(function (x) { var k = D.categoria(x); return k ? '<a href="#/categoria/' + k.id + '">' + esc(k.nome) + '</a>' : ''; }).filter(Boolean).join(', ');
    if (e.sobre || e.creditos || cls) h += '<details class="detalhe"><summary>' + ic('info') + '<span>' + tx('Sobre esta experiência') + '</span>' + ic('chevron-down', 20) + '</summary><div>' +
      (e.sobre ? '<p>' + esc(e.sobre) + '</p>' : '') + (cls ? '<p><strong>' + tx('Classificação:') + '</strong> ' + esc(cls) + '</p>' : '') + (rel ? '<p><strong>' + tx('Também em:') + '</strong> ' + rel + '</p>' : '') +
      (pil ? '<p><strong>' + tx('Pilar:') + '</strong> ' + pil + '</p>' : '') + (e.creditos ? '<p><strong>' + tx('Créditos:') + '</strong> ' + esc(e.creditos) + '</p>' : '') + '</div></details>';
    if (e.transcricao) h += '<details class="detalhe"><summary>' + ic('file-text') + '<span>' + tx('Transcrição') + '</span>' + ic('chevron-down', 20) + '</summary><div class="transcricao">' + esc(e.transcricao).replace(/\n/g, '<br>') + '</div></details>';
    if (e.referencias.length) h += '<details class="detalhe"><summary>' + ic('book-open') + '<span>' + tx('Fontes') + '</span>' + ic('chevron-down', 20) + '</summary><div><ul>' + e.referencias.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul></div></details>';
    h += '</div></div>';
    return { html: h, aba: SOMA.ui.abaAtual || 'explorar', titulo: e.titulo };
  }

  /* ===================================================== JORNADAS */
  function jornadas() {
    var ini = SV.jornadas.iniciadas(), outras = D.jornadas().filter(function (j) { return ini.indexOf(j) < 0; });
    var h = W.barra() + '<div class="pagina"><h1 class="t-titulo">' + tx('Jornadas') + '</h1><p class="texto-grande">' + tx('Sequências de experiências para fazer no seu ritmo, sem prazo e sem etapa bloqueada.') + '</p>' +
      (ini.length ? '<h2 class="t-secao">' + tx('Minhas jornadas') + '</h2><ul class="grade-posters">' + ini.map(W.posterJornada).join('') + '</ul>' : '') +
      '<h2 class="t-secao">' + tx(ini.length ? 'Outras jornadas' : 'Todas as jornadas') + '</h2><ul class="grade-posters">' + outras.map(W.posterJornada).join('') + '</ul></div>';
    return { html: h, aba: 'jornadas', titulo: tx('Jornadas') };
  }
  function jornada(id) {
    var j = D.jornada(id); if (!j) return SOMA.telas.naoEncontrado();
    var g = SV.jornadas.resumo(j), mins = j.experiencias.reduce(function (a, x) { var e = D.exp(x); return a + ((e && e.duracao) || 0); }, 0);
    var h = W.barra() + '<div class="pagina"><div class="hero">' + W.capaJornada(j, 'capa-hero') + '<div><p class="meta">' + tx(j.tipo === 'relaxamento' ? 'Jornada de relaxamento' : 'Jornada') + (j.duracaoDias ? ' · ' + j.duracaoDias + ' ' + tx('dias') : '') + (j.acesso === 'gratuito' ? ' · ' + tx('Livre') : '') + '</p><h1 class="t-titulo">' + esc(j.nome) + '</h1>' +
      '<p class="texto-grande">' + esc(j.objetivo || j.descricao) + '</p></div></div>';
    if (!j.disponivel) return { html: h + '<div class="cartao aviso-prep"><p><strong>' + tx('Jornada em preparação.') + '</strong> ' + esc(j.descricao) + (j.planejadas ? ' ' + tx('Serão {n} etapas.', { n: j.planejadas }) : '') + '</p></div></div>', aba: 'jornadas', titulo: j.nome };
    h += '<p class="meta">' + g.total + ' ' + tx('experiências') + ' · ' + tx('cerca de') + ' ' + W.dur(mins) + ' ' + tx('no total · sem prazo: siga no seu ritmo') + '</p>';
    if (g.p) h += '<div class="bloco-prog"><p class="texto2">' + (g.p.concluida ? tx('Jornada concluída. Você pode repetir qualquer etapa quando quiser.') : g.feitas + ' de ' + g.total + ' ' + tx('concluídas')) + '</p>' + W.barraProgresso(g.pct, g.feitas + ' de ' + g.total + ' concluídas') + '</div>';
    if (SV.usuario.sessaoAtiva()) h += '<button class="botao botao-primario botao-cheio botao-grande" data-acao="jornada-continuar" data-id="' + id + '">' + ic('play') + '<span>' + tx(g.p ? (g.p.concluida ? 'Ouvir de novo' : 'Continuar jornada') : 'Começar jornada') + '</span></button>';
    h += '<h2 class="t-secao">' + tx('Etapas') + '</h2><ol class="etapas">' + j.experiencias.map(function (x, i) {
      var e = D.exp(x); if (!e) return '';
      var feita = g.p && g.p.concluidas.indexOf(x) >= 0, prox = !feita && x === g.proxima;
      return '<li class="etapa' + (feita ? ' etapa-feita' : '') + (prox ? ' etapa-prox' : '') + '"><span class="etapa-num" aria-hidden="true">' + (feita ? ic('check', 22) : i + 1) + '</span>' +
        '<a class="etapa-txt" href="#/experiencia/' + x + '"><span class="item-tit"><span class="sr">' + tx('Etapa') + ' ' + (i + 1) + ': </span>' + esc(e.titulo) + '</span>' +
        '<span class="item-meta">' + W.dur(e.duracao) + ' · ' + tx(feita ? 'Concluída' : prox ? 'Próxima etapa' : 'Ainda não ouvida') + '</span></a>' +
        '<span class="etapa-acoes"><button class="botao-icone" data-acao="tocar" data-id="' + x + '" aria-label="' + esc(tx('Ouvir') + ' ' + e.titulo) + '">' + ic('play') + '</button>' +
        (feita || !SV.usuario.sessaoAtiva() ? '' : '<button class="botao-icone" data-acao="etapa-feita" data-jornada="' + id + '" data-id="' + x + '" aria-label="' + esc(tx('Marcar como concluída:') + ' ' + e.titulo) + '">' + ic('circle-check') + '</button>') + '</span></li>';
    }).join('') + '</ol><p class="nota">' + tx('Uma etapa conta como concluída quando você ouve pelo menos 90% dela, ou quando você a marca como concluída. Não há prazo nem etapa bloqueada.') + '</p></div>';
    return { html: h, aba: 'jornadas', titulo: j.nome };
  }

  /* ===================================================== SINTONIAS */
  function sintonias() {
    var mix = SOMA.ui.mix, gravadas = D.disponiveis().filter(function (e) { return e.formato === 'sintonias'; }), mist = SV.misturas.todas();
    var h = W.barra() + '<div class="pagina"><h1 class="t-titulo">' + tx('Sintonias') + '</h1><p class="texto-grande">' + tx('Misture até três sons e ajuste o volume de cada um.') + '</p>';
    if (!SOMA.som.disponivel) h += '<p class="cartao aviso-prep">' + tx('Este navegador não permite criar sons. Use as Sintonias gravadas, mais abaixo.') + '</p>';
    else h += '<ul class="ambientes" id="ambientes">' + SOMA.som.AMBIENTES.map(function (a) {
      var on = mix.sel[a[0]] != null;
      return '<li class="cartao ambiente' + (on ? ' ativo' : '') + '"><div class="amb-linha"><span class="amb-ic">' + ic(a[2], 28) + '</span><span class="item-tit">' + a[1] + '</span>' +
        '<button class="botao-icone botao-borda" data-acao="amb" data-tipo="' + a[0] + '" aria-pressed="' + on + '" aria-label="' + (on ? tx('Parar') + ' ' : tx('Tocar') + ' ') + a[1] + '">' + ic(on ? 'pause' : 'play') + '</button></div>' +
        (on ? '<label class="amb-vol"><span>' + tx('Volume') + '</span><input type="range" min="0" max="100" value="' + Math.round(mix.sel[a[0]] * 100) + '" data-vol="' + a[0] + '" aria-label="' + tx('Volume de') + ' ' + a[1] + '"></label>' : '') + '</li>';
    }).join('') + '</ul>' +
      (Object.keys(mix.sel).length ? '<div class="linha-botoes"><button class="botao botao-secundario" data-acao="amb-parar">' + ic('square') + '<span>' + tx('Parar tudo') + '</span></button>' + (SV.usuario.sessaoAtiva() ? '<button class="botao botao-terciario" data-acao="amb-guardar">' + ic('bookmark') + '<span>' + tx('Guardar esta mistura') + '</span></button>' : '') + '</div>' : '') +
      (mist.length ? '<h2 class="t-secao">' + tx('Minhas misturas') + '</h2><ul class="lista">' + mist.map(function (m, i) {
        return '<li class="item"><button class="item-link" data-acao="mix-tocar" data-i="' + i + '">' + W.capaIcone('#34445D', 'audio-lines', 'capa-mini') + '<span class="item-txt"><span class="item-tit">' + esc(m.nome) + '</span><span class="item-meta">' +
          Object.keys(m.sons).map(function (k) { var a = SOMA.som.AMBIENTES.filter(function (x) { return x[0] === k; })[0]; return a ? a[1] : esc(k); }).join(' + ') + '</span></span></button>' +
          '<button class="botao-icone" data-acao="mix-apagar" data-i="' + i + '" aria-label="' + esc(tx('Apagar a mistura') + ' ' + m.nome) + '">' + ic('trash-2') + '</button></li>'; }).join('') + '</ul>' : '') +
      '<p class="nota">' + tx('Estes sons são criados pelo próprio aparelho. Com a tela bloqueada ou no modo silencioso do iPhone, alguns celulares interrompem o som. Para ouvir com a tela bloqueada, prefira as Sintonias gravadas:') + '</p>';
    h += '<h2 class="t-secao">' + tx('Sintonias gravadas') + '</h2>' + W.lista(gravadas) + '</div>';
    return { html: h, aba: SOMA.ui.abaAtual || 'explorar', titulo: tx('Sintonias') };
  }

  /* ===================================================== RESPIRAÇÃO */
  var RESP = {
    leve: { n: 'Leve (4 e 6)', d: 'Puxe o ar em 4 tempos e solte devagar em 6, como quem sopra uma vela sem apagar.', f: [['Puxe o ar', 4, 1], ['Solte devagar', 6, .55]] },
    igual: { n: 'Igual (5 e 5)', d: 'Puxe o ar em 5 tempos e solte em 5, sem parar. Um ritmo calmo, como o vaivém do mar.', f: [['Puxe o ar', 5, 1], ['Solte o ar', 5, .55]] }
  };
  function respirar() {
    var r = SOMA.ui.resp, t = RESP[r.tipo];
    var h = W.barra() + '<div class="pagina pagina-resp"><h1 class="t-titulo">' + tx('Respiração guiada') + '</h1><p class="texto-grande">' + tx('Respire no seu ritmo, sem forçar. Se sentir tontura ou mal-estar, pare e volte a respirar normalmente.') + '</p>' +
      '<div class="chips" role="group" aria-label="' + tx('Tipo de respiração') + '">' + Object.keys(RESP).map(function (k) { return '<button class="chip" data-acao="resp-tipo" data-valor="' + k + '" aria-pressed="' + (k === r.tipo) + '"' + (r.on ? ' disabled' : '') + '>' + tx(RESP[k].n) + '</button>'; }).join('') + '</div>' +
      '<p class="texto2">' + tx(t.d) + '</p><div class="palco" aria-hidden="true"><div class="anel"></div><div class="bola" id="bola"></div></div>' +
      '<p class="fase" id="fase" role="status" aria-live="polite"><b id="fase-nome">' + (r.on ? '' : tx('Pronto para começar')) + '</b><span id="fase-seg"></span></p>' +
      '<div class="linha-botoes linha-centro">' + (r.on
        ? '<button class="botao botao-secundario" data-acao="resp-pausar">' + ic(r.pausado ? 'play' : 'pause') + '<span>' + tx(r.pausado ? 'Continuar' : 'Pausar') + '</span></button><button class="botao botao-terciario" data-acao="resp-encerrar">' + ic('square') + '<span>' + tx('Encerrar') + '</span></button>'
        : '<button class="botao botao-primario botao-grande" data-acao="resp-iniciar">' + ic('play') + '<span>' + tx('Iniciar') + '</span></button>') + '</div>' +
      '<section class="cartao bloco-form"><fieldset><legend class="t-cartao">' + tx('Duração') + '</legend><div class="chips">' + [1, 3, 5, 10].map(function (m) { return '<button type="button" class="chip" data-acao="resp-min" data-valor="' + m + '" aria-pressed="' + (m === r.min) + '">' + m + ' min</button>'; }).join('') + '</div></fieldset>' +
      W.interruptor('tambor', r.tambor, tx('Tambor marcando o ritmo'), tx('uma batida a cada troca'), 'resp-sw') +
      ('speechSynthesis' in window ? W.interruptor('voz', r.voz, tx('Voz do aparelho'), tx('diz quando puxar e soltar'), 'resp-sw') : '') +
      (navigator.vibrate ? W.interruptor('vib', r.vib, tx('Vibração'), tx('a cada troca'), 'resp-sw') : '') + '</section></div>';
    return { html: h, aba: SOMA.ui.abaAtual || 'explorar', titulo: tx('Respiração guiada') };
  }

  SOMA.rotas.registrar({ explorar: explorar, mundo: mundo, categoria: categoria, universo: universo, area: area, necessidade: necessidade, experiencia: experiencia,
    jornadas: jornadas, jornada: jornada, sintonias: sintonias, respirar: respirar });
  SOMA.ui.util.resultadosExplorar = resultadosExplorar;
  SOMA.ui.util.RESP = RESP;

  /* ---------------- respiração e sons gerados ---------------- */
  var RT = null;
  function pararMix() { var m = SOMA.ui.mix; Object.keys(m.sons).forEach(function (k) { m.sons[k].parar(); }); m.sons = {}; m.sel = {}; }
  function tocarAmbiente(tipo, vol) { var m = SOMA.ui.mix; m.sel[tipo] = vol; m.sons[tipo] = SOMA.som.criar(tipo); m.sons[tipo].vol(vol); }
  function respFase() {
    var R = SOMA.ui.resp, f = RESP[R.tipo].f[R.i], bola = document.getElementById('bola');
    R.rest = f[1];
    if (bola) { bola.style.transitionDuration = f[1] + 's'; bola.style.transform = 'scale(' + f[2] + ')'; }
    var n = document.getElementById('fase-nome'), s = document.getElementById('fase-seg'); if (n) n.textContent = tx(f[0]); if (s) s.textContent = f[1];
    if (R.tambor && SOMA.som.disponivel) SOMA.som.batida(null, .55);
    if (R.vib && navigator.vibrate) navigator.vibrate(f[0] === 'Puxe o ar' ? 90 : [40, 70, 40]);
    if (R.voz) SV.voz.falar(tx(f[0]));
  }
  function respTick() {
    var R = SOMA.ui.resp; if (!R.on || R.pausado) return;
    R.total--; R.rest--;
    if (R.total <= 0) { respEncerrar(true); return; }
    if (R.rest <= 0) { R.i = (R.i + 1) % RESP[R.tipo].f.length; respFase(); }
    else { var s = document.getElementById('fase-seg'); if (s) s.textContent = R.rest; if (R.tambor && SOMA.som.disponivel) SOMA.som.batida(null, .2); }
  }
  function respEncerrar(fim) {
    var R = SOMA.ui.resp; clearInterval(RT); R.on = false; R.pausado = false; SV.voz.calar();
    if (SOMA.app.rotaAtual() === 'respirar') { SOMA.app.repintar(); var n = document.getElementById('fase-nome'); if (n && fim) n.textContent = tx('Muito bem. Você concluiu.'); }
  }
  SOMA.ui.sons = { parar: pararMix, respEncerrar: respEncerrar };
  SOMA.pararOutrosSons = function (quem) { if (quem === 'player') { var tinha = Object.keys(SOMA.ui.mix.sel).length; pararMix(); if (SOMA.ui.resp.on) respEncerrar(false); if (tinha && SOMA.app.rotaAtual() === 'sintonias') SOMA.app.repintar(); } };

  SOMA.acoes.registrar({
    'filtro-explorar': function (d) {
      var b = SOMA.ui.busca; b.filtro = b.filtro === d.valor ? '' : d.valor; b.paginas = 1;
      document.querySelectorAll('[data-acao="filtro-explorar"]').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.valor === b.filtro); });
      document.getElementById('resultados').innerHTML = resultadosExplorar();
    },
    'mais-resultados': function () {
      SOMA.ui.busca.paginas = (SOMA.ui.busca.paginas || 1) + 1; var antes = document.querySelectorAll('#resultados .item').length;
      document.getElementById('resultados').innerHTML = resultadosExplorar();
      var novo = document.querySelectorAll('#resultados .item-link')[antes]; if (novo) novo.focus();
    },
    'ouvir-busca': function (d, b) {
      if (SV.voz.ouvindo()) { SV.voz.parar(); return; }
      SOMA.app.confirmarMicrofone(function () {
        b.setAttribute('aria-pressed', 'true'); SOMA.avisar(tx('Pode falar. Estou ouvindo.'));
        SV.voz.ouvir({ aoResultado: function (t) { var c = document.getElementById('campo-busca'); if (c) { c.value = t; SOMA.ui.busca.q = t; SOMA.ui.busca.paginas = 1; document.getElementById('resultados').innerHTML = resultadosExplorar(); } SV.metricas.registrar('busca_voz'); },
          aoErro: function (e) { SOMA.avisar(e === 'negado' ? tx('O microfone não foi liberado. Você pode digitar.') : tx('Não consegui ouvir. Tente de novo ou digite.')); },
          aoTerminar: function () { b.setAttribute('aria-pressed', 'false'); } });
      });
    },
    'jornada-continuar': function (d) {
      var j = D.jornada(d.id); if (!j || !j.disponivel) return;
      var g = SV.jornadas.resumo(j), novo = !g.p; SV.jornadas.iniciar(j.id); if (novo) SV.metricas.registrar('jornada_iniciada', { id: j.id });
      var resto = j.experiencias.filter(function (x) { return !g.p || g.p.concluidas.indexOf(x) < 0; });
      var prox = resto[0] || j.experiencias[0];
      SOMA.player.carregar(D.exp(prox), { tocar: true, desde: SV.historico.posicao(prox) || 0, fila: resto.slice(1) }); SOMA.app.abrirPlayer();
    },
    'etapa-feita': function (d) { SV.jornadas.iniciar(d.jornada); SV.historico.concluir(d.id); SOMA.avisar(tx('Etapa marcada como concluída.')); SOMA.app.repintar(); },
    amb: function (d) {
      var m = SOMA.ui.mix;
      if (m.sel[d.tipo] != null) { m.sons[d.tipo].parar(); delete m.sons[d.tipo]; delete m.sel[d.tipo]; }
      else { if (Object.keys(m.sel).length >= 3) { SOMA.avisar(tx('No máximo três sons ao mesmo tempo.')); return; } SOMA.player.pausar(); if (SOMA.ui.resp.on) respEncerrar(false); tocarAmbiente(d.tipo, .6); }
      SOMA.app.repintar(); var foco = document.querySelector('[data-acao="amb"][data-tipo="' + d.tipo + '"]'); if (foco) foco.focus({ preventScroll: true });
    },
    'amb-parar': function () { pararMix(); SOMA.app.repintar(); },
    'amb-guardar': function () { SOMA.app.folha(tx('Guardar esta mistura'), SOMA.app.formNome('mix-nome', tx('Nome da mistura'), '', tx('Guardar'))); },
    'mix-tocar': function (d) { var mm = SV.misturas.todas()[+d.i]; if (!mm) return; pararMix(); SOMA.player.pausar(); Object.keys(mm.sons).forEach(function (k) { tocarAmbiente(k, mm.sons[k]); }); SOMA.app.repintar(); },
    'mix-apagar': function (d) { SV.misturas.apagar(+d.i); SOMA.app.repintar(); },
    'resp-tipo': function (d) { SOMA.ui.resp.tipo = d.valor; SOMA.app.repintar(); },
    'resp-min': function (d) { SOMA.ui.resp.min = +d.valor; if (SOMA.ui.resp.on) SOMA.ui.resp.total = SOMA.ui.resp.min * 60; SOMA.app.repintar(); },
    'resp-sw': function (d, b) { SOMA.ui.resp[d.k] = !SOMA.ui.resp[d.k]; b.setAttribute('aria-checked', SOMA.ui.resp[d.k]); },
    'resp-iniciar': function () { var R = SOMA.ui.resp; SOMA.player.pausar(); pararMix(); R.on = true; R.pausado = false; R.i = 0; R.total = R.min * 60; SOMA.app.repintar(); respFase(); clearInterval(RT); RT = setInterval(respTick, 1000); },
    'resp-pausar': function () { var nm = document.getElementById('fase-nome'), keep = nm && nm.textContent; SOMA.ui.resp.pausado = !SOMA.ui.resp.pausado; SOMA.app.repintar(); var n2 = document.getElementById('fase-nome'); if (n2) n2.textContent = SOMA.ui.resp.pausado ? tx('Pausado') : keep; },
    'resp-encerrar': function () { respEncerrar(false); }
  });
  SOMA.formularios.registrar({
    busca: function (f) { f.querySelector('input').blur(); },
    'mix-nome': function (f, val) { if (!val) return SOMA.app.erroFolha(tx('Escreva um nome.')); var sons = {}; Object.keys(SOMA.ui.mix.sel).forEach(function (k) { sons[k] = SOMA.ui.mix.sel[k]; }); SV.misturas.guardar(val, sons); SOMA.app.fecharFolha(); SOMA.app.repintar(); SOMA.avisar(tx('Mistura guardada.')); }
  });
  SOMA.app = SOMA.app || {};
  SOMA.ui.aoDigitar = SOMA.ui.aoDigitar || [];
  SOMA.ui.aoDigitar.push(function (t) {
    if (t.id === 'campo-busca') { SOMA.ui.busca.q = t.value; SOMA.ui.busca.paginas = 1; clearTimeout(SOMA.ui._tb); SOMA.ui._tb = setTimeout(function () { var r = document.getElementById('resultados'); if (r) r.innerHTML = resultadosExplorar(); }, 150); }
    if (t.dataset && t.dataset.vol) { var m = SOMA.ui.mix, v = t.value / 100; m.sel[t.dataset.vol] = v; if (m.sons[t.dataset.vol]) m.sons[t.dataset.vol].vol(v); }
  });
})();
