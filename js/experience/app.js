/* Experience - controle do app: rotas (#/...), quem pode ver cada página, navegação (barra inferior no celular,
   barra lateral recolhível no computador), folhas, avisos, preferências, proteção de 4 números, Entrar e Sair.
   As telas e os botões de cada domínio ficam nos arquivos telas-*.js; aqui só o que é comum. */
(function () {
  var SV = SOMA.servicos, D = SV.catalogo, W = SOMA.ui.util, P = SOMA.player, M = SOMA.MARCA, esc = W.esc, ic = W.ic, tx = W.tx;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var conteudo = $('#conteudo'), nav = $('#navegacao'), playerEl = $('#player'), folhaEl = $('#folha'), avisoEl = $('#aviso');
  SOMA.ui.abaAtual = 'inicio';

  /* páginas que abrem sem ter passado pela entrada (links compartilhados e a própria entrada) */
  var PUBLICAS = ['boas-vindas', 'conheca', 'comecar', 'entrar', 'criar-conta', 'privacidade', 'experiencia', 'categoria', 'mundo', 'jornada', 'universo', 'area', 'necessidade', 'ouvindo'];
  var ENTRADA = ['boas-vindas', 'conheca', 'comecar', 'entrar', 'criar-conta', 'privacidade'];

  /* ---------------- avisos curtos (lidos pelo leitor de tela) ---------------- */
  var tAviso;
  SOMA.avisar = function (msg) {
    var dono = folhaEl.open ? folhaEl : playerEl.open ? playerEl : document.body;
    if (avisoEl.parentNode !== dono) dono.appendChild(avisoEl);
    avisoEl.classList.remove('on'); avisoEl.textContent = '';
    setTimeout(function () { avisoEl.textContent = msg; avisoEl.classList.add('on'); }, 40);
    clearTimeout(tAviso); tAviso = setTimeout(function () { avisoEl.classList.remove('on'); }, 4500);
  };

  /* ---------------- preferências: letras e cores ---------------- */
  var mqEscuro = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function aplicarPrefs() {
    var p = SV.preferencias.obter(), html = document.documentElement;
    html.style.fontSize = p.fonte + '%'; html.setAttribute('data-fonte', p.fonte);
    var tema = p.tema === 'sistema' ? (mqEscuro && mqEscuro.matches ? 'escuro' : 'claro') : p.tema;
    html.setAttribute('data-tema', tema);
    var m = $('meta[name=theme-color]'); if (m) m.setAttribute('content', tema === 'escuro' ? M.cores.barraEscuro : M.cores.barraClaro);
    try { localStorage.setItem('soma.aparencia', JSON.stringify({ fonte: p.fonte, tema: tema })); } catch (e) {}
  }
  if (mqEscuro && mqEscuro.addEventListener) mqEscuro.addEventListener('change', aplicarPrefs);

  /* ---------------- navegação ---------------- */
  var ABAS = [['inicio', 'nav.inicio', 'house', '#/inicio'], ['explorar', 'nav.explorar', 'search', '#/explorar'], ['guia', 'nav.guia', 'mic', '#/guia'], ['perfil', 'nav.perfil', 'user-round', '#/perfil']];
  var LATERAL = [['inicio', 'nav.inicio', 'house', '#/inicio'], ['explorar', 'nav.explorar', 'search', '#/explorar'], ['guia', 'nav.guia', 'mic', '#/guia'], ['manual', 'nav.manual', 'notebook-pen', '#/manual'],
    ['radio', 'nav.radio', 'radio', '#/radio'], ['jornadas', 'nav.jornadas', 'route', '#/jornadas'], ['favoritos', 'nav.favoritos', 'heart', '#/perfil/favoritos'], ['historico', 'nav.historico', 'history', '#/perfil/historico'], ['perfil', 'nav.perfil', 'user-round', '#/perfil']];
  function recolhida() { try { return localStorage.getItem('soma.lateral') === 'recolhida'; } catch (e) { return false; } }
  function pintarNav(aba) {
    var lado = recolhida();
    document.body.classList.toggle('lateral-recolhida', lado);
    nav.setAttribute('aria-label', tx('nav.rotulo'));
    nav.innerHTML = '<div class="nav-logo">' + W.logo() + '</div><ul class="nav-celular">' + ABAS.map(function (a) {
      return '<li><a class="aba" href="' + a[3] + '"' + (aba === a[0] ? ' aria-current="page"' : '') + '>' + ic(a[2], 26) + '<span>' + tx(a[1]) + '</span></a></li>';
    }).join('') + '</ul><ul class="nav-lateral">' + LATERAL.map(function (a) {
      return '<li><a class="aba" href="' + a[3] + '"' + (aba === a[0] ? ' aria-current="page"' : '') + (lado ? ' title="' + esc(tx(a[1])) + '"' : '') + '>' + ic(a[2], 24) + '<span class="aba-txt">' + tx(a[1]) + '</span></a></li>';
    }).join('') + '<li><button class="aba aba-sair" data-acao="sair"' + (lado ? ' title="' + esc(tx('Sair')) + '"' : '') + '>' + ic('log-out', 24) + '<span class="aba-txt">' + tx('Sair') + '</span></button></li></ul><button class="botao-recolher" data-acao="recolher-lateral" aria-expanded="' + !lado + '">' + ic(lado ? 'chevrons-right' : 'chevrons-left', 22) + '<span class="aba-txt">' + tx(lado ? 'Abrir o menu' : 'Recolher o menu') + '</span></button>';
  }

  /* ---------------- rotas ---------------- */
  function parte(t) { try { t = decodeURIComponent(t); } catch (e) { t = ''; } return /^[A-Za-z0-9_-]{1,80}$/.test(t) ? t : ''; }
  function rota(h) { var x = (h || location.hash).replace(/^#\/?/, '').split('?')[0].split('/'); return { nome: parte(x[0] || 'inicio') || 'nao-encontrado', p: x.slice(1, 4).map(parte) }; }
  var pilha = [], rolagens = {}, ultimaTela = '#/inicio', primeiraVez = true;
  function naoEncontrado() {
    return { html: W.barra() + '<div class="pagina">' + W.vazio('compass', tx('erro.paginaTitulo'), tx('erro.paginaTexto'), '<a class="botao botao-primario" href="#/inicio">' + tx('erro.paginaBotao') + '</a>', true) + '</div>', aba: null, titulo: tx('erro.paginaTitulo') };
  }
  SOMA.telas = { naoEncontrado: naoEncontrado };
  function faixaExterna() {
    return '<div class="faixa-externa">' + W.logo('', 28) + '<a class="botao botao-primario" href="#/comecar" data-acao="cta">' + tx('Experimente grátis') + '</a></div>';
  }
  function pintarTela(o) {
    o = o || {};
    var r = rota(ultimaTela), t, fn = SOMA.rotas.obter(r.nome), logado = SV.usuario.sessaoAtiva();
    try { t = fn ? fn(r.p[0], r.p[1], r.p) : naoEncontrado(); }
    catch (e) {
      SV.eventos.registrar('erro-tela', { tela: r.nome, mensagem: String(e && e.message).slice(0, 160) }); if (window.console) console.error(e);
      t = { html: W.barra() + '<div class="pagina">' + W.vazio('circle-help', tx('erro.telaTitulo'), tx('erro.telaTexto'), '<a class="botao botao-primario" href="#/inicio">' + tx('erro.paginaBotao') + '</a>', true) + '</div>', aba: null, titulo: tx('erro.telaTitulo') };
    }
    if (t.redirecionar) { location.replace(t.redirecionar); return; }
    var externo = !logado && ENTRADA.indexOf(r.nome) < 0;
    if (t.aba) SOMA.ui.abaAtual = t.aba;
    conteudo.innerHTML = (externo ? faixaExterna() : '') + t.html;
    conteudo.className = t.classe || '';
    document.body.classList.toggle('sem-nav', !!t.semNav || !logado);
    document.title = (t.titulo && r.nome !== 'inicio' ? t.titulo + ' · ' : '') + M.nomeExibicao + ' · ' + M.slogan;
    pintarNav(t.aba || SOMA.ui.abaAtual);
    depoisDe(r);
    if (o.manterRolagem) return;
    if (o.voltando && rolagens[ultimaTela] != null) window.scrollTo(0, rolagens[ultimaTela]); else window.scrollTo(0, 0);
    if (!o.inicial && !o.voltando) { var alvo = conteudo.querySelector('[data-foco]') || conteudo.querySelector('h1'); if (alvo) { alvo.setAttribute('tabindex', '-1'); alvo.focus({ preventScroll: true }); } }
  }
  function repintar() { rolagens[ultimaTela] = window.scrollY; pintarTela({ manterRolagem: true }); window.scrollTo(0, rolagens[ultimaTela]); }
  function aoMudarRota() {
    var h = location.hash || '#/inicio', r = rota(h);
    var voltando = pilha.length > 1 && pilha[pilha.length - 2] === h;
    if (voltando) pilha.pop(); else if (pilha[pilha.length - 1] !== h) pilha.push(h);
    if (r.nome === 'ouvindo') {
      if (!P.estado().exp) { location.replace(ultimaTela); return; }
      if (primeiraVez) pintarTela({ inicial: true });
      SOMA.playerUI.abrir(); primeiraVez = false; return;
    }
    if (playerEl.open) playerEl.close();
    if (!SV.usuario.sessaoAtiva() && PUBLICAS.indexOf(r.nome) < 0) { location.replace('#/boas-vindas'); return; }
    if (r.nome !== 'respirar' && SOMA.ui.resp.on) SOMA.ui.sons.respEncerrar(false);
    if (ultimaTela !== h) rolagens[ultimaTela] = window.scrollY;
    ultimaTela = h;
    pintarTela({ inicial: primeiraVez, voltando: voltando });
    primeiraVez = false;
  }
  function voltar() {
    if (pilha.length > 1) history.back();
    else { var r = rota(ultimaTela); location.hash = !SV.usuario.sessaoAtiva() ? '#/boas-vindas' : ['experiencia', 'categoria', 'mundo', 'sintonias', 'respirar'].indexOf(r.nome) >= 0 ? '#/explorar' : r.nome === 'lista' ? '#/perfil/listas' : r.nome === 'perfil' ? '#/perfil' : '#/inicio'; }
  }
  function depoisDe(r) {
    if (r.nome === 'guia' && SOMA.ui.guia) SOMA.ui.guia.rolar(false);
    if (r.nome === 'experiencia') atualizarBotaoBaixar(r.p[0]);
    if (r.nome === 'perfil' && r.p[0] === 'ajuda' && convite) { var b = $('#botao-instalar'); if (b) b.hidden = false; }
  }

  /* ---------------- tocador ---------------- */
  function abrirPlayer() { if (rota().nome !== 'ouvindo') location.hash = '#/ouvindo'; else SOMA.playerUI.abrir(); }
  function minimizarPlayer() { if (rota().nome === 'ouvindo') { if (pilha.length > 1) history.back(); else location.replace(ultimaTela); } else if (playerEl.open) playerEl.close(); }
  playerEl.addEventListener('cancel', function (ev) { ev.preventDefault(); minimizarPlayer(); });
  function filaIds(ref, id) {
    if (!ref) return [];
    var l = ref === 'favoritos' ? SV.favoritos.lista() : ref.indexOf('lista:') === 0 ? ((SV.listas.obter(ref.slice(6)) || {}).itens || []) : [];
    var i = l.indexOf(id); return i < 0 ? [] : l.slice(i + 1);
  }
  function tocar(id, desde, ref) {
    var e = D.exp(id);
    if (!e || !e.disponivel) { SOMA.avisar(tx('conteudo.emPreparacao')); return; }
    if (!SV.planos.pode(e).permitido) { SOMA.avisar(tx('Este conteúdo faz parte de um plano que ainda não está disponível.')); return; }
    var st = P.estado();
    if (st.exp && st.exp.id === id && desde == null) { if (!st.tocando) P.tocar(); abrirPlayer(); return; }
    if (desde == null) {
      var pos = SV.historico.posicao(id);
      if (pos > 10) {
        folha(tx('Continuar de onde parou?'), '<p class="texto-grande">' + esc(e.titulo) + '</p><div class="pilha-botoes">' +
          '<button class="botao botao-primario botao-cheio" data-acao="tocar" data-id="' + id + '" data-desde="' + pos + '"' + (ref ? ' data-fila="' + esc(ref) + '"' : '') + '>' + ic('play') + '<span>' + tx('Continuar de onde parei') + ' (' + W.mmss(pos) + ')</span></button>' +
          '<button class="botao botao-secundario botao-cheio" data-acao="tocar" data-id="' + id + '" data-desde="0"' + (ref ? ' data-fila="' + esc(ref) + '"' : '') + '>' + ic('rotate-ccw') + '<span>' + tx('Começar do início') + '</span></button></div>');
        return;
      }
      desde = 0;
    }
    fecharFolha();
    P.carregar(e, { tocar: true, desde: desde, fila: filaIds(ref, id) });
    abrirPlayer();
  }

  /* ---------------- folhas (caixas que sobem de baixo) ---------------- */
  var focoAntes = null;
  function folha(titulo, corpo) {
    focoAntes = document.activeElement;
    folhaEl.innerHTML = '<div class="folha-int"><div class="folha-cab"><h2 class="t-cartao" id="folha-tit">' + titulo + '</h2><button class="botao-icone" data-acao="fechar-folha" aria-label="' + tx('Fechar') + '">' + ic('x') + '</button></div>' + corpo + '</div>';
    if (!folhaEl.open) { try { folhaEl.showModal(); } catch (e) { folhaEl.setAttribute('open', ''); } }
    var alvo = folhaEl.querySelector('select,textarea,input:not([type=radio]),.folha-int .pilha-botoes button,.folha-int .botao');
    if (alvo) setTimeout(function () { alvo.focus(); }, 30);
  }
  function fecharFolha() { if (folhaEl.open) folhaEl.close(); }
  folhaEl.addEventListener('close', function () { SV.voz.calar(); if (focoAntes && document.contains(focoAntes)) try { focoAntes.focus({ preventScroll: true }); } catch (e) {} });
  folhaEl.addEventListener('click', function (ev) { if (ev.target === folhaEl) fecharFolha(); });
  function formNome(form, rotulo, valor, botao) {
    return '<form data-form="' + esc(form) + '" action="#"><label for="campo-folha" class="rotulo">' + rotulo + '</label><input id="campo-folha" class="campo-grande" type="text" maxlength="40" value="' + esc(valor || '') + '">' +
      '<p class="erro" id="erro-folha" role="alert"></p><button class="botao botao-primario botao-cheio" type="submit">' + botao + '</button></form>';
  }
  function erroFolha(msg) { var er = $('#erro-folha'); if (er) er.textContent = msg; }

  /* ---------------- microfone: aviso na primeira vez ---------------- */
  function confirmarMicrofone(seguir) {
    var visto = false; try { visto = localStorage.getItem('soma.aviso-microfone') === '1'; } catch (e) {}
    if (visto) { seguir(); return; }
    SOMA.ui._seguirMic = seguir;
    folha(tx('Usar o microfone'), '<p class="texto-grande">' + tx('Para entender a sua voz, o navegador usa o serviço de reconhecimento de fala dele (no Chrome, do Google). O {marca} recebe só o texto.') + '</p>' +
      '<p class="texto2">' + tx('O navegador vai pedir permissão para usar o microfone. Se preferir, você pode digitar.') + '</p><button class="botao botao-primario botao-cheio" data-acao="mic-ok">' + ic('mic') + '<span>' + tx('Entendi, usar o microfone') + '</span></button>');
  }

  /* ---------------- entrar e sair ---------------- */
  function entrarNoApp() { SV.usuario.entrar(); SV.metricas.registrar('entrada'); location.replace('#/inicio'); }
  function sairDoApp() {
    P.fechar(); SOMA.ui.sons.parar(); if (SOMA.ui.resp.on) SOMA.ui.sons.respEncerrar(false); SV.voz.calar(); SV.voz.parar();
    if (SOMA.ui.guia) SOMA.ui.guia.reiniciar();
    SOMA.ui.busca = { q: '', filtro: '', paginas: 1 }; SOMA.ui.pedido = { texto: '', resultado: null }; SOMA.ui.radio = { min: 0 };
    if (!SV.manual.guardaNoAparelho()) SV.manual.limparMemoria();
    SV.metricas.registrar('saida'); SV.usuario.sair(); fecharFolha(); soltarTrava();
    pilha = []; location.replace('#/boas-vindas');
  }

  /* ---------------- baixar para ouvir sem internet ---------------- */
  var CACHE_DL = 'soma-downloads';
  function atualizarBotaoBaixar(id) {
    var b = $('#botao-baixar'), e = D.exp(id); if (!b || !e || !SV.audios.baixavel(e)) return;
    caches.open(CACHE_DL).then(function (c) { return c.match(SV.audios.endereco(e)); }).then(function (r) {
      b.dataset.baixado = r ? '1' : '';
      b.innerHTML = r ? ic('circle-check') + '<span>' + tx('Disponível sem internet · remover') + '</span>' : ic('download') + '<span>' + tx('Baixar para ouvir sem internet') + '</span>';
    });
  }
  function baixar(id, b) {
    var e = D.exp(id); if (!e || !SV.audios.baixavel(e)) return;
    var arquivo = SV.audios.endereco(e);
    if (b.dataset.baixado) { caches.open(CACHE_DL).then(function (c) { return c.delete(arquivo); }).then(function () { SOMA.avisar(tx('Áudio removido deste aparelho.')); atualizarBotaoBaixar(id); }); return; }
    b.disabled = true; b.innerHTML = '<span class="girando" aria-hidden="true"></span><span>' + tx('Baixando…') + '</span>';
    caches.open(CACHE_DL).then(function (c) { return c.add(arquivo); })
      .then(function () { SOMA.avisar(tx('Pronto. Este áudio agora toca sem internet.')); }, function () { SOMA.avisar(tx('Não foi possível baixar agora. Verifique a conexão.')); })
      .then(function () { b.disabled = false; atualizarBotaoBaixar(id); });
  }

  /* ---------------- proteção com 4 números (trava local) ---------------- */
  function resumo(p) {
    if (window.crypto && crypto.subtle && window.TextEncoder) return crypto.subtle.digest('SHA-256', new TextEncoder().encode('trilha-do-triunfo:' + p))   /* prefixo da versão 1, para não invalidar proteções já criadas */
      .then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return x.toString(16).padStart(2, '0'); }).join(''); });
    var h = 7; for (var i = 0; i < p.length; i++) h = (h * 31 + p.charCodeAt(i)) | 0; return Promise.resolve('x' + h);
  }
  var trava = $('#trava');
  function mostrarTrava() {
    var p = SV.usuario.perfil();
    trava.innerHTML = '<div class="trava-int">' + W.logo() + '<h1 class="t-titulo">' + (p.nome ? tx('Olá, {nome}!', { nome: esc(p.nome) }) : tx('Olá!')) + '</h1><p class="texto-grande">' + tx('Digite os seus 4 números.') + '</p>' +
      '<form data-form="trava" action="#"><label for="campo-trava" class="sr">' + tx('Seus 4 números') + '</label><input id="campo-trava" class="campo-pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off">' +
      '<p class="erro" id="erro-trava" role="alert"></p><button class="botao botao-primario botao-cheio botao-grande" type="submit">' + tx('Entrar') + '</button></form>' +
      '<button class="botao botao-terciario botao-cheio" data-acao="esqueci-pin">' + tx('Esqueci os números') + '</button></div>';
    trava.hidden = false; document.body.classList.add('travado');
    setTimeout(function () { var c = $('#campo-trava'); if (c) c.focus(); }, 60);
  }
  function soltarTrava() { trava.hidden = true; trava.innerHTML = ''; document.body.classList.remove('travado'); }

  /* ---------------- instalação ---------------- */
  var convite = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); convite = e; var b = $('#botao-instalar'); if (b) b.hidden = false; });

  /* ---------------- foto do perfil ---------------- */
  $('#foto-in').addEventListener('change', function (ev) {
    var f = ev.target.files[0]; if (!f) return;
    if (!/^image\//.test(f.type) || f.size > 15e6) { SOMA.avisar(tx('Escolha uma imagem de até 15 MB.')); return; }
    var r = new FileReader();
    r.onload = function () {
      var im = new Image();
      im.onload = function () { var c = document.createElement('canvas'), n = 240, l = Math.min(im.width, im.height); c.width = c.height = n;
        c.getContext('2d').drawImage(im, (im.width - l) / 2, (im.height - l) / 2, l, l, 0, 0, n, n); SV.usuario.definirFoto(c.toDataURL('image/jpeg', .82)); repintar(); SOMA.avisar(tx('Foto atualizada.')); };
      im.onerror = function () { SOMA.avisar(tx('Não consegui abrir esta imagem.')); }; im.src = r.result;
    };
    r.readAsDataURL(f);
  });

  /* ---------------- botões comuns ---------------- */
  SOMA.acoes.registrar({
    voltar: voltar,
    tocar: function (d, b, ev) { ev.preventDefault(); tocar(d.id, d.desde != null && d.desde !== '' ? +d.desde : null, d.fila); },
    'fechar-folha': fecharFolha,
    'mic-ok': function () { try { localStorage.setItem('soma.aviso-microfone', '1'); } catch (e) {} fecharFolha(); var s = SOMA.ui._seguirMic; SOMA.ui._seguirMic = null; if (s) setTimeout(s, 60); },
    ajuda: function (d) {
      var texto = tx('ajuda.' + d.chave); if (texto === 'ajuda.' + d.chave) return;
      var falou = SV.voz.falar(texto); SV.metricas.registrar('ajuda_sonora', { id: d.chave });
      folha(tx('Ajuda'), '<p class="texto-grande">' + esc(texto) + '</p>' + (falou ? '<button class="botao botao-secundario botao-cheio" data-acao="ajuda-parar">' + ic('square') + '<span>' + tx('Parar a voz') + '</span></button>'
        : '<p class="nota">' + tx('A voz do aparelho não está disponível neste navegador; por isso a ajuda aparece escrita.') + '</p>'));
    },
    'ajuda-parar': function () { SV.voz.calar(); fecharFolha(); },
    aparencia: function () { folha(tx('Letras e cores'), SOMA.ui.blocoAparencia(SV.retrato())); },
    'recolher-lateral': function () { try { localStorage.setItem('soma.lateral', recolhida() ? 'aberta' : 'recolhida'); } catch (e) {} pintarNav(SOMA.ui.abaAtual); },
    sair: function () {
      var guarda = SV.manual.guardaNoAparelho(), n = SV.manual.todos().length;
      folha(tx('Sair do {marca}?'), '<p class="texto-grande">' + tx('O seu perfil, as suas preferências e o seu progresso continuam guardados neste aparelho para a próxima vez.') + '</p>' +
        (!guarda && n ? '<p class="texto2">' + tx('As anotações do Meu Manual que não foram guardadas no aparelho serão descartadas.') + '</p>' : '') +
        '<div class="pilha-botoes"><button class="botao botao-primario botao-cheio" data-acao="sair-sim">' + ic('log-out') + '<span>' + tx('Sair') + '</span></button><button class="botao botao-terciario botao-cheio" data-acao="fechar-folha">' + tx('Cancelar') + '</button></div>');
    },
    'sair-sim': sairDoApp,
    favorito: function (d, b) { var on = SV.favoritos.alternar(d.id); b.setAttribute('aria-pressed', on); b.querySelector('span').textContent = tx(on ? 'Salvo nos favoritos' : 'Salvar nos favoritos'); SOMA.avisar(tx(on ? 'Salvo nos favoritos.' : 'Removido dos favoritos.')); },
    'add-lista': function (d) {
      var e = D.exp(d.id); if (!e) return;
      folha(tx('Pôr numa lista'), '<p class="texto2">' + esc(e.titulo) + '</p><ul class="lista-folha">' + SV.listas.todas().map(function (l) {
        var tem = l.itens.indexOf(d.id) >= 0;
        return '<li><button class="botao botao-terciario botao-cheio" data-acao="lista-alternar" data-lista="' + esc(l.id) + '" data-id="' + d.id + '">' + ic(tem ? 'circle-check' : 'list') + '<span>' + esc(l.nome) + (tem ? ' · ' + tx('já está (tirar)') : '') + '</span></button></li>';
      }).join('') + '</ul>' + formNome('lista-nova:' + d.id, tx('Ou crie uma lista nova'), '', tx('Criar e pôr nesta lista')));
    },
    'lista-alternar': function (d) { var l = SV.listas.obter(d.lista); if (!l) return; var entrou = SV.listas.alternarItem(d.lista, d.id); fecharFolha(); SOMA.avisar(tx(entrou ? 'Colocado em' : 'Tirado de') + ' ' + l.nome + '.'); },
    'compartilhar-rota': function (d) {
      var url = SV.compartilhar.link(d.rota), titulo = (d.titulo || M.nomeExibicao) + (d.rota ? ' · ' + M.nomeExibicao : ''), texto = tx('Olha o que eu encontrei no {marca}:');
      SV.metricas.registrar('compartilhamento', { tipo: (d.rota || 'app').split('/')[0] || 'app' });
      SV.compartilhar.abrir({ title: titulo, text: texto, url: url }).then(function (r) {
        if (r !== 'sem-suporte') return;
        folha(tx('Compartilhar'), '<div class="pilha-botoes"><a class="botao botao-primario botao-cheio" href="' + esc(SV.compartilhar.whatsapp(texto + ' ' + titulo, url)) + '" target="_blank" rel="noopener noreferrer">' + ic('message-circle') + '<span>' + tx('Enviar pelo WhatsApp') + '</span></a>' +
          '<button class="botao botao-secundario botao-cheio" data-acao="copiar" data-valor="' + esc(url) + '">' + ic('copy') + '<span>' + tx('Copiar o link') + '</span></button></div><p class="nota">' + esc(url) + '</p>');
      });
    },
    copiar: function (d) { (navigator.clipboard ? navigator.clipboard.writeText(d.valor) : Promise.reject()).then(function () { SOMA.avisar(tx('Link copiado.')); fecharFolha(); }, function () { SOMA.avisar(tx('Não foi possível copiar. O link é:') + ' ' + d.valor); }); },
    baixar: function (d, b) { baixar(d.id, b); },
    interesse: function (d, b) { b.setAttribute('aria-pressed', SV.usuario.alternarInteresse(d.valor)); },
    'pref-sw': function (d, b) {
      var atual = SV.preferencias.obter()[d.k] === true; SV.preferencias.definir(d.k, !atual); b.setAttribute('aria-checked', !atual);
      if (d.k === 'ajudaSonora') SOMA.avisar(tx(!atual ? 'Botão de ajuda falada ligado.' : 'Botão de ajuda falada desligado.'));
    },
    foto: function () { var i = $('#foto-in'); i.value = ''; i.click(); },
    'tirar-foto': function () { SV.usuario.definirFoto(''); repintar(); },
    'pin-criar': function () {
      folha(tx('Proteção com 4 números'), '<p class="texto2">' + tx('Escolha 4 números fáceis de lembrar. Eles só valem neste aparelho.') + '</p><form data-form="pin" action="#">' +
        '<label class="rotulo" for="pin1">' + tx('Seus 4 números') + '</label><input id="pin1" class="campo-pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off">' +
        '<label class="rotulo" for="pin2">' + tx('Repita os 4 números') + '</label><input id="pin2" class="campo-pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off">' +
        '<p class="erro" id="erro-pin" role="alert"></p><button class="botao botao-primario botao-cheio" type="submit">' + tx('Criar a proteção') + '</button></form>');
    },
    'pin-tirar': function () { SV.usuario.definirProtecao(''); repintar(); SOMA.avisar(tx('Proteção retirada.')); },
    'esqueci-pin': function () { folha(tx('Esqueceu os números?'), '<p class="texto-grande">' + tx('Você pode tirar a proteção. O seu nome, os favoritos e o progresso continuam guardados neste aparelho.') + '</p><button class="botao botao-primario botao-cheio" data-acao="pin-zerar">' + tx('Tirar a proteção e entrar') + '</button>'); },
    'pin-zerar': function () { SV.usuario.definirProtecao(''); fecharFolha(); soltarTrava(); },
    'limpar-historico': function () { SV.historico.limpar(); repintar(); SOMA.avisar(tx('Histórico limpo.')); },
    'nova-lista': function () { folha(tx('Criar uma lista'), formNome('lista-nova', tx('Nome da lista'), '', tx('Criar'))); },
    'renomear-lista': function (d) { folha(tx('Mudar o nome'), formNome('lista-renomear:' + d.id, tx('Novo nome'), (SV.listas.obter(d.id) || {}).nome, tx('Guardar'))); },
    'apagar-lista': function (d) { folha(tx('Apagar esta lista?'), '<p class="texto-grande">' + tx('As experiências continuam no {marca}. Só a sua lista é apagada.') + '</p><button class="botao botao-perigo botao-cheio" data-acao="apagar-lista-sim" data-id="' + esc(d.id) + '">' + tx('Apagar a lista') + '</button>'); },
    'apagar-lista-sim': function (d) { SV.listas.apagar(d.id); fecharFolha(); location.hash = '#/perfil/listas'; },
    'tirar-da-lista': function (d) { SV.listas.tirarItem(d.lista, d.id); repintar(); },
    'tocar-lista': function (d) {
      var lt = SV.listas.obter(d.id); if (!lt) return;
      var disp = lt.itens.filter(function (x) { var e = D.exp(x); return e && e.disponivel; });
      if (disp.length) { P.carregar(D.exp(disp[0]), { tocar: true, desde: 0, fila: disp.slice(1) }); abrirPlayer(); }
    },
    'exportar-dados': function () {
      var ok = SOMA.ui.baixarArquivo('meus-dados.json', JSON.stringify(SV.usuario.exportar(), null, 2), 'application/json');
      SOMA.avisar(ok ? tx('Cópia criada: meus-dados.json.') : tx('Não foi possível criar a cópia neste navegador.'));
    },
    'limpar-dados': function () {
      folha(tx('Apagar o seu perfil deste aparelho?'), '<p class="texto-grande">' + tx('Isto apaga deste aparelho o seu nome, preferências, favoritos, listas, histórico, progresso, Meu Manual e os áudios baixados. Não dá para desfazer.') + '</p>' +
        '<button class="botao botao-perigo botao-cheio" data-acao="limpar-dados-sim">' + tx('Apagar tudo deste aparelho') + '</button>');
    },
    'limpar-dados-sim': function () {
      P.fechar(); SOMA.ui.sons.parar(); SV.usuario.apagarTudo();
      try { localStorage.removeItem('soma.aparencia'); localStorage.removeItem('soma.aviso-microfone'); localStorage.removeItem('soma.lateral'); } catch (e) {}
      (('caches' in window) ? caches.delete(CACHE_DL) : Promise.resolve()).then(function () { location.replace(location.pathname + '#/boas-vindas'); location.reload(); });
    },
    instalar: function (d, b) { if (convite) { convite.prompt(); convite = null; b.hidden = true; } }
  });

  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-acao]'); if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true') return;
    var f = SOMA.acoes.obter(b.dataset.acao); if (f) f(b.dataset, b, ev);
  });

  /* ---------------- formulários ---------------- */
  SOMA.formularios.registrar({
    nome: function (f, val) { SV.usuario.definirNome(val); SOMA.avisar(tx('Nome guardado.')); repintar(); },
    trava: function (f, val) {
      resumo(val).then(function (h) { if (h === SV.usuario.protecao()) soltarTrava(); else { $('#erro-trava').textContent = tx('Números diferentes. Tente de novo.'); var c = $('#campo-trava'); c.value = ''; c.focus(); } });
    },
    pin: function () {
      var a = $('#pin1').value, b = $('#pin2').value;
      if (!/^\d{4}$/.test(a)) { $('#erro-pin').textContent = tx('Use exatamente 4 números.'); return; }
      if (a !== b) { $('#erro-pin').textContent = tx('Os números não são iguais. Tente de novo.'); return; }
      resumo(a).then(function (h) { SV.usuario.definirProtecao(h); fecharFolha(); repintar(); SOMA.avisar(tx('Proteção criada.')); });
    },
    'lista-nova': function (f, val) { if (!val) return erroFolha(tx('Escreva um nome.')); var n = SV.listas.criar(val); fecharFolha(); location.hash = '#/lista/' + n.id; },
    'lista-nova:': function (f, val, tipo) { if (!val) return erroFolha(tx('Escreva um nome.')); var alvo = tipo.split(':')[1]; SV.listas.criar(val, alvo && D.exp(alvo) ? alvo : null); fecharFolha(); SOMA.avisar(tx('Lista criada:') + ' ' + val + '.'); },
    'lista-renomear:': function (f, val, tipo) { if (!val) return erroFolha(tx('Escreva um nome.')); SV.listas.renomear(tipo.split(':')[1], val); fecharFolha(); repintar(); }
  });
  document.addEventListener('submit', function (ev) {
    var f = ev.target, tipo = f.dataset.form; if (!tipo) return;
    ev.preventDefault();
    var campo = f.querySelector('input,textarea'), val = campo ? campo.value.trim() : '', fn = SOMA.formularios.obter(tipo);
    if (fn) fn(f, val, tipo);
  });
  document.addEventListener('input', function (ev) { (SOMA.ui.aoDigitar || []).forEach(function (fn) { fn(ev.target); }); });
  document.addEventListener('change', function (ev) {
    var t = ev.target; if (!t.dataset || !t.dataset.pref) return;
    var k = t.dataset.pref; SV.preferencias.definir(k, t.value);
    if (k === 'fonte' || k === 'tema') { aplicarPrefs(); SOMA.avisar(tx(k === 'fonte' ? 'Tamanho das letras alterado.' : 'Cores alteradas.')); }
    else if (k === 'velocidade') { P.velocidade(+t.value); SOMA.avisar(tx('Velocidade alterada.')); }
  });

  /* ---------------- conexão ---------------- */
  window.addEventListener('offline', function () { SOMA.avisar(tx('conexao.caiu')); });
  window.addEventListener('online', function () { SOMA.avisar(tx('conexao.voltou')); });

  SOMA.app = Object.assign(SOMA.app || {}, { repintar: repintar, folha: folha, fecharFolha: fecharFolha, erroFolha: erroFolha, formNome: formNome, abrirPlayer: abrirPlayer, minimizarPlayer: minimizarPlayer,
    rotaAtual: function () { return rota(ultimaTela).nome; }, entrarNoApp: entrarNoApp, sairDoApp: sairDoApp, confirmarMicrofone: confirmarMicrofone, tocar: tocar, aplicarPrefs: aplicarPrefs });

  /* ---------------- início ---------------- */
  var pular = $('.pular'); if (pular) pular.addEventListener('click', function (ev) { ev.preventDefault(); conteudo.focus(); });
  SV.compartilhar.capturarOrigem();
  aplicarPrefs();
  window.addEventListener('hashchange', aoMudarRota);
  if (!location.hash) history.replaceState(null, '', location.pathname + location.search + (SV.usuario.sessaoAtiva() ? '#/inicio' : '#/boas-vindas'));
  aoMudarRota();
  if (SV.usuario.protecao() && SV.usuario.sessaoAtiva()) mostrarTrava();

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    var jaControlado = !!navigator.serviceWorker.controller;
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        if (!jaControlado) return;
        reg.addEventListener('updatefound', function () {
          var w = reg.installing; if (!w) return;
          w.addEventListener('statechange', function () { if (w.state === 'activated' && navigator.serviceWorker.controller) SOMA.avisar(tx('O {marca} foi atualizado. A nova versão vale na próxima vez que você abrir o app.')); });
        });
      }).catch(function () {});
    });
  }
})();
