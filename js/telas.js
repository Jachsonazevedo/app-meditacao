/* SOMA - telas. Cada função devolve { html, aba, titulo, semNav }.
   As telas só desenham: os dados chegam pelos serviços (js/servicos.js) e os textos novos por SOMA.t (dados/textos.pt-BR.js). */
(function () {
  var SV = SOMA.servicos, D = SV.catalogo, R = SV.recomendacoes, M = SOMA.CONFIG.marca, tx = SOMA.t;
  var ic = function (n, t, r) { return SOMA.icone(n, { tamanho: t || 24, rotulo: r }); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var mmss = function (s) { s = Math.max(0, Math.floor(s || 0)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  var dur = function (s) { if (!s) return ''; var m = Math.max(1, Math.round(s / 60)); return m + ' min'; };
  var horas = function (s) { var m = Math.round((s || 0) / 60); if (m < 60) return m + ' min'; return Math.floor(m / 60) + ' h ' + (m % 60) + ' min'; };
  var formato = function (e) { return (D.formato(e.formato) || {}).nome || ''; };
  var S = function () { return SV.retrato(); };   /* só para LER; alterações passam pelos serviços */

  /* ---------- marca ---------- */
  function simbolo(t) {
    return '<svg class="simbolo" width="' + (t || 32) + '" height="' + (t || 32) + '" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
      '<circle cx="24" cy="24" r="4.5" fill="var(--marca-ponto)"/>' +
      '<circle cx="24" cy="24" r="11" fill="none" stroke="currentColor" stroke-width="3"/>' +
      '<circle cx="24" cy="24" r="17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-dasharray="80 26.8" transform="rotate(-62 24 24)"/>' +
      '<circle cx="24" cy="24" r="22.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-dasharray="52 89.4" transform="rotate(-28 24 24)" opacity=".5"/></svg>';
  }
  function logo(cls) { return '<span class="logo ' + (cls || '') + '" role="img" aria-label="' + esc(M.nomeExibicao) + '">' + simbolo(34) + '<span class="logo-txt" aria-hidden="true">' + esc(M.nome) + '</span></span>'; }
  function paisagem() {
    return '<svg class="paisagem" viewBox="0 0 400 230" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Montanhas ao amanhecer, com o sol nascendo atrás">' +
      '<rect width="400" height="230" fill="#F2E9D9"/>' +
      '<g fill="none" stroke="#B58A4C" opacity=".35"><circle cx="268" cy="118" r="44"/><circle cx="268" cy="118" r="62"/><circle cx="268" cy="118" r="82"/></g>' +
      '<circle cx="268" cy="118" r="28" fill="#D6B47E"/>' +
      '<path d="M0 150 C60 118 110 128 160 140 S260 112 320 124 S380 130 400 120 V230 H0Z" fill="#48796C" opacity=".55"/>' +
      '<path d="M0 170 C70 148 130 158 190 168 S300 146 360 156 L400 160 V230 H0Z" fill="#2E5D50"/>' +
      '<path d="M0 196 C80 178 150 188 220 194 S340 182 400 190 V230 H0Z" fill="#183F35"/></svg>';
  }

  /* ---------- peças ---------- */
  function capa(cor, icone, cls) {
    return '<div class="capa ' + (cls || '') + '" style="--cor:' + cor + '" aria-hidden="true"><svg class="capa-fundo" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">' +
      '<circle cx="80" cy="20" r="14"/><circle cx="80" cy="20" r="28"/><circle cx="80" cy="20" r="42"/><circle cx="80" cy="20" r="58"/><circle cx="80" cy="20" r="76"/></svg>' +
      SOMA.icone(icone || 'audio-lines', { tamanho: 48, traco: 1.6 }) + '</div>';
  }
  function capaExp(e, cls) { return e.capa ? '<img class="capa ' + (cls || '') + '" src="' + esc(e.capa) + '" alt="" loading="lazy">' : capa(D.corDe(e), e.icone, cls); }
  function seloPrep() { return '<span class="selo selo-prep">' + ic('clock', 16) + tx('selo.emPreparacao') + '</span>'; }
  function meta(e) { return e.disponivel ? esc(formato(e)) + ' · ' + dur(e.duracao) : esc(formato(e)) + ' · ' + seloPrep(); }
  function item(e, o) {
    o = o || {};
    var feito = S().concluidas[e.id] && !o.semEstado;
    return '<li class="item' + (e.disponivel ? '' : ' item-prep') + '"><a class="item-link" href="#/experiencia/' + e.id + '">' + capaExp(e, 'capa-mini') +
      '<span class="item-txt">' + (o.rotulo ? '<span class="item-rot">' + o.rotulo + '</span>' : '') + '<span class="item-tit">' + esc(e.titulo) + '</span>' +
      '<span class="item-meta">' + meta(e) + (feito ? ' · <span class="selo selo-ok">' + ic('check', 16) + 'Ouvida</span>' : '') + '</span></span></a>' +
      (e.disponivel ? '<button class="botao-icone item-play" data-acao="tocar" data-id="' + e.id + '"' + (o.fila ? ' data-fila="' + o.fila + '"' : '') + ' aria-label="Ouvir ' + esc(e.titulo) + '">' + ic('play', 24) + '</button>' : '') + '</li>';
  }
  function lista(itens, o) { return itens.length ? '<ul class="lista">' + itens.map(function (e) { return item(e, o); }).join('') + '</ul>' : ''; }
  /* 'principal' = este aviso é a tela inteira: o título vira o título da página (h1) */
  function vazio(icone, titulo, texto, botao, principal) {
    var t = principal ? 'h1' : 'p';
    return '<div class="vazio">' + ic(icone, 32) + '<' + t + ' class="vazio-tit">' + titulo + '</' + t + '><p>' + texto + '</p>' + (botao || '') + '</div>';
  }
  function barra(rotulo, titulo) {
    return '<div class="barra-topo"><button class="botao-voltar" data-acao="voltar">' + ic('arrow-left', 24) + '<span>Voltar</span></button>' +
      (titulo ? '<span class="barra-tit" aria-hidden="true">' + esc(titulo) + '</span>' : '') + '</div>';
  }
  function avatar(cls) {
    var p = S().perfil;
    if (p.foto) return '<span class="avatar ' + (cls || '') + '"><img src="' + esc(p.foto) + '" alt=""></span>';
    if (p.nome) return '<span class="avatar ' + (cls || '') + '" aria-hidden="true">' + esc(p.nome.trim().charAt(0).toUpperCase()) + '</span>';
    return '<span class="avatar ' + (cls || '') + '">' + ic('user-round', 24) + '</span>';
  }
  function momento() {
    var p = R.parteDoDia(), k = p === 'dia' ? 'tarde' : p;
    return { id: p, oi: tx('saudacao.' + k), rotulo: tx('momento.' + k) };
  }
  /* jornadas sem capa própria usam a capa editorial padrão (só as disponíveis; as em preparação ficam com ícone) */
  function capaJornada(j, cls) {
    var f = j.capa || (j.disponivel && D.capasPadrao().jornada);
    return f ? '<img class="capa ' + cls + '" src="' + esc(f) + '" width="480" height="480" alt="" loading="lazy" decoding="async">' : capa(D.universo(j.categoria).cor, j.icone, cls);
  }
  function progressoJornada(j) { return SV.jornadas.resumo(j); }
  function barraProgresso(pct, rotulo) {
    return '<div class="progresso" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="' + esc(rotulo) + '"><i style="width:' + pct + '%"></i></div>';
  }
  function cartaoJornada(j) {
    var g = progressoJornada(j), mins = j.experiencias.reduce(function (a, id) { var e = D.exp(id); return a + ((e && e.duracao) || 0); }, 0);
    return '<li><a class="cartao jornada-cartao" href="#/jornada/' + j.id + '">' + capaJornada(j, 'capa-mini') +
      '<span class="item-txt"><span class="item-tit">' + esc(j.nome) + '</span><span class="item-meta">' +
      (j.disponivel ? g.total + ' experiências · cerca de ' + dur(mins) : (j.planejadas || '') + ' experiências · ' + seloPrep()) + '</span>' +
      (g.p ? barraProgresso(g.pct, g.feitas + ' de ' + g.total + ' concluídas') : '') + '</span>' + ic('chevron-right', 24) + '</a></li>';
  }

  /* ===================================================== INÍCIO
     Organizada em torno da pergunta "Como você está hoje?". Cada opção leva a conteúdos reais;
     quando ainda não há áudio para uma opção, ela aparece marcada como "Em preparação". */
  function inicio() {
    var s = S(), m = momento(), nome = s.perfil.nome;
    var hoje = R.experienciaDeHoje(m.id), descanso = R.descanso(hoje);
    var jUlt = R.jornadaEmAndamento(), jSug = R.jornadaSugerida(), g = jSug && progressoJornada(jSug);
    var voz = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    var wpp = SOMA.CONFIG.whatsapp;
    var h = '';
    /* 1. cabeçalho com a pergunta */
    h += '<header class="topo-inicio"><div class="topo-linha">' + logo('logo-claro') +
      '<a class="botao-avatar" href="#/espaco" aria-label="' + tx('nav.espaco') + '">' + avatar() + '</a></div>' +
      '<p class="saudacao-mini">' + m.oi + (nome ? ', ' + esc(nome) : '') + '!</p>' +
      '<h1 class="saudacao" id="t-pergunta">' + tx('inicio.pergunta') + '</h1><p class="inspira">' + tx('inicio.complemento') + '</p></header>';
    h += '<div class="pagina">';
    /* 2. o que a pessoa quer melhorar */
    h += '<section aria-label="' + tx('inicio.opcoes') + '"><ul class="grade-int">' + D.intencoes().map(function (i) {
      var n = i.necessidade;
      return '<li><a class="cartao int' + (i.disponiveis ? '' : ' int-prep') + '" href="#/necessidade/' + n.id + '" style="--cor:' + n.cor + '"><span class="nec-ic">' + ic(n.icone, 30) + '</span>' +
        '<span class="int-txt"><span class="nec-tit">' + esc(i.frase) + '</span>' + (i.disponiveis ? '' : seloPrep()) + '</span></a></li>';
    }).join('') + '</ul></section>';
    /* 3. meu guia */
    h += '<section class="cartao guia-cartao" aria-labelledby="t-guia"><div class="guia-cab"><span class="guia-ic">' + ic('message-circle-heart', 28) + '</span>' +
      '<div><h2 id="t-guia" class="t-cartao">' + tx('inicio.guiaTitulo') + '</h2><p class="texto2">' + tx('inicio.guiaTexto') + '</p></div></div>' +
      '<div class="linha-botoes"><a class="botao botao-primario botao-cresce" href="#/guia">' + ic('message-circle') + '<span>' + tx('inicio.guiaBotao') + '</span></a>' +
      (voz ? '<button class="botao-icone botao-borda" data-acao="guia-voz" aria-label="' + tx('inicio.guiaVoz') + '">' + ic('mic') + '</button>' : '') + '</div></section>';
    /* 4. experiência de hoje */
    if (hoje) h += '<section aria-labelledby="t-hoje"><h2 id="t-hoje" class="t-secao">' + tx('inicio.hoje') + '</h2>' +
      '<article class="cartao destaque"><a class="destaque-capa" href="#/experiencia/' + hoje.id + '" tabindex="-1" aria-hidden="true">' + capaExp(hoje, 'capa-larga') + '</a>' +
      '<div class="destaque-corpo"><p class="meta">' + m.rotulo + ' · ' + esc(formato(hoje)) + ' · ' + dur(hoje.duracao) + '</p>' +
      '<h3 class="t-cartao"><a href="#/experiencia/' + hoje.id + '">' + esc(hoje.titulo) + '</a></h3><p class="desc">' + esc(hoje.descricao) + '</p>' +
      '<button class="botao botao-primario" data-acao="tocar" data-id="' + hoje.id + '">' + ic('play') + '<span>' + tx('inicio.ouvirAgora') + '</span></button></div></article></section>';
    /* 5. meu momento */
    h += secaoMomento(m.id);
    /* 6. jornada */
    if (jSug) h += '<section aria-labelledby="t-jornada"><h2 id="t-jornada" class="t-secao">' + tx(jUlt ? 'inicio.jornadaContinuar' : 'inicio.jornadaComecar') + '</h2>' +
      '<article class="cartao jornada-destaque">' + capaJornada(jSug, 'capa-mini') + '<div class="item-txt">' +
      '<h3 class="t-cartao"><a href="#/jornada/' + jSug.id + '">' + esc(jSug.nome) + '</a></h3>' +
      '<p class="meta">' + (g.p ? 'Etapa ' + Math.min(g.feitas + 1, g.total) + ' de ' + g.total : g.total + ' experiências, no seu ritmo') + '</p>' +
      barraProgresso(g.pct, g.feitas + ' de ' + g.total + ' concluídas') + '</div>' +
      '<button class="botao botao-secundario botao-cheio" data-acao="jornada-continuar" data-id="' + jSug.id + '">' + ic('play') + '<span>' + (g.p ? 'Continuar' : 'Começar jornada') + '</span></button></article></section>';
    /* 7. os quatro pilares, sempre com a explicação simples */
    if (D.pilares().length) h += '<section aria-labelledby="t-pilares"><h2 id="t-pilares" class="t-secao">' + tx('inicio.pilaresTitulo') + '</h2><p class="texto2">' + tx('inicio.pilaresTexto') + '</p><ol class="pilares">' +
      D.pilares().map(function (p, i) {
        return '<li class="pilar"><span class="pilar-ic">' + ic(p.icone, 28) + '</span><span class="item-txt"><span class="item-tit"><span class="sr">' + (i + 1) + '. </span>' + esc(p.nome) + '</span><span class="pilar-exp">' + esc(p.explicacao) + '</span></span></li>';
      }).join('') + '</ol></section>';
    /* 8. universos */
    h += '<section aria-labelledby="t-desc"><div class="secao-cab"><h2 id="t-desc" class="t-secao">' + tx('inicio.universosTitulo') + '</h2><a class="link-ver" href="#/explorar">' + tx('inicio.verTodos') + ic('chevron-right', 20) + '</a></div><ul class="grade-desc">' +
      D.destaques().map(function (d) {
        return '<li><a class="cartao desc-cartao" href="' + esc(d.link) + '"><img class="foto-desc" src="' + esc(d.imagem) + '" width="640" height="360" alt="" loading="lazy" decoding="async"><span class="nec-tit">' + esc(d.titulo) + '</span></a></li>'; }).join('') + '</ul></section>';
    /* 9. descanso */
    if (descanso) h += '<section aria-labelledby="t-desc2" class="cartao descanso' + (m.id === 'noite' ? ' descanso-noite' : '') + '"><div class="descanso-cab">' + ic('moon', 28) +
      '<h2 id="t-desc2" class="t-secao">' + tx('inicio.descanso') + '</h2></div>' +
      '<p class="descanso-tit"><a href="#/experiencia/' + descanso.id + '">' + esc(descanso.titulo) + '</a></p><p>' + esc(descanso.descricao) + '</p>' +
      '<div class="linha-botoes"><button class="botao botao-claro" data-acao="tocar" data-id="' + descanso.id + '">' + ic('play') + '<span>Ouvir · ' + dur(descanso.duracao) + '</span></button>' +
      '<a class="botao botao-contorno-claro" href="#/sintonias">' + ic('audio-lines') + '<span>' + tx('inicio.misturar') + '</span></a></div></section>';
    /* 10. WhatsApp */
    h += '<section class="cartao wpp" aria-labelledby="t-wpp">' + ic('message-circle', 32) + '<div><h2 id="t-wpp" class="t-cartao">' + tx('inicio.whatsapp') + '</h2>' +
      (wpp.numero ? '<a class="botao botao-secundario" href="https://wa.me/' + encodeURIComponent(wpp.numero) + '?text=' + encodeURIComponent(wpp.mensagemInicial) + '" target="_blank" rel="noopener noreferrer">' + tx('inicio.whatsappAbrir') + '</a>'
        : '<p class="texto2">' + tx('inicio.whatsappPrep') + '</p>' + seloPrep()) + '</div></section>';
    h += '<p class="rodape"><a href="#/espaco/ajuda">' + tx('inicio.rodape') + '</a></p></div>';
    return { html: h, aba: 'inicio', titulo: tx('nav.inicio'), classe: 'tela-inicio' };
  }

  /* ===================================================== MEU MOMENTO
     A sequência é montada pelo serviço de recomendações, só com áudios reais. */
  function tempoReal(s) { var m = Math.floor(s / 60), x = Math.round(s % 60); return m + ' min' + (x ? ' ' + x + ' s' : ''); }
  function secaoMomento(mom) {
    var sel = (SOMA.ui.momento || {}).min || 0, d = R.duracoesMomento(mom), ok = d.disponiveis, falta = d.futuras;
    if (!ok.length) return '';
    var h = '<section class="cartao momento" aria-labelledby="t-momento"><div class="momento-cab"><span class="guia-ic">' + ic('audio-lines', 28) + '</span><div><h2 id="t-momento" class="t-cartao">' + tx('inicio.momentoTitulo') + '</h2>' +
      '<p class="texto2">' + tx('inicio.momentoTexto') + '</p></div></div>' +
      '<div class="chips" role="group" aria-label="' + tx('inicio.momentoGrupo') + '">' + ok.map(function (m) { return '<button class="chip" data-acao="momento" data-valor="' + m + '" aria-pressed="' + (sel === m) + '">' + tx('inicio.momentoMinutos', { n: m }) + '</button>'; }).join('') + '</div>';
    if (sel && ok.indexOf(sel) >= 0) {
      var r = R.montarMomento(sel, mom);
      h += '<ol class="momento-fila">' + r.itens.map(function (e) { return '<li><span class="item-tit">' + esc(e.titulo) + '</span><span class="item-meta">' + mmss(e.duracao) + '</span></li>'; }).join('') + '</ol>' +
        '<p class="meta">' + tx('inicio.momentoDuracao', { tempo: tempoReal(r.total), n: r.itens.length }) + '</p>' +
        '<button class="botao botao-primario botao-cheio" data-acao="momento-ouvir" data-valor="' + sel + '">' + ic('play') + '<span>' + tx('inicio.momentoOuvir') + '</span></button>';
    }
    if (falta.length) h += '<p class="nota">' + tx('inicio.momentoFuturo', { lista: falta.join(' e ') }) + '</p>';
    return h + '</section>';
  }

  /* ===================================================== EXPLORAR */
  var FILTROS_DUR = [['ate10', 'Até 10 minutos'], ['10a20', '10 a 20 minutos'], ['mais20', 'Mais de 20 minutos']];
  function passaDuracao(e, f) {
    if (!f) return true; if (!e.duracao) return false; var m = e.duracao / 60;
    return f === 'ate10' ? m <= 10 : f === '10a20' ? (m > 10 && m <= 20) : m > 20;
  }
  function chipsDuracao(atual, acao) {
    return '<div class="chips" role="group" aria-label="Filtrar por duração">' + FILTROS_DUR.map(function (f) {
      return '<button class="chip" data-acao="' + acao + '" data-valor="' + f[0] + '" aria-pressed="' + (atual === f[0]) + '">' + f[1] + '</button>';
    }).join('') + '</div>';
  }
  function resultadosExplorar() {
    var b = SOMA.ui.busca, q = b.q.trim(), h = '';
    if (q || b.dur) {
      var r = (q ? D.buscar(q) : D.ordenar(D.todas())).filter(function (e) { return passaDuracao(e, b.dur); });
      h += '<h2 class="t-secao" id="t-res">' + (r.length ? r.length + (r.length === 1 ? ' resultado' : ' resultados') : 'Nada encontrado') + '</h2>';
      var pg = D.pagina(r, 12, b.paginas || 1);
      h += r.length ? lista(pg.itens) + (pg.temMais ? '<button class="botao botao-secundario botao-cheio botao-mais" data-acao="mais-resultados">' + ic('plus') + '<span>Mostrar mais (' + (pg.total - pg.itens.length) + ')</span></button>' : '')
        : '<p class="texto2">Tente outra palavra, como “calma”, “sono”, “história” ou “dinheiro”.</p>';
      return h;
    }
    h += '<section aria-labelledby="t-son"><a class="cartao sintonias-cartao" href="#/sintonias">' + capa('#34445D', 'audio-lines', 'capa-mini') +
      '<span class="item-txt"><span class="item-tit">Sintonias</span><span class="item-meta">Misture sons da natureza e ambientes sonoros</span></span>' + ic('chevron-right') + '</a></section>';
    var procuras = D.necessidades().map(function (n) { var l = D.daNecessidade(n.id); return { n: n, total: l.length, disp: l.filter(function (e) { return e.disponivel; }).length }; })
      .filter(function (x) { return x.total > 0; }).sort(function (a, b) { return (b.disp ? 1 : 0) - (a.disp ? 1 : 0); });
    h += '<h2 class="t-secao" id="t-proc">O que você procura</h2><ul class="lista-proc">' + procuras.map(function (x) {
      return '<li><a class="cartao proc" href="#/necessidade/' + x.n.id + '" style="--cor:' + x.n.cor + '"><span class="nec-ic">' + ic(x.n.icone, 26) + '</span><span class="item-txt"><span class="item-tit">' + esc(x.n.nome) + '</span>' +
        '<span class="item-meta">' + (x.disp ? x.disp + ' para ouvir agora' : tx('selo.emPreparacao')) + '</span></span>' + ic('chevron-right') + '</a></li>';
    }).join('') + '</ul>';
    h += '<h2 class="t-secao" id="t-univ">Por assunto</h2><ul class="lista-univ">' + D.universos().map(function (u) {
      var n = D.doUniverso(u.id), disp = n.filter(function (e) { return e.disponivel; }).length;
      return '<li><a class="cartao univ" href="#/universo/' + u.id + '">' + capa(u.cor, u.icone, 'capa-mini') + '<span class="item-txt"><span class="item-tit">' + esc(u.nome) + '</span>' +
        '<span class="item-meta">' + esc(u.descricao) + '</span><span class="item-meta">' + (disp ? disp + ' para ouvir agora' : 'Conteúdos em preparação') + '</span></span>' + ic('chevron-right') + '</a></li>';
    }).join('') + '</ul>';
    return h;
  }
  function explorar() {
    var b = SOMA.ui.busca;
    var h = '<div class="pagina"><h1 class="t-titulo">Explorar</h1>' +
      '<form class="busca" role="search" data-form="busca" action="#"><label for="campo-busca" class="sr">O que você deseja aprender ou ouvir?</label>' +
      '<span class="busca-ic">' + ic('search') + '</span><input id="campo-busca" type="search" placeholder="O que você deseja aprender ou ouvir?" value="' + esc(b.q) + '" autocomplete="off" enterkeyhint="search">' +
      '</form>' + chipsDuracao(b.dur, 'filtro-dur') + '<div id="resultados" aria-live="polite">' + resultadosExplorar() + '</div></div>';
    return { html: h, aba: 'explorar', titulo: 'Explorar' };
  }

  /* ===================================================== UNIVERSO e NECESSIDADE */
  function listaFiltrada(base, f) {
    return base.filter(function (e) { return (!f.tipo || e.formato === f.tipo) && passaDuracao(e, f.dur); });
  }
  function universo(id) {
    var u = D.universo(id); if (!u) return naoEncontrado();
    var f = SOMA.ui.filtroUniverso[id] || (SOMA.ui.filtroUniverso[id] = { tipo: '', dur: '' });
    var base = D.doUniverso(id), tipos = [];
    base.forEach(function (e) { if (tipos.indexOf(e.formato) < 0) tipos.push(e.formato); });
    var js = D.jornadasDe(id);
    var h = barra() + '<div class="pagina"><div class="hero">' + capa(u.cor, u.icone, 'capa-hero') + '<div><h1 class="t-titulo">' + esc(u.nome) + '</h1><p class="texto-grande">' + esc(u.descricao) + '</p></div></div>';
    if (id === 'corpo') h += '<section aria-labelledby="t-ferr"><h2 class="t-secao" id="t-ferr">Respiração e relaxamento</h2><ul class="lista">' +
      '<li class="item"><a class="item-link" href="#/respirar">' + capa('#48796C', 'wind', 'capa-mini') + '<span class="item-txt"><span class="item-tit">Respiração guiada</span><span class="item-meta">Ritmo suave, de 1 a 10 minutos</span></span></a></li>' +
      '<li class="item"><a class="item-link" href="#/sintonias">' + capa('#34445D', 'audio-lines', 'capa-mini') + '<span class="item-txt"><span class="item-tit">Sintonias</span><span class="item-meta">Misture sons para relaxar</span></span></a></li></ul></section>';
    if (js.length) h += '<section aria-labelledby="t-jor"><h2 class="t-secao" id="t-jor">Jornadas</h2><ul class="lista-jornadas">' + js.map(cartaoJornada).join('') + '</ul></section>';
    h += '<section aria-labelledby="t-exp"><h2 class="t-secao" id="t-exp">Experiências</h2>';
    if (tipos.length > 1) h += '<div class="chips" role="group" aria-label="Filtrar por tipo">' + tipos.map(function (t) {
      return '<button class="chip" data-acao="filtro-tipo" data-univ="' + id + '" data-valor="' + t + '" aria-pressed="' + (f.tipo === t) + '">' + esc(D.formato(t).nome) + '</button>'; }).join('') + '</div>';
    h += chipsDuracao(f.dur, 'filtro-dur-univ" data-univ="' + id) + '<div id="lista-univ" aria-live="polite">' + (function () {
      var l = listaFiltrada(base, f); return l.length ? lista(l) : '<p class="texto2">Nenhum conteúdo com esse filtro.</p>'; })() + '</div></section></div>';
    return { html: h, aba: 'explorar', titulo: u.nome };
  }
  function necessidade(id) {
    var n = D.necessidade(id); if (!n) return naoEncontrado();
    var l = D.daNecessidade(id), disp = l.filter(function (e) { return e.disponivel; }), prep = l.filter(function (e) { return !e.disponivel; });
    var h = barra() + '<div class="pagina"><div class="hero hero-nec" style="--cor:' + n.cor + '"><span class="nec-ic nec-ic-g">' + ic(n.icone, 40) + '</span><div><h1 class="t-titulo">' + esc(n.nome) + '</h1>' +
      '<p class="texto-grande">' + (disp.length ? 'Escolha uma experiência para este momento.' : 'Os conteúdos para este momento estão em preparação.') + '</p></div></div>';
    if (disp.length) h += '<section aria-labelledby="t-agora"><h2 class="t-secao" id="t-agora">Para ouvir agora</h2>' + lista(disp) + '</section>';
    if (id === 'acalmar' || id === 'dormir') h += '<section aria-labelledby="t-mais"><h2 class="t-secao" id="t-mais">Também ajuda</h2><ul class="lista">' +
      '<li class="item"><a class="item-link" href="#/respirar">' + capa('#48796C', 'wind', 'capa-mini') + '<span class="item-txt"><span class="item-tit">Respiração guiada</span><span class="item-meta">Ritmo suave, de 1 a 10 minutos</span></span></a></li>' +
      '<li class="item"><a class="item-link" href="#/sintonias">' + capa('#34445D', 'audio-lines', 'capa-mini') + '<span class="item-txt"><span class="item-tit">Sintonias</span><span class="item-meta">Misture sons para relaxar</span></span></a></li></ul></section>';
    if (prep.length) h += '<section aria-labelledby="t-prep"><h2 class="t-secao" id="t-prep">Em preparação</h2>' + lista(prep) + '</section>';
    if (!disp.length) h += '<div class="cartao aviso-prep"><p><strong>Ainda não há áudio para este tema.</strong> Enquanto isso, o seu guia pode indicar algo que já está disponível.</p>' +
      '<div class="linha-botoes"><a class="botao botao-primario" href="#/guia">' + ic('message-circle') + '<span>Conversar com meu guia</span></a><a class="botao botao-secundario" href="#/explorar">Ver o que já existe</a></div></div>';
    h += '</div>';
    return { html: h, aba: 'inicio', titulo: n.nome };
  }
  /* Área de conhecimento: a outra maneira de organizar o mesmo catálogo. */
  function area(id) {
    var a = D.area(id); if (!a) return naoEncontrado();
    var l = D.daArea(id), disp = l.filter(function (e) { return e.disponivel; }), prep = l.filter(function (e) { return !e.disponivel; });
    var h = barra() + '<div class="pagina"><p class="meta">Área de conhecimento</p><h1 class="t-titulo">' + esc(a.nome) + '</h1>' +
      '<p class="texto-grande">' + (disp.length ? 'Conteúdos desta área que você já pode ouvir.' : 'Os conteúdos desta área estão em preparação.') + '</p>';
    if (disp.length) h += '<section aria-labelledby="t-agora"><h2 class="t-secao" id="t-agora">Para ouvir agora</h2>' + lista(disp) + '</section>';
    if (prep.length) h += '<section aria-labelledby="t-prep"><h2 class="t-secao" id="t-prep">Em preparação</h2>' + lista(prep) + '</section>';
    if (!l.length) h += vazio('book-open', 'Nada por aqui ainda', 'Esta área vai receber conteúdos nas próximas versões.', '<a class="botao botao-secundario" href="#/explorar">Explorar</a>');
    return { html: h + '</div>', aba: 'explorar', titulo: a.nome };
  }

  /* ===================================================== EXPERIÊNCIA */
  function experiencia(id) {
    var e = D.exp(id); if (!e) return naoEncontrado();
    var u = D.universo(e.universo) || {}, pos = SV.historico.posicao(id), fav = SV.favoritos.tem(id), seg = e.seguranca, avisos = [];
    if (seg.ambienteTranquilo) avisos.push(['home', 'Ouça num lugar tranquilo']);
    if (seg.fones) avisos.push(['headphones', 'Melhor com fones de ouvido']);
    if (seg.olhosFechados) avisos.push(['eye', 'Pode ser ouvida de olhos fechados']);
    if (seg.atencaoExclusiva) avisos.push(['shield-check', 'Exige atenção total: não ouça dirigindo']);
    if (seg.aviso) avisos.push(['info', seg.aviso]);
    var h = barra() + '<div class="pagina pagina-exp"><div class="exp-capa">' + capaExp(e, 'capa-exp') + '</div><div class="exp-corpo">' +
      '<p class="meta"><a href="#/universo/' + u.id + '">' + esc(u.nome) + '</a> · ' + esc(formato(e)) + '</p><h1 class="t-titulo">' + esc(e.titulo) + '</h1>' +
      '<p class="meta">' + (e.disponivel ? ic('clock', 18) + ' ' + dur(e.duracao) + (e.repetir ? ' · repete até você parar' : '') : seloPrep()) + (e.narrador ? ' · Narração: ' + esc(e.narrador) : '') + '</p>' +
      (e.objetivo ? '<p class="objetivo"><strong>Objetivo:</strong> ' + esc(e.objetivo) + '</p>' : '') + '<p class="texto-grande">' + esc(e.descricao) + '</p>';
    if (avisos.length) h += '<ul class="avisos-exp">' + avisos.map(function (a) { return '<li>' + ic(a[0], 20) + '<span>' + esc(a[1]) + '</span></li>'; }).join('') + '</ul>';
    if (e.disponivel) {
      h += '<div class="pilha-botoes">';
      if (pos > 10) h += '<button class="botao botao-primario botao-cheio" data-acao="tocar" data-id="' + id + '" data-desde="' + pos + '">' + ic('play') + '<span>Continuar de onde parei (' + mmss(pos) + ')</span></button>' +
        '<button class="botao botao-secundario botao-cheio" data-acao="tocar" data-id="' + id + '" data-desde="0">' + ic('rotate-ccw') + '<span>Começar do início</span></button>';
      else h += '<button class="botao botao-primario botao-cheio botao-grande" data-acao="tocar" data-id="' + id + '" data-desde="0">' + ic('play') + '<span>Ouvir agora</span></button>';
      h += '<button class="botao botao-secundario botao-cheio" data-acao="favorito" data-id="' + id + '" aria-pressed="' + fav + '">' + SOMA.icone('heart', { tamanho: 24 }) + '<span>' + (fav ? 'Salvo nos favoritos' : 'Salvar nos favoritos') + '</span></button>' +
        '<div class="linha-botoes"><button class="botao botao-terciario" data-acao="add-lista" data-id="' + id + '">' + ic('list-plus') + '<span>Pôr numa lista</span></button>' +
        '<button class="botao botao-terciario" data-acao="compartilhar" data-id="' + id + '">' + ic('share-2') + '<span>Compartilhar</span></button></div>' +
        (SV.audios.baixavel(e) ? '<button class="botao botao-terciario botao-cheio" data-acao="baixar" data-id="' + id + '" id="botao-baixar">' + ic('download') + '<span>Baixar para ouvir sem internet</span></button>' : '') + '</div>';
    } else {
      h += '<div class="cartao aviso-prep"><p><strong>Este conteúdo está em preparação.</strong> Ele aparece aqui para mostrar o que vem por aí, mas ainda não pode ser ouvido.</p>' +
        '<a class="botao botao-secundario" href="#/necessidade/' + (e.necessidades[0] || 'acalmar') + '">Ver o que já está disponível</a></div>';
    }
    var cls = D.classificacao(e.classificacao);
    var ars = e.areas.map(function (a) { var x = D.area(a); return '<a href="#/area/' + x.id + '">' + esc(x.nome) + '</a>'; }).join(', ');
    var pil = [e.pilar].concat(e.pilares).filter(Boolean).map(function (p) { var x = D.pilar(p); return esc(x.nome) + ' (' + esc(x.explicacao.replace(/\.$/, '').toLowerCase()) + ')'; }).join('; ');
    if (e.sobre || e.creditos || cls || ars) h += '<details class="detalhe"><summary>' + ic('info') + '<span>Sobre esta experiência</span>' + ic('chevron-down', 20) + '</summary><div>' +
      (e.sobre ? '<p>' + esc(e.sobre) + '</p>' : '') + (cls ? '<p><strong>Classificação:</strong> ' + esc(cls) + '</p>' : '') + (ars ? '<p><strong>Área de conhecimento:</strong> ' + ars + '</p>' : '') + (pil ? '<p><strong>Pilar:</strong> ' + pil + '</p>' : '') + (e.creditos ? '<p><strong>Créditos:</strong> ' + esc(e.creditos) + '</p>' : '') + '</div></details>';
    if (e.transcricao) h += '<details class="detalhe"><summary>' + ic('file-text') + '<span>Transcrição</span>' + ic('chevron-down', 20) + '</summary><div class="transcricao">' + esc(e.transcricao).replace(/\n/g, '<br>') + '</div></details>';
    if (e.referencias.length) h += '<details class="detalhe"><summary>' + ic('book-open') + '<span>Referências</span>' + ic('chevron-down', 20) + '</summary><div><ul>' + e.referencias.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul></div></details>';
    h += '</div></div>';
    return { html: h, aba: SOMA.ui.abaAtual || 'explorar', titulo: e.titulo };
  }

  /* ===================================================== JORNADA */
  function jornada(id) {
    var j = D.jornada(id); if (!j) return naoEncontrado();
    var u = D.universo(j.categoria), g = progressoJornada(j);
    var mins = j.experiencias.reduce(function (a, x) { var e = D.exp(x); return a + ((e && e.duracao) || 0); }, 0);
    var h = barra() + '<div class="pagina"><div class="hero">' + capaJornada(j, 'capa-hero') + '<div><p class="meta">Jornada</p><h1 class="t-titulo">' + esc(j.nome) + '</h1>' +
      '<p class="texto-grande">' + esc(j.objetivo || j.descricao) + '</p></div></div>';
    if (!j.disponivel) {
      h += '<div class="cartao aviso-prep"><p><strong>Jornada em preparação.</strong> ' + esc(j.descricao) + ' Serão ' + (j.planejadas || '') + ' experiências.</p></div></div>';
      return { html: h, aba: SOMA.ui.abaAtual || 'explorar', titulo: j.nome };
    }
    h += '<p class="meta">' + g.total + ' experiências · cerca de ' + dur(mins) + ' no total · sem prazo: siga no seu ritmo</p>';
    if (g.p) h += '<div class="bloco-prog"><p class="texto2">' + (g.p.concluida ? 'Jornada concluída. Você pode repetir qualquer etapa quando quiser.' : g.feitas + ' de ' + g.total + ' concluídas') + '</p>' + barraProgresso(g.pct, g.feitas + ' de ' + g.total + ' concluídas') + '</div>';
    h += '<button class="botao botao-primario botao-cheio botao-grande" data-acao="jornada-continuar" data-id="' + id + '">' + ic('play') + '<span>' + (g.p ? (g.p.concluida ? 'Ouvir de novo' : 'Continuar jornada') : 'Começar jornada') + '</span></button>';
    h += '<h2 class="t-secao">Etapas</h2><ol class="etapas">' + j.experiencias.map(function (x, i) {
      var e = D.exp(x); if (!e) return '';
      var feita = g.p && g.p.concluidas.indexOf(x) >= 0, prox = !feita && x === g.proxima;
      return '<li class="etapa' + (feita ? ' etapa-feita' : '') + (prox ? ' etapa-prox' : '') + '"><span class="etapa-num" aria-hidden="true">' + (feita ? ic('check', 22) : i + 1) + '</span>' +
        '<a class="etapa-txt" href="#/experiencia/' + x + '"><span class="item-tit"><span class="sr">Etapa ' + (i + 1) + ': </span>' + esc(e.titulo) + '</span>' +
        '<span class="item-meta">' + dur(e.duracao) + ' · ' + (feita ? 'Concluída' : prox ? 'Próxima etapa' : 'Ainda não ouvida') + '</span></a>' +
        '<span class="etapa-acoes"><button class="botao-icone" data-acao="tocar" data-id="' + x + '" aria-label="Ouvir ' + esc(e.titulo) + '">' + ic('play') + '</button>' +
        (feita ? '' : '<button class="botao-icone" data-acao="etapa-feita" data-jornada="' + id + '" data-id="' + x + '" aria-label="Marcar ' + esc(e.titulo) + ' como concluída">' + ic('circle-check') + '</button>') + '</span></li>';
    }).join('') + '</ol><p class="nota">Uma etapa conta como concluída quando você ouve pelo menos 90% dela, ou quando você a marca como concluída. Não há prazo nem etapa bloqueada.</p></div>';
    return { html: h, aba: SOMA.ui.abaAtual || 'explorar', titulo: j.nome };
  }

  /* ===================================================== MEU GUIA */
  function mensagemHtml(m) {
    var h = '<li class="msg ' + (m.de === 'pessoa' ? 'msg-pessoa' : 'msg-guia') + '">';
    if (m.de !== 'pessoa') h += '<span class="sr">Guia: </span>'; else h += '<span class="sr">Você: </span>';
    if (m.texto) h += '<p>' + esc(m.texto) + '</p>';
    (m.cards || []).forEach(function (id) {
      var e = D.exp(id); if (!e) return;
      h += '<div class="msg-card">' + capaExp(e, 'capa-mini') + '<div class="item-txt"><a class="item-tit" href="#/experiencia/' + e.id + '">' + esc(e.titulo) + '</a><span class="item-meta">' + meta(e) + '</span></div>' +
        (e.disponivel ? '<button class="botao-icone botao-play-p" data-acao="tocar" data-id="' + e.id + '" aria-label="Ouvir ' + esc(e.titulo) + '">' + ic('play') + '</button>' : '') + '</div>';
    });
    (m.links || []).forEach(function (l) { h += '<a class="botao botao-secundario botao-msg" href="' + esc(l.href) + '">' + esc(l.rotulo) + '</a>'; });
    return h + '</li>';
  }
  function guia() {
    var c = SOMA.ui.conversa, voz = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    var h = '<div class="pagina pagina-guia"><header class="guia-topo"><span class="guia-ic">' + simbolo(30) + '</span><div><h1 class="t-titulo">Meu guia</h1>' +
      (SOMA.guia.demonstracao() ? '<span class="selo selo-demo">Demonstração</span>' : '') + '</div></header>' +
      (SOMA.guia.demonstracao() ? '<p class="nota">Nesta versão, o guia funciona com regras simples e só indica conteúdos que existem no SOMA. Ainda não é uma inteligência artificial. A conversa não fica guardada.</p>' : '') +
      '<ol class="conversa" id="conversa" aria-live="polite">' + c.mensagens.map(mensagemHtml).join('') + '</ol>' +
      '<div class="respostas" id="respostas">' + c.opcoes.map(function (o) { return '<button class="chip" data-acao="guia-opcao" data-valor="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div>' +
      '<form class="caixa-msg" data-form="guia" action="#"><label for="campo-msg" class="sr">Sua mensagem para o guia</label>' +
      '<input id="campo-msg" type="text" placeholder="Escreva aqui" autocomplete="off" enterkeyhint="send">' +
      (voz ? '<button type="button" class="botao-icone botao-borda" data-acao="guia-ouvir" id="botao-mic" aria-label="Falar em vez de escrever">' + ic('mic') + '</button>' : '') +
      '<button type="submit" class="botao-icone botao-enviar" aria-label="Enviar mensagem">' + ic('send') + '</button></form></div>';
    return { html: h, aba: 'guia', titulo: 'Meu guia' };
  }

  /* ===================================================== MEU ESPAÇO */
  function espaco(secao) {
    if (secao) return espacoSecao(secao);
    var s = S(), nome = s.perfil.nome, concl = Object.keys(s.concluidas).length;
    var jIni = Object.keys(s.jornadas).length, jFim = Object.keys(s.jornadas).filter(function (k) { return s.jornadas[k].concluida; }).length;
    var cont = Object.keys(s.posicoes).length;
    var itens = [
      ['jornadas', 'route', 'Minhas jornadas', jIni ? jIni + (jIni === 1 ? ' iniciada' : ' iniciadas') : 'Veja as jornadas disponíveis'],
      ['favoritos', 'heart', 'Meus favoritos', s.favoritos.length ? s.favoritos.length + (s.favoritos.length === 1 ? ' salva' : ' salvas') : 'Nenhum ainda'],
      ['continuar', 'circle-play', 'Continuar ouvindo', cont ? cont + (cont === 1 ? ' em andamento' : ' em andamento') : 'Nada pela metade'],
      ['historico', 'history', 'Meu histórico', s.historico.length ? 'Últimas ' + Math.min(s.historico.length, 60) : 'Ainda vazio'],
      ['listas', 'list', 'Minhas listas', s.listas.length ? s.listas.length + (s.listas.length === 1 ? ' lista' : ' listas') : 'Crie a sua sequência'],
      ['preferencias', 'settings', 'Minhas preferências', 'Nome, interesses e proteção'],
      ['acessibilidade', 'type', 'Acessibilidade', 'Tamanho do texto e modo noturno'],
      ['ajuda', 'circle-help', 'Ajuda e privacidade', 'Como usar, apoio e seus dados']
    ];
    var h = '<div class="pagina"><h1 class="sr">Meu Espaço</h1><header class="espaco-topo">' + avatar('avatar-g') + '<div><p class="saudacao saudacao-esc">' + (nome ? 'Olá, ' + esc(nome) : 'Olá!') + '</p>' +
      '<p class="texto2">' + (s.estatisticas.segundos > 60 ? 'Cada escuta é uma nova descoberta.' : 'Seu espaço pessoal no SOMA. Tudo fica guardado neste aparelho.') + '</p></div></header>' +
      '<dl class="numeros"><div><dt>Tempo ouvido</dt><dd>' + horas(s.estatisticas.segundos) + '</dd></div><div><dt>Experiências concluídas</dt><dd>' + concl + '</dd></div>' +
      '<div><dt>Jornadas</dt><dd>' + jIni + ' iniciada' + (jIni === 1 ? '' : 's') + ' · ' + jFim + ' concluída' + (jFim === 1 ? '' : 's') + '</dd></div></dl>' +
      '<ul class="menu-espaco">' + itens.map(function (i) { return '<li><a class="cartao menu-item" href="#/espaco/' + i[0] + '"><span class="menu-ic">' + ic(i[1], 26) + '</span><span class="item-txt"><span class="item-tit">' + i[2] + '</span><span class="item-meta">' + i[3] + '</span></span>' + ic('chevron-right') + '</a></li>'; }).join('') +
      '</ul></div>';
    return { html: h, aba: 'espaco', titulo: 'Meu Espaço' };
  }
  function quando(ts) {
    var d = new Date(ts), hoje = new Date(); var ontem = new Date(); ontem.setDate(hoje.getDate() - 1);
    var hm = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    if (d.toDateString() === hoje.toDateString()) return 'Hoje, ' + hm;
    if (d.toDateString() === ontem.toDateString()) return 'Ontem, ' + hm;
    return d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
  }
  function radio(nome, valor, atual, rotulo, extra) {
    return '<label class="opcao"><input type="radio" name="' + nome + '" value="' + valor + '"' + (String(atual) === String(valor) ? ' checked' : '') + ' data-pref="' + nome + '"><span>' + rotulo + (extra || '') + '</span></label>';
  }
  var OBJETIVOS = [['mente', 'Conhecer melhor minha mente', 'brain'], ['equilibrio', 'Encontrar equilíbrio emocional', 'heart'], ['prosperidade', 'Cultivar prosperidade', 'sprout'],
    ['aprender', 'Aprender coisas novas', 'lightbulb'], ['proposito', 'Descobrir novos propósitos', 'compass'], ['dormir', 'Relaxar e dormir melhor', 'moon']];
  function botoesObjetivos() {
    var o = S().perfil.objetivos;
    return '<ul class="objetivos">' + OBJETIVOS.map(function (x) {
      return '<li><button class="cartao objetivo" data-acao="objetivo" data-valor="' + x[0] + '" aria-pressed="' + (o.indexOf(x[0]) >= 0) + '">' + ic(x[2], 28) + '<span>' + x[1] + '</span><span class="marca-ok">' + ic('check', 22) + '</span></button></li>';
    }).join('') + '</ul>';
  }
  function espacoSecao(sec) {
    var s = S(), h = barra(), t = '';
    if (sec === 'jornadas') {
      var minhas = D.jornadas().filter(function (j) { return s.jornadas[j.id]; }), outras = D.jornadas().filter(function (j) { return !s.jornadas[j.id]; });
      t = 'Minhas jornadas';
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1>' + (minhas.length ? '<ul class="lista-jornadas">' + minhas.map(cartaoJornada).join('') + '</ul>' : '<p class="texto2">Você ainda não começou nenhuma jornada.</p>') +
        (outras.length ? '<h2 class="t-secao">Todas as jornadas</h2><ul class="lista-jornadas">' + outras.map(cartaoJornada).join('') + '</ul>' : '') + '</div>';
    } else if (sec === 'favoritos') {
      t = 'Meus favoritos'; var f = s.favoritos.map(D.exp).filter(Boolean);
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1>' + (f.length ? lista(f, { fila: 'favoritos' }) : vazio('heart', 'Nenhum favorito ainda', 'Na página de uma experiência, toque em “Salvar nos favoritos”.', '<a class="botao botao-secundario" href="#/explorar">Explorar</a>')) + '</div>';
    } else if (sec === 'continuar') {
      t = 'Continuar ouvindo'; var c = s.historico.map(function (x) { return D.exp(x.id); }).filter(function (e) { return e && s.posicoes[e.id]; });
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1>' + (c.length ? '<ul class="lista">' + c.map(function (e) { return item(e, { rotulo: 'Parou em ' + mmss(s.posicoes[e.id]) }); }).join('') + '</ul>'
        : vazio('circle-play', 'Nada pela metade', 'Quando você pausar uma experiência antes do fim, ela aparece aqui.')) + '</div>';
    } else if (sec === 'historico') {
      t = 'Meu histórico'; var hi = s.historico.filter(function (x) { return D.exp(x.id); });
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1>' + (hi.length ? '<ul class="lista">' + hi.map(function (x) { return item(D.exp(x.id), { rotulo: quando(x.quando) }); }).join('') + '</ul>' +
        '<button class="botao botao-terciario" data-acao="limpar-historico">' + ic('trash-2') + '<span>Limpar o histórico</span></button>' : vazio('history', 'Histórico vazio', 'As experiências que você ouvir aparecem aqui.')) + '</div>';
    } else if (sec === 'listas') {
      t = 'Minhas listas';
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1><p class="texto2">Monte a sua sequência e ouça na ordem que quiser.</p>' +
        (s.listas.length ? '<ul class="lista-jornadas">' + s.listas.map(function (l) { return '<li><a class="cartao jornada-cartao" href="#/lista/' + l.id + '">' + capa('#48796C', 'list', 'capa-mini') + '<span class="item-txt"><span class="item-tit">' + esc(l.nome) + '</span><span class="item-meta">' + l.itens.length + (l.itens.length === 1 ? ' experiência' : ' experiências') + '</span></span>' + ic('chevron-right') + '</a></li>'; }).join('') + '</ul>' : '') +
        '<button class="botao botao-secundario botao-cheio" data-acao="nova-lista">' + ic('plus') + '<span>Criar uma lista</span></button></div>';
    } else if (sec === 'preferencias') {
      t = 'Minhas preferências'; var p = s.perfil;
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">Seu nome</h2><p class="texto2">Só o primeiro nome. Ele fica guardado neste aparelho.</p><form data-form="nome" action="#" class="form-linha"><label for="campo-nome" class="sr">Primeiro nome</label>' +
        '<input id="campo-nome" type="text" maxlength="24" autocomplete="given-name" value="' + esc(p.nome) + '" placeholder="Seu primeiro nome"><button class="botao botao-primario" type="submit">Guardar</button></form></section>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">Foto</h2><div class="form-linha">' + avatar('avatar-g') + '<div class="pilha-botoes"><button class="botao botao-secundario" data-acao="foto">' + ic('pencil') + '<span>' + (p.foto ? 'Trocar a foto' : 'Escolher uma foto') + '</span></button>' +
        (p.foto ? '<button class="botao botao-terciario" data-acao="tirar-foto">' + ic('trash-2') + '<span>Tirar a foto</span></button>' : '') + '</div></div></section>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">O que você deseja desenvolver</h2><p class="texto2">Ajuda o SOMA a sugerir conteúdos.</p>' + botoesObjetivos() + '</section>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">Proteção com 4 números</h2><p class="texto2">Uma trava simples para outras pessoas não abrirem o seu SOMA neste aparelho. Não é a senha de uma conta online e não protege dados contra quem tem acesso ao aparelho.</p>' +
        (p.pin ? '<div class="linha-botoes"><button class="botao botao-secundario" data-acao="pin-criar">Trocar os números</button><button class="botao botao-terciario" data-acao="pin-tirar">Tirar a proteção</button></div>'
          : '<button class="botao botao-secundario" data-acao="pin-criar">' + ic('lock') + '<span>Criar a proteção</span></button>') + '</section></div>';
    } else if (sec === 'acessibilidade') {
      t = 'Acessibilidade';
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1>' +
        '<section class="cartao bloco-form"><fieldset><legend class="t-cartao">Tamanho do texto</legend>' + radio('fonte', 100, s.prefs.fonte, 'Normal') + radio('fonte', 115, s.prefs.fonte, '<span class="amostra-115">Grande</span>') + radio('fonte', 130, s.prefs.fonte, '<span class="amostra-130">Extragrande</span>') + radio('fonte', 150, s.prefs.fonte, '<span class="amostra-150">Máximo</span>') +
        '</fieldset><p class="texto2">O SOMA também respeita o tamanho de letra e o zoom do seu celular.</p></section>' +
        '<section class="cartao bloco-form"><fieldset><legend class="t-cartao">Modo de cores</legend>' + radio('tema', 'claro', s.prefs.tema, 'Claro') + radio('tema', 'escuro', s.prefs.tema, 'Noturno') + radio('tema', 'sistema', s.prefs.tema, 'Igual ao do celular') + '</fieldset></section>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">Movimento</h2><p class="texto2">Se o seu celular estiver com “reduzir movimento” ligado, o SOMA desliga as animações, inclusive a da respiração.</p></section></div>';
    } else if (sec === 'ajuda') {
      t = 'Ajuda e privacidade';
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">Como usar</h2><ol class="passos"><li>Coloque os fones de ouvido, num lugar tranquilo.</li><li>Escolha o que você precisa agora, ou converse com o seu guia.</li><li>Toque em “Ouvir agora”. O áudio continua tocando enquanto você navega pelo app.</li></ol>' +
        '<p class="texto2">Não ouça experiências de relaxamento dirigindo ou operando máquinas.</p></section>' +
        '<section class="cartao bloco-form apoio"><h2 class="t-cartao">Precisa de apoio?</h2><p>O SOMA é uma ferramenta de conhecimento e bem-estar. Não faz diagnóstico nem substitui o cuidado de um profissional. Se você faz algum tratamento, continue normalmente.</p>' +
        SOMA.CONFIG.apoio.map(function (a) { return '<a class="botao botao-secundario botao-cheio" href="tel:' + a.telefone + '">' + ic('phone') + '<span>' + esc(a.nome) + ' · ' + esc(a.telefone) + ' — ' + esc(a.descricao) + '</span></a>'; }).join('') + '</section>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">Seus dados</h2><ul class="passos"><li>Nome, preferências, favoritos, histórico e progresso ficam guardados só neste aparelho. Não há conta online.</li>' +
        '<li>A conversa com o guia não é guardada.</li><li>Se você usar o microfone no guia, o reconhecimento de voz é feito pelo serviço do seu navegador.</li><li>O SOMA não coleta dados para publicidade e não envia os seus dados para nenhum servidor.</li><li>Você pode ver tudo o que está guardado e apagar quando quiser.</li></ul>' +
        '<button class="botao botao-secundario botao-cheio" data-acao="exportar-dados">' + ic('download') + '<span>Baixar uma cópia dos meus dados</span></button>' +
        '<button class="botao botao-perigo botao-cheio" data-acao="limpar-dados">' + ic('trash-2') + '<span>Limpar meus dados deste dispositivo</span></button></section>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">Instalar no celular</h2><p class="texto2">No Android (Chrome): menu ⋮ e “Instalar app” ou “Adicionar à tela inicial”. No iPhone (Safari): botão Compartilhar e “Adicionar à Tela de Início”.</p>' +
        '<button class="botao botao-secundario" data-acao="instalar" hidden id="botao-instalar">' + ic('download') + '<span>Instalar agora</span></button></section>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">Sobre</h2><p class="texto2">' + esc(M.nomeExibicao) + ' · versão ' + esc(SOMA.CONFIG.versao) + '. ' + esc(M.conceito) + '</p><p class="texto2"><a href="CREDITOS.md" target="_blank" rel="noopener noreferrer">Créditos e licenças</a></p></section></div>';
    } else return naoEncontrado();
    return { html: h, aba: 'espaco', titulo: t };
  }
  function listaUsuario(id) {
    var l = S().listas.filter(function (x) { return x.id === id; })[0]; if (!l) return naoEncontrado();
    var its = l.itens.map(D.exp).filter(Boolean);
    var h = barra() + '<div class="pagina"><h1 class="t-titulo">' + esc(l.nome) + '</h1><p class="meta">' + its.length + (its.length === 1 ? ' experiência' : ' experiências') + '</p>' +
      (its.filter(function (e) { return e.disponivel; }).length ? '<button class="botao botao-primario botao-cheio" data-acao="tocar-lista" data-id="' + id + '">' + ic('play') + '<span>Ouvir a lista em sequência</span></button>' : '') +
      (its.length ? '<ul class="lista">' + its.map(function (e) { return item(e, { fila: 'lista:' + id }).replace('</li>', '<button class="botao-icone" data-acao="tirar-da-lista" data-lista="' + id + '" data-id="' + e.id + '" aria-label="Tirar ' + esc(e.titulo) + ' da lista">' + ic('x') + '</button></li>'); }).join('') + '</ul>'
        : vazio('list-plus', 'Lista vazia', 'Na página de uma experiência, toque em “Pôr numa lista”.', '<a class="botao botao-secundario" href="#/explorar">Explorar</a>')) +
      '<div class="linha-botoes"><button class="botao botao-terciario" data-acao="renomear-lista" data-id="' + id + '">' + ic('pencil') + '<span>Mudar o nome</span></button>' +
      '<button class="botao botao-terciario" data-acao="apagar-lista" data-id="' + id + '">' + ic('trash-2') + '<span>Apagar a lista</span></button></div></div>';
    return { html: h, aba: 'espaco', titulo: l.nome };
  }

  /* ===================================================== SINTONIAS */
  function sintonias() {
    var mix = SOMA.ui.mix, s = S();
    var gravadas = D.disponiveis().filter(function (e) { return e.formato === 'sintonias'; });
    var h = barra() + '<div class="pagina"><h1 class="t-titulo">Sintonias</h1><p class="texto-grande">Misture até três sons e ajuste o volume de cada um.</p>';
    if (!SOMA.som.disponivel) h += '<p class="cartao aviso-prep">Este navegador não permite criar sons. Use as Sintonias gravadas, mais abaixo.</p>';
    else h += '<ul class="ambientes" id="ambientes">' + SOMA.som.AMBIENTES.map(function (a) {
      var on = mix.sel[a[0]] != null;
      return '<li class="cartao ambiente' + (on ? ' ativo' : '') + '"><div class="amb-linha"><span class="amb-ic">' + ic(a[2], 28) + '</span><span class="item-tit">' + a[1] + '</span>' +
        '<button class="botao-icone botao-borda" data-acao="amb" data-tipo="' + a[0] + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Parar ' : 'Tocar ') + a[1] + '">' + ic(on ? 'pause' : 'play') + '</button></div>' +
        (on ? '<label class="amb-vol"><span>Volume</span><input type="range" min="0" max="100" value="' + Math.round(mix.sel[a[0]] * 100) + '" data-vol="' + a[0] + '" aria-label="Volume de ' + a[1] + '"></label>' : '') + '</li>';
    }).join('') + '</ul>' +
      (Object.keys(mix.sel).length ? '<div class="linha-botoes"><button class="botao botao-secundario" data-acao="amb-parar">' + ic('square') + '<span>Parar tudo</span></button><button class="botao botao-terciario" data-acao="amb-guardar">' + ic('bookmark') + '<span>Guardar esta mistura</span></button></div>' : '') +
      (s.misturas.length ? '<h2 class="t-secao">Minhas misturas</h2><ul class="lista">' + s.misturas.map(function (m, i) {
        return '<li class="item"><button class="item-link" data-acao="mix-tocar" data-i="' + i + '">' + capa('#34445D', 'audio-lines', 'capa-mini') + '<span class="item-txt"><span class="item-tit">' + esc(m.nome) + '</span><span class="item-meta">' +
          Object.keys(m.sons).map(function (k) { var a = SOMA.som.AMBIENTES.filter(function (x) { return x[0] === k; })[0]; return a ? a[1] : k; }).join(' + ') + '</span></span></button>' +
          '<button class="botao-icone" data-acao="mix-apagar" data-i="' + i + '" aria-label="Apagar a mistura ' + esc(m.nome) + '">' + ic('trash-2') + '</button></li>'; }).join('') + '</ul>' : '') +
      '<p class="nota">Estes sons são criados pelo próprio aparelho. Com a tela bloqueada ou no modo silencioso do iPhone, alguns celulares interrompem o som. Para ouvir com a tela bloqueada, prefira as Sintonias gravadas:</p>';
    h += '<h2 class="t-secao">Sintonias gravadas</h2>' + lista(gravadas) + '</div>';
    return { html: h, aba: SOMA.ui.abaAtual || 'explorar', titulo: 'Sintonias' };
  }

  /* ===================================================== RESPIRAÇÃO */
  var RESP = {
    leve: { n: 'Leve (4 e 6)', d: 'Puxe o ar em 4 tempos e solte devagar em 6, como quem sopra uma vela sem apagar.', f: [['Puxe o ar', 4, 1], ['Solte devagar', 6, .55]] },
    igual: { n: 'Igual (5 e 5)', d: 'Puxe o ar em 5 tempos e solte em 5, sem parar. Um ritmo calmo, como o vaivém do mar.', f: [['Puxe o ar', 5, 1], ['Solte o ar', 5, .55]] }
  };
  function respirar() {
    var r = SOMA.ui.resp, t = RESP[r.tipo];
    var h = barra() + '<div class="pagina pagina-resp"><h1 class="t-titulo">Respiração guiada</h1><p class="texto-grande">Respire no seu ritmo, sem forçar. Se sentir tontura ou mal-estar, pare e volte a respirar normalmente.</p>' +
      '<div class="chips" role="group" aria-label="Tipo de respiração">' + Object.keys(RESP).map(function (k) { return '<button class="chip" data-acao="resp-tipo" data-valor="' + k + '" aria-pressed="' + (k === r.tipo) + '"' + (r.on ? ' disabled' : '') + '>' + RESP[k].n + '</button>'; }).join('') + '</div>' +
      '<p class="texto2">' + t.d + '</p><div class="palco" aria-hidden="true"><div class="anel"></div><div class="bola" id="bola"></div></div>' +
      '<p class="fase" id="fase" role="status" aria-live="polite"><b id="fase-nome">' + (r.on ? '' : 'Pronto para começar') + '</b><span id="fase-seg"></span></p>' +
      '<div class="linha-botoes linha-centro">' + (r.on
        ? '<button class="botao botao-secundario" data-acao="resp-pausar">' + ic(r.pausado ? 'play' : 'pause') + '<span>' + (r.pausado ? 'Continuar' : 'Pausar') + '</span></button><button class="botao botao-terciario" data-acao="resp-encerrar">' + ic('square') + '<span>Encerrar</span></button>'
        : '<button class="botao botao-primario botao-grande" data-acao="resp-iniciar">' + ic('play') + '<span>Iniciar</span></button>') + '</div>' +
      '<section class="cartao bloco-form"><fieldset><legend class="t-cartao">Duração</legend><div class="chips">' + [1, 3, 5, 10].map(function (m) { return '<button type="button" class="chip" data-acao="resp-min" data-valor="' + m + '" aria-pressed="' + (m === r.min) + '">' + m + ' min</button>'; }).join('') + '</div></fieldset>' +
      '<div class="tog"><span><b>Tambor marcando o ritmo</b><br><span class="texto2">uma batida a cada troca</span></span><button class="interruptor" role="switch" data-acao="resp-sw" data-k="tambor" aria-checked="' + r.tambor + '" aria-label="Tambor marcando o ritmo"></button></div>' +
      ('speechSynthesis' in window ? '<div class="tog"><span><b>Voz do aparelho</b><br><span class="texto2">diz quando puxar e soltar</span></span><button class="interruptor" role="switch" data-acao="resp-sw" data-k="voz" aria-checked="' + r.voz + '" aria-label="Voz do aparelho"></button></div>' : '') +
      (navigator.vibrate ? '<div class="tog"><span><b>Vibração</b><br><span class="texto2">a cada troca</span></span><button class="interruptor" role="switch" data-acao="resp-sw" data-k="vib" aria-checked="' + r.vib + '" aria-label="Vibração"></button></div>' : '') + '</section></div>';
    return { html: h, aba: SOMA.ui.abaAtual || 'explorar', titulo: 'Respiração guiada' };
  }

  /* ===================================================== BOAS-VINDAS */
  /* imagem principal da entrada: foto em assets/images (quando existir) ou a ilustração do SOMA */
  function imagemEntrada() {
    var img = SOMA.CONFIG.imagemBoasVindas;
    if (img && img.arquivo) return '<img class="bv-foto" src="' + esc(img.arquivo) + '"' + (img.leve ? ' srcset="' + esc(img.leve) + ' 720w, ' + esc(img.arquivo) + ' ' + (img.largura || 1200) + 'w" sizes="(min-width: 900px) 50vw, 100vw"' : '') +
      ' alt="' + esc(img.descricao || '') + '" width="' + (img.largura || 1200) + '" height="' + (img.altura || 1500) + '" fetchpriority="high" decoding="async"' + (img.enquadramento ? ' style="object-position:' + esc(img.enquadramento) + '"' : '') + '>';
    return paisagem();
  }
  function informacoes() {
    return '<details class="detalhe bv-info"><summary>' + ic('shield-check') + '<span>Privacidade, condições e informações importantes</span>' + ic('chevron-down', 20) + '</summary><div>' +
      '<p><strong>Privacidade.</strong> Nesta fase, o SOMA não tem conta online: seu nome, suas preferências e seu progresso ficam guardados só neste aparelho. Não pedimos e-mail, telefone, cartão ou senha.</p>' +
      '<p><strong>Condições.</strong> Durante a fase de testes, todo o conteúdo disponível é gratuito. Se um dia houver um plano pago, ele será apresentado com clareza antes de qualquer cobrança.</p>' +
      '<p><strong>Importante.</strong> O SOMA é uma ferramenta de conhecimento e bem-estar. Não faz diagnóstico e não substitui o cuidado de um profissional de saúde. Não ouça experiências de relaxamento dirigindo. Em sofrimento intenso, ligue 188 (CVV); em emergência, 192 (SAMU).</p></div></details>';
  }
  function boasVindas(passo) {
    var p = S().perfil, h;
    if (!passo) {
      var demo = D.exp(SOMA.CONFIG.apresentacaoOficial || SOMA.CONFIG.demonstracao), demoOk = demo && demo.disponivel && demo.audio;
      var beneficios = [['brain', 'Conheça melhor sua mente e suas emoções.'], ['sprout', 'Desenvolva confiança, propósito e prosperidade.'],
        ['orbit', 'Explore a filosofia, a ciência e os mistérios do universo.'], ['sunrise', 'Encontre momentos de tranquilidade e inspiração.']];
      var passos = [['compass', 'Escolha o que deseja desenvolver'], ['headphones', 'Coloque seus fones e aproveite a experiência'], ['sprout', 'Aprenda e evolua no seu ritmo']];
      h = '<div class="entrada"><header class="entrada-logo">' + logo() + '</header>' +
        '<section class="entrada-hero" aria-labelledby="bv-headline"><div class="entrada-imagem">' + imagemEntrada() + '</div>' +
        '<div class="entrada-texto"><p class="entrada-rotulo">Seu guia pessoal de desenvolvimento</p>' +
        '<h1 class="entrada-headline" id="bv-headline">O melhor da vida ainda pode estar por vir.</h1>' +
        '<p class="entrada-sub">Uma nova forma de aprender, conhecer a si mesmo e desenvolver sua mente, simplesmente ouvindo.</p>' +
        '<a class="botao botao-primario botao-conversao" href="#/boas-vindas/nome" data-acao="cta">Quero experimentar gratuitamente</a>' +
        '<p class="entrada-gratis">' + ic('check', 18) + 'Sem cartão de crédito. Sem compromisso.</p>' +
        (demoOk ? '<button class="botao botao-secundario botao-conversao-2" data-acao="tocar" data-id="' + demo.id + '" data-desde="0">' + ic('play') + '<span>Ouvir uma experiência gratuita</span></button>' : '') +
        '</div></section>' +
        '<div class="entrada-corpo">' +
        '<section class="entrada-secao" aria-labelledby="bv-ben"><h2 class="sr" id="bv-ben">O que o SOMA oferece</h2><ul class="beneficios">' +
          beneficios.map(function (b) { return '<li><span class="ben-ic">' + ic(b[0], 26) + '</span><span>' + b[1] + '</span></li>'; }).join('') +
          '</ul><p class="entrada-complemento">Experiências sonoras que unem ciência, filosofia, espiritualidade, autoconhecimento e desenvolvimento pessoal.</p></section>' +
        '<section class="entrada-secao" aria-labelledby="bv-demo"><h2 class="entrada-h2" id="bv-demo">Experimente o SOMA antes de começar.</h2>' +
          (demoOk ? '<article class="cartao demo"><div class="demo-capa">' + (D.capasPadrao().audio && !demo.capa ? '<img class="capa capa-demo" src="' + esc(D.capasPadrao().audio) + '" width="480" height="480" alt="" loading="lazy" decoding="async">' : capaExp(demo, 'capa-mini capa-demo')) + '</div><div class="item-txt"><p class="meta">' + esc(formato(demo)) + ' · ' + mmss(demo.duracao).replace(/^0/, '') + ' min</p>' +
            '<h3 class="t-cartao">' + esc(demo.titulo) + '</h3><p class="texto2">' + esc(demo.descricao) + '</p></div>' +
            '<button class="botao botao-primario botao-cheio" data-acao="tocar" data-id="' + demo.id + '" data-desde="0">' + ic('play') + '<span>Ouvir agora, sem cadastro</span></button></article>'
            : '<div class="cartao aviso-prep"><p><strong>Em produção.</strong> A experiência de demonstração está sendo preparada.</p></div>') + '</section>' +
        '<section class="entrada-secao" aria-labelledby="bv-como"><h2 class="entrada-h2" id="bv-como">Como funciona</h2><ol class="como">' +
          passos.map(function (x, i) { return '<li><span class="como-ic">' + ic(x[0], 28) + '</span><span><span class="como-num">' + (i + 1) + '.</span> ' + x[1] + '</span></li>'; }).join('') + '</ol></section>' +
        '<section class="entrada-secao entrada-final"><p class="entrada-h2">Sua próxima descoberta começa com um toque.</p>' +
          '<a class="botao botao-primario botao-conversao" href="#/boas-vindas/nome" data-acao="cta">Quero experimentar gratuitamente</a>' +
          '<button class="link-discreto" data-acao="ja-tenho">Já tenho acesso</button></section>' +
        informacoes() + '</div></div>';
    } else if (passo === 'nome') {
      h = '<div class="boas-vindas bv-passo">' + barra() + '<h1 class="t-titulo">Vamos começar pelo seu nome?</h1><p class="texto-grande">Queremos tornar sua experiência mais pessoal.</p>' +
        '<form data-form="bv-nome" action="#"><label for="campo-nome-bv" class="rotulo">Como você gosta de ser chamado? <span class="opcional">(opcional)</span></label><input id="campo-nome-bv" data-foco class="campo-grande" type="text" maxlength="24" autocomplete="given-name" value="' + esc(p.nome) + '" placeholder="Seu nome ou apelido">' +
        '<p class="erro" id="erro-nome" role="alert"></p><button class="botao botao-primario botao-conversao" type="submit">Começar minha jornada</button></form>' +
        '<button class="botao botao-terciario botao-cheio" data-acao="visitante">Entrar como visitante</button>' +
        '<p class="nota">' + ic('lock', 18) + ' Seu nome fica guardado só neste aparelho. Não é uma conta online e não pedimos e-mail, telefone ou senha.</p></div>';
    } else if (passo === 'objetivos') {
      h = '<div class="boas-vindas bv-passo">' + barra() + '<h1 class="t-titulo">O que você deseja desenvolver neste momento da sua vida?</h1><p class="texto-grande">Escolha quantas opções quiser.</p>' + botoesObjetivos() +
        '<div class="pilha-botoes"><a class="botao botao-primario botao-conversao" href="#/boas-vindas/primeira">Ver minha primeira experiência</a><a class="botao botao-terciario botao-cheio" href="#/boas-vindas/primeira" data-acao="decidir-depois">Decidir depois</a></div></div>';
    } else {
      var e = R.primeira();
      h = '<div class="boas-vindas bv-passo">' + barra() + '<h1 class="t-titulo">' + (p.nome ? esc(p.nome) + ', preparei uma experiência para você começar.' : 'Preparei uma experiência para você começar.') + '</h1>' +
        '<article class="cartao destaque destaque-bv">' + capaExp(e, 'capa-larga') + '<div class="destaque-corpo"><p class="meta">' + esc(formato(e)) + ' · ' + dur(e.duracao) + '</p><h2 class="t-cartao">' + esc(e.titulo) + '</h2><p class="desc">' + esc(e.descricao) + '</p></div></article>' +
        '<button class="botao botao-primario botao-conversao" data-acao="primeira" data-id="' + e.id + '">' + ic('play') + '<span>Ouvir agora</span></button>' +
        '<p class="nota">' + ic('headphones', 18) + ' Use fones de ouvido, num lugar tranquilo. Não ouça dirigindo.</p>' +
        '<a class="botao botao-terciario botao-cheio" href="#/inicio" data-acao="concluir-bv">Ir para a página inicial</a></div>';
    }
    return { html: h, aba: null, titulo: 'Boas-vindas', semNav: true };
  }

  function naoEncontrado() {
    return { html: barra() + '<div class="pagina">' + vazio('compass', tx('erro.paginaTitulo'), tx('erro.paginaTexto'), '<a class="botao botao-primario" href="#/inicio">' + tx('erro.paginaBotao') + '</a>', true) + '</div>', aba: null, titulo: tx('erro.paginaTitulo') };
  }

  SOMA.ui = SOMA.ui || {};
  SOMA.ui.util = { esc: esc, mmss: mmss, dur: dur, capaExp: capaExp, capa: capa, simbolo: simbolo, logo: logo, avatar: avatar, mensagemHtml: mensagemHtml, resultadosExplorar: resultadosExplorar,
    lista: lista, listaFiltrada: listaFiltrada, RESP: RESP, momento: momento, OBJETIVOS: OBJETIVOS, progressoJornada: progressoJornada, vazio: vazio, barra: barra };
  SOMA.telas = { inicio: inicio, explorar: explorar, universo: universo, necessidade: necessidade, area: area, experiencia: experiencia, jornada: jornada, guia: guia,
    espaco: espaco, lista: listaUsuario, sintonias: sintonias, respirar: respirar, boasVindas: boasVindas, naoEncontrado: naoEncontrado };
})();
