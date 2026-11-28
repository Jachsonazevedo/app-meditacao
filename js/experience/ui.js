/* Experience - componentes de interface reutilizáveis e os registros de rotas, ações e formulários.
   Cada domínio registra as suas telas (SOMA.rotas), os seus botões (SOMA.acoes) e os seus formulários (SOMA.formularios).
   Assim nenhum arquivo concentra o app inteiro, e um domínio novo entra sem mexer nos outros. */
(function () {
  var SV = SOMA.servicos, D = SV.catalogo, U = SOMA.util, M = SOMA.MARCA, tx = SOMA.t, esc = U.esc;
  var ic = function (n, t, r) { return SOMA.icone(n, { tamanho: t || 24, rotulo: r }); };

  /* ---------------- registros ---------------- */
  var rotas = Object.create(null), acoes = Object.create(null), forms = Object.create(null), prefixos = [];
  SOMA.rotas = { registrar: function (m) { Object.keys(m).forEach(function (k) { rotas[k] = m[k]; }); }, obter: function (k) { return rotas[k] || null; } };
  SOMA.acoes = { registrar: function (m) { Object.keys(m).forEach(function (k) { acoes[k] = m[k]; }); }, obter: function (k) { return acoes[k] || null; } };
  SOMA.formularios = {
    registrar: function (m) { Object.keys(m).forEach(function (k) { if (k.slice(-1) === ':') prefixos.push([k, m[k]]); else forms[k] = m[k]; }); },
    obter: function (k) { if (forms[k]) return forms[k]; var p = prefixos.filter(function (x) { return k.indexOf(x[0]) === 0; })[0]; return p ? p[1] : null; }
  };

  /* ---------------- formatos ---------------- */
  var mmss = function (s) { s = Math.max(0, Math.floor(s || 0)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  var dur = function (s) { if (!s) return ''; return Math.max(1, Math.round(s / 60)) + ' min'; };
  var horas = function (s) { var m = Math.round((s || 0) / 60); if (m < 60) return m + ' min'; return Math.floor(m / 60) + ' h ' + (m % 60) + ' min'; };
  var formato = function (e) { return (D.formato(e.formato) || {}).nome || ''; };

  /* ---------------- marca ---------------- */
  function simbolo(t) {
    return '<svg class="simbolo" width="' + (t || 32) + '" height="' + (t || 32) + '" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
      '<circle cx="24" cy="24" r="4.5" fill="var(--marca-ponto)"/><circle cx="24" cy="24" r="11" fill="none" stroke="currentColor" stroke-width="3"/>' +
      '<circle cx="24" cy="24" r="17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-dasharray="80 26.8" transform="rotate(-62 24 24)"/>' +
      '<circle cx="24" cy="24" r="22.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-dasharray="52 89.4" transform="rotate(-28 24 24)" opacity=".5"/></svg>';
  }
  function logo(cls, tam) { return '<span class="logo ' + (cls || '') + '" role="img" aria-label="' + esc(M.nomeExibicao) + '">' + simbolo(tam || 34) + '<span class="logo-txt" aria-hidden="true">' + esc(M.nome) + '</span></span>'; }

  /* ---------------- imagens: foto real quando existe; senão, cartão provisório (cor + ícone do assunto) ---------------- */
  function foto(imgId, o) {
    o = o || {};
    var im = typeof imgId === 'object' && imgId ? imgId : D.imagem(imgId);
    if (im && im.arquivo) {
      var src = im.leve && o.pequena ? im.leve : im.arquivo;
      return '<img class="foto ' + (o.cls || '') + '" src="' + esc(src) + '"' + (im.leve && !o.pequena ? ' srcset="' + esc(im.leve) + ' 480w, ' + esc(im.arquivo) + ' ' + (im.largura || 960) + 'w" sizes="' + (o.sizes || '(min-width: 900px) 30vw, 50vw') + '"' : '') +
        ' width="' + (im.largura || 960) + '" height="' + (im.altura || 720) + '" alt="' + esc(o.decorativa ? '' : im.alt || '') + '"' + (o.prioridade ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
    }
    /* sem foto ainda: estado provisório discreto (cor do assunto em degradê), nunca um desenho no lugar da foto */
    return '<span class="foto foto-provisoria ' + (o.cls || '') + '" style="--cor:' + esc(o.cor || '#20C997') + '"' + (o.decorativa || !o.rotulo ? ' aria-hidden="true"' : ' role="img" aria-label="' + esc(o.rotulo) + '"') + '></span>';
  }
  var longo = function (n) { return String(n).length > 12 ? ' nome-longo' : ''; };
  /* cartão de assunto (4:3): a imagem domina; o título fica sobre um degradê, em texto de verdade */
  function cartaoAssunto(a, o) {
    o = o || {};
    return '<li><a class="cartao-assunto' + (o.grande ? ' grande' : '') + '" href="' + esc(a.href) + '">' +
      foto(a.imagem, { cor: a.cor, icone: a.icone, decorativa: true, cls: 'foto-assunto', sizes: o.grande ? '(min-width: 900px) 40vw, 90vw' : '(min-width: 900px) 20vw, 45vw' }) +
      '<span class="assunto-txt"><span class="assunto-nome' + longo(a.nome) + '">' + esc(a.nome) + '</span>' + (a.sub ? '<span class="assunto-sub">' + a.sub + '</span>' : '') + (a.selo || '') + '</span></a></li>';
  }
  /* banner cinematográfico (HeroBanner): imagem dominante, degradê localizado e texto/botões em HTML */
  function banner(b) {
    return '<section class="banner' + (b.cls ? ' ' + b.cls : '') + '" aria-labelledby="' + b.id + '">' +
      foto(b.imagem, { cor: b.cor || '#1A2B45', decorativa: true, cls: 'banner-foto', prioridade: !!b.prioridade, sizes: '100vw' }) +
      '<div class="banner-txt">' + (b.chapeu ? '<p class="banner-chapeu">' + b.chapeu + '</p>' : '') + '<' + (b.h || 'h2') + ' class="banner-titulo" id="' + b.id + '">' + b.titulo + '</' + (b.h || 'h2') + '>' +
      (b.texto ? '<p class="banner-texto">' + b.texto + '</p>' : '') + (b.acoes ? '<div class="banner-acoes">' + b.acoes + '</div>' : '') + '</div></section>';
  }
  /* pôster 2:3 (ContentPoster) de uma experiência; só mostra "tocar" quando existe áudio */
  function poster(e, o) {
    o = o || {}; var im = D.imagemDe(e), c = D.categoria(e.categoria) || {};
    return '<li class="poster-item"><div class="poster">' + '<a class="poster-link" href="#/experiencia/' + e.id + '">' +
      (im ? foto(im, { decorativa: true, cls: 'poster-foto', sizes: '(min-width: 900px) 15vw, 40vw' }) : '<span class="poster-foto foto-provisoria" style="--cor:' + esc(D.corDe(e)) + '" aria-hidden="true">' + SOMA.icone(e.icone || 'audio-lines', { tamanho: 40, traco: 1.4 }) + '</span>') +
      '<span class="poster-txt"><span class="poster-titulo">' + esc(e.titulo) + '</span><span class="poster-meta">' + (e.disponivel ? W_dur(e.duracao) : tx('Em breve')) + '</span></span></a>' +
      (e.disponivel ? '<button class="poster-tocar" data-acao="tocar" data-id="' + e.id + '"' + (o.fila ? ' data-fila="' + o.fila + '"' : '') + ' aria-label="' + esc(tx('Ouvir') + ' ' + e.titulo) + '">' + ic('play', 22) + '</button>' : '') + '</div></li>';
  }
  /* pôster 2:3 de uma jornada, com progresso real */
  function posterJornada(j) {
    var g = SOMA.servicos.jornadas.resumo(j), im = D.imagem(j.imagem) || (j.disponivel && D.capasPadrao().jornada ? { arquivo: D.capasPadrao().jornada, largura: 480, altura: 480, alt: '' } : null), c = D.categoria(j.categoria) || {};
    var mins = j.experiencias.reduce(function (a, id) { var e = D.exp(id); return a + ((e && e.duracao) || 0); }, 0);
    return '<li class="poster-item"><a class="poster poster-link" href="#/jornada/' + j.id + '">' +
      (im ? foto(im, { decorativa: true, cls: 'poster-foto', sizes: '(min-width: 900px) 15vw, 40vw' }) : '<span class="poster-foto foto-provisoria" style="--cor:' + esc(c.cor || '#9568F5') + '" aria-hidden="true"></span>') +
      '<span class="poster-selo">' + tx(j.tipo === 'relaxamento' ? 'Relaxamento' : 'Jornada') + '</span>' +
      '<span class="poster-txt"><span class="poster-titulo">' + esc(j.nome) + '</span><span class="poster-meta">' +
      (j.disponivel ? g.total + ' ' + tx('etapas') + ' · ' + W_dur(mins) : (j.duracaoDias ? j.duracaoDias + ' ' + tx('dias') + ' · ' : '') + tx('Em breve')) + '</span>' +
      (g.p ? barraProgresso(g.pct, g.feitas + ' de ' + g.total + ' concluídas') : '') + '</span></a></li>';
  }
  /* carrossel horizontal acessível: lista rolável, com botões no computador; sem rotação automática */
  function carrossel(id, titulo, itens, o) {
    o = o || {};
    if (!itens) return '';
    return '<section class="carrossel" aria-labelledby="' + id + '"><div class="secao-cab"><h2 class="t-secao" id="' + id + '">' + titulo + '</h2>' +
      (o.verTodos ? '<a class="link-ver" href="' + o.verTodos + '">' + tx('Ver todos') + ic('chevron-right', 20) + '</a>' : '') +
      '<span class="carrossel-botoes"><button class="botao-icone carrossel-seta" data-acao="carrossel" data-alvo="' + id + '-trilho" data-dir="-1" aria-label="' + tx('Voltar a lista') + '">' + ic('chevron-left', 22) + '</button>' +
      '<button class="botao-icone carrossel-seta" data-acao="carrossel" data-alvo="' + id + '-trilho" data-dir="1" aria-label="' + tx('Avançar a lista') + '">' + ic('chevron-right', 22) + '</button></span></div>' +
      '<ul class="trilho ' + (o.tipo || '') + '" id="' + id + '-trilho">' + itens + '</ul></section>';
  }
  var W_dur = function (s) { if (!s) return ''; return Math.max(1, Math.round(s / 60)) + ' min'; };

  /* ---------------- peças ---------------- */
  function seloPrep(t) { return '<span class="selo selo-prep">' + ic('clock', 16) + esc(t || tx('selo.emPreparacao')) + '</span>'; }
  function seloBreve() { return '<span class="selo selo-prep">' + ic('clock', 16) + tx('Em breve') + '</span>'; }
  function capaExp(e, cls) {
    if (e.capa) return '<img class="capa ' + (cls || '') + '" src="' + esc(e.capa) + '" alt="" loading="lazy">';
    var im = D.imagemDe(e);
    if (im) return '<img class="capa ' + (cls || '') + '" src="' + esc(im.leve || im.arquivo) + '" alt="" loading="lazy" decoding="async">';
    return '<span class="capa foto-provisoria ' + (cls || '') + '" style="--cor:' + D.corDe(e) + '" aria-hidden="true">' + SOMA.icone(e.icone || 'audio-lines', { tamanho: 40, traco: 1.4 }) + '</span>';
  }
  function capaIcone(cor, icone, cls) {
    return '<span class="capa foto-provisoria ' + (cls || '') + '" style="--cor:' + esc(cor) + '" aria-hidden="true">' + SOMA.icone(icone, { tamanho: 40, traco: 1.4 }) + '</span>';
  }
  function meta(e) { return e.disponivel ? esc(formato(e)) + ' · ' + dur(e.duracao) : esc(formato(e)) + ' · ' + seloPrep(); }
  function item(e, o) {
    o = o || {};
    var feito = SV.historico.concluida(e.id) && !o.semEstado;
    return '<li class="item' + (e.disponivel ? '' : ' item-prep') + '"><a class="item-link" href="#/experiencia/' + e.id + '">' + capaExp(e, 'capa-mini') +
      '<span class="item-txt">' + (o.rotulo ? '<span class="item-rot">' + o.rotulo + '</span>' : '') + '<span class="item-tit">' + esc(e.titulo) + '</span>' +
      '<span class="item-meta">' + meta(e) + (feito ? ' · <span class="selo selo-ok">' + ic('check', 16) + tx('Ouvida') + '</span>' : '') + '</span></span></a>' +
      (e.disponivel ? '<button class="botao-icone item-play" data-acao="tocar" data-id="' + e.id + '"' + (o.fila ? ' data-fila="' + o.fila + '"' : '') + ' aria-label="' + esc(tx('Ouvir') + ' ' + e.titulo) + '">' + ic('play', 24) + '</button>' : '') + '</li>';
  }
  function lista(itens, o) { return itens.length ? '<ul class="lista">' + itens.map(function (e) { return item(e, o); }).join('') + '</ul>' : ''; }
  function vazio(icone, titulo, texto, botao, principal) {
    var t = principal ? 'h1' : 'p';
    return '<div class="vazio">' + ic(icone, 32) + '<' + t + ' class="vazio-tit">' + titulo + '</' + t + '><p>' + texto + '</p>' + (botao || '') + '</div>';
  }
  /* barra do topo das páginas internas: Voltar e, quando houver, a ajuda sonora da tela */
  function barra(ajuda) {
    return '<div class="barra-topo"><button class="botao-voltar" data-acao="voltar">' + ic('arrow-left', 24) + '<span>' + tx('Voltar') + '</span></button>' + (ajuda ? botaoAjuda(ajuda) : '') + '</div>';
  }
  function botaoAjuda(chave, claro) {
    if (!SV.preferencias.obter().ajudaSonora) return '';
    return '<button class="botao-ajuda' + (claro ? ' botao-ajuda-claro' : '') + '" data-acao="ajuda" data-chave="' + chave + '">' + ic('volume-2', 22) + '<span>' + tx('Ajuda') + '</span></button>';
  }
  function avatar(cls) {
    var p = SV.usuario.perfil();
    if (p.foto) return '<span class="avatar ' + (cls || '') + '"><img src="' + esc(p.foto) + '" alt=""></span>';
    if (p.nome) return '<span class="avatar ' + (cls || '') + '" aria-hidden="true">' + esc(p.nome.trim().charAt(0).toUpperCase()) + '</span>';
    return '<span class="avatar ' + (cls || '') + '">' + ic('user-round', 24) + '</span>';
  }
  function barraProgresso(pct, rotulo) {
    return '<div class="progresso" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="' + esc(rotulo) + '"><i style="width:' + pct + '%"></i></div>';
  }
  function capaJornada(j, cls) {
    var im = D.imagem(j.imagem), f = j.capa || (im && im.arquivo) || (j.disponivel && D.capasPadrao().jornada);
    var c = D.categoria(j.categoria);
    return f ? '<img class="capa ' + cls + '" src="' + esc(f) + '" width="480" height="480" alt="" loading="lazy" decoding="async">' : capaIcone(c ? c.cor : '#3F7566', j.icone || 'route', cls);
  }
  function cartaoJornada(j) {
    var g = SV.jornadas.resumo(j), mins = j.experiencias.reduce(function (a, id) { var e = D.exp(id); return a + ((e && e.duracao) || 0); }, 0);
    return '<li><a class="cartao jornada-cartao" href="#/jornada/' + j.id + '">' + capaJornada(j, 'capa-mini') +
      '<span class="item-txt"><span class="item-tit">' + esc(j.nome) + '</span><span class="item-meta">' +
      (j.disponivel ? g.total + ' ' + tx('experiências') + ' · ' + tx('cerca de') + ' ' + dur(mins) : (j.duracaoDias ? j.duracaoDias + ' ' + tx('dias') : (j.planejadas || '') + ' ' + tx('experiências')) + ' · ' + seloPrep()) + '</span>' +
      (g.p ? barraProgresso(g.pct, g.feitas + ' de ' + g.total + ' concluídas') : '') + '</span>' + ic('chevron-right', 24) + '</a></li>';
  }
  function chips(grupo, itens, atual, acao, extra) {
    return '<div class="chips" role="group" aria-label="' + esc(grupo) + '">' + itens.map(function (x) {
      return '<button class="chip" data-acao="' + acao + '" data-valor="' + esc(x[0]) + '"' + (extra || '') + ' aria-pressed="' + (String(atual) === String(x[0])) + '">' + esc(x[1]) + '</button>';
    }).join('') + '</div>';
  }
  function radio(nome, valor, atual, rotulo, extra, desligado) {
    return '<label class="opcao' + (desligado ? ' opcao-desligada' : '') + '"><input type="radio" name="' + nome + '" value="' + esc(valor) + '"' + (String(atual) === String(valor) ? ' checked' : '') + (desligado ? ' disabled' : '') + ' data-pref="' + nome + '"><span>' + rotulo + (extra || '') + '</span></label>';
  }
  function interruptor(k, ligado, titulo, texto, acao) {
    return '<div class="tog"><span><b>' + titulo + '</b>' + (texto ? '<br><span class="texto2">' + texto + '</span>' : '') + '</span><button class="interruptor" role="switch" data-acao="' + (acao || 'pref-sw') + '" data-k="' + k + '" aria-checked="' + !!ligado + '" aria-label="' + esc(titulo) + '"></button></div>';
  }
  function aviso(icone, titulo, texto, cls) {
    return '<div class="cartao aviso ' + (cls || '') + '">' + ic(icone || 'info', 26) + '<div><p class="aviso-tit">' + titulo + '</p>' + (texto ? '<p>' + texto + '</p>' : '') + '</div></div>';
  }
  function parteDoDia() {
    var p = SV.recomendacoes.parteDoDia(), k = p === 'dia' ? 'tarde' : p;
    return { id: p, oi: tx('saudacao.' + k), rotulo: tx('momento.' + k) };
  }
  function quando(ts) {
    var d = new Date(ts), hoje = new Date(), ontem = new Date(); ontem.setDate(hoje.getDate() - 1);
    var hm = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    if (d.toDateString() === hoje.toDateString()) return tx('Hoje') + ', ' + hm;
    if (d.toDateString() === ontem.toDateString()) return tx('Ontem') + ', ' + hm;
    return SOMA.formatar.data(ts, { day: 'numeric', month: 'long' });
  }

  SOMA.ui = SOMA.ui || {};
  SOMA.ui.util = { esc: esc, ic: ic, tx: tx, mmss: mmss, dur: dur, horas: horas, formato: formato, simbolo: simbolo, logo: logo, foto: foto, cartaoAssunto: cartaoAssunto,
    seloPrep: seloPrep, seloBreve: seloBreve, banner: banner, poster: poster, posterJornada: posterJornada, carrossel: carrossel, capaExp: capaExp, capaIcone: capaIcone, capa: capaIcone, meta: meta, item: item, lista: lista, vazio: vazio, barra: barra,
    botaoAjuda: botaoAjuda, avatar: avatar, barraProgresso: barraProgresso, capaJornada: capaJornada, cartaoJornada: cartaoJornada, chips: chips, radio: radio,
    interruptor: interruptor, aviso: aviso, momento: parteDoDia, quando: quando, progressoJornada: function (j) { return SV.jornadas.resumo(j); } };
})();
