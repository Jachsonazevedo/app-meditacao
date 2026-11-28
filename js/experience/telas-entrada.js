/* Experience - porta de entrada: boas-vindas, conheça a plataforma, começar como visitante, acessar o perfil do aparelho, privacidade.
   Contas com telefone e senha ainda NÃO existem (sem servidor): os formulários ficam escondidos e o serviço de autenticação
   continua preparado em js/account/conta.js. Nada é simulado. */
(function () {
  var SV = SOMA.servicos, D = SV.catalogo, W = SOMA.ui.util, M = SOMA.MARCA;
  var esc = W.esc, ic = W.ic, tx = W.tx;

  function topoEntrada() {
    var tem = SV.usuario.temPerfil(), p = SV.usuario.perfil();
    return '<header class="entrada-topo">' + W.logo() + '<div class="entrada-util">' + W.botaoAjuda('boas-vindas') +
      '<button class="botao-ajuda" data-acao="aparencia">' + ic('accessibility', 22) + '<span>' + tx('Letras e cores') + '</span></button></div>' +
      (tem ? '<a class="botao botao-secundario botao-entrar" href="#/entrar">' + ic('user-round', 22) + '<span>' + (p.nome ? esc(p.nome) : tx('Meu perfil')) + '</span></a>' : '') + '</header>';
  }
  function informacoes() {
    return '<details class="detalhe bv-info"><summary>' + ic('shield-check') + '<span>' + tx('Privacidade, condições e informações importantes') + '</span>' + ic('chevron-down', 20) + '</summary><div>' +
      '<p><strong>' + tx('Privacidade.') + '</strong> ' + tx('Nesta fase não existe conta online: o seu nome, as suas preferências e o seu progresso ficam só neste aparelho. Não pedimos telefone, documento, endereço ou cartão.') + '</p>' +
      '<p><strong>' + tx('Condições.') + '</strong> ' + tx('O acesso Livre é gratuito. Nenhuma cobrança existe hoje.') + '</p>' +
      '<p><strong>' + tx('Importante.') + '</strong> ' + tx('O {marca} é uma plataforma de conhecimento. Não faz diagnóstico e não substitui o cuidado de um profissional. Em sofrimento intenso, ligue 188 (CVV); em emergência, 192 (SAMU).') + '</p>' +
      '<p><a href="#/privacidade">' + tx('Ler a política de privacidade') + '</a></p></div></details>';
  }
  function cartaoCat(a) { return W.cartaoAssunto({ href: a.href, nome: a.nome, imagem: a.imagem, cor: a.cor, icone: a.icone }); }

  /* ===================================================== BOAS-VINDAS */
  function boasVindas() {
    var sons = D.disponiveis().filter(function (e) { return e.categoria === 'sons-para-relaxar'; });
    var h = '<div class="entrada">' + topoEntrada() +
      W.banner({ id: 'bv-headline', h: 'h1', cls: 'banner-entrada', imagem: 'boas-vindas', prioridade: true,
        titulo: '<span>' + tx('Descubra como você funciona.') + '</span> <span>' + tx('Descubra como o mundo funciona.') + '</span> <span class="headline-destaque">' + tx('Basta ouvir.') + '</span>',
        texto: tx('Um universo de conhecimento ao seu alcance.'),
        acoes: '<a class="botao botao-primario botao-conversao" href="#/comecar" data-acao="cta">' + ic('play') + '<span>' + tx('Experimente grátis') + '</span></a>' +
          '<a class="botao botao-vidro" href="#/conheca">' + ic('info') + '<span>' + tx('Conheça a plataforma') + '</span></a>' }) +
      '<p class="entrada-gratis">' + ic('check', 18) + tx('Grátis, sem cartão e sem cadastro obrigatório.') + '</p>' +
      W.carrossel('bv-assuntos', tx('O que você quer descobrir?'), D.paginaInicial().map(cartaoCat).join(''), { tipo: 'trilho-assuntos' }) +
      '<section aria-labelledby="bv-universos"><h2 class="t-secao" id="bv-universos">' + tx('Dois universos de conhecimento') + '</h2><ul class="grade-universos">' +
        D.mundos().map(function (m) { return '<li>' + W.banner({ id: 'bv-m-' + m.id, cls: 'banner-universo', imagem: m.imagem, cor: m.cor, chapeu: esc(m.pergunta), titulo: esc(m.nome),
          acoes: '<a class="botao botao-primario" href="#/mundo/' + m.id + '">' + tx('Explorar') + ic('arrow-right', 20) + '</a>' }) + '</li>'; }).join('') + '</ul></section>' +
      (sons.length ? W.carrossel('bv-sons', tx('Sons para relaxar'), sons.map(function (e) { return W.poster(e); }).join(''), { tipo: 'trilho-posters' }) +
        '<p class="nota nota-sons">' + tx('São paisagens sonoras e músicas para descansar, já disponíveis. Os conteúdos de conhecimento estão em produção.') + '</p>' : '') +
      '<section class="entrada-final"><h2 class="entrada-h2">' + tx('Nunca é tarde para aprender.') + '</h2>' +
        '<p class="texto-grande">' + tx('Não importa sua idade ou até onde você estudou. O conhecimento também é para você.') + '</p>' +
        '<a class="botao botao-primario botao-conversao" href="#/comecar" data-acao="cta">' + tx('Experimente grátis') + '</a></section>' +
      informacoes() + '</div>';
    SV.metricas.registrar('visita_entrada');
    return { html: h, aba: null, titulo: tx('Boas-vindas'), semNav: true };
  }

  /* ===================================================== CONHEÇA A PLATAFORMA */
  function conheca() {
    var h = W.barra('boas-vindas') + '<div class="pagina pagina-conheca">' +
      W.banner({ id: 'cq-tit', h: 'h1', imagem: 'banner-inicio', titulo: tx('Conheça o {marca}'), texto: tx('Conhecimento para a vida, pela imagem e pelo som. Você reconhece o assunto pela foto, toca e escuta.') }) +
      '<h2 class="t-secao">' + tx('Dois universos') + '</h2><ul class="grade-universos">' + D.mundos().map(function (m) {
        return '<li>' + W.banner({ id: 'cq-m-' + m.id, cls: 'banner-universo', imagem: m.imagem, cor: m.cor, chapeu: esc(m.pergunta), titulo: esc(m.nome), acoes: '<a class="botao botao-primario" href="#/mundo/' + m.id + '">' + tx('Explorar') + '</a>' }) + '</li>';
      }).join('') + '</ul>' +
      '<h2 class="t-secao">' + tx('O que você encontra') + '</h2><ul class="recursos">' +
        [['mic', tx('Pesquise falando'), tx('Peça um assunto com a sua voz, ou digite.')], ['radio', tx('Minha rádio'), tx('Escolha quanto tempo você tem e escute uma sequência.')],
         ['message-circle-heart', tx('Meu guia'), tx('Ajuda para encontrar o que você procura.')], ['notebook-pen', tx('Meu Manual'), tx('Anote o que você descobre sobre você mesmo.')],
         ['route', tx('Jornadas'), tx('Sequências de vários dias, no seu ritmo.')], ['accessibility', tx('Feito para todos'), tx('Letras grandes, botões grandes e ajuda falada.')]]
          .map(function (r) { return '<li><span class="ben-ic">' + ic(r[0], 26) + '</span><span><b>' + r[1] + '</b><br><span class="texto2">' + r[2] + '</span></span></li>'; }).join('') + '</ul>' +
      '<h2 class="t-secao">' + tx('O caminho que seguimos com você') + '</h2><ol class="pilares">' + D.pilares().map(function (p) {
        return '<li class="pilar"><span class="pilar-ic">' + ic(p.icone, 28) + '</span><span class="item-txt"><span class="item-tit">' + esc(p.nome) + '</span><span class="pilar-exp">' + esc(p.explicacao) + '</span></span></li>';
      }).join('') + '</ol>' +
      '<p class="texto2 bloco-planos">' + tx('Hoje todo o conteúdo disponível é gratuito, no plano Livre. Planos pagos estão em preparação e nenhuma cobrança existe.') + '</p>' +
      (SV.usuario.sessaoAtiva() ? '' : '<div class="pilha-botoes"><a class="botao botao-primario botao-conversao" href="#/comecar" data-acao="cta">' + tx('Experimente grátis') + '</a></div>') + '</div>';
    return { html: h, aba: null, titulo: tx('Conheça a plataforma'), semNav: !SV.usuario.sessaoAtiva() };
  }

  /* ===================================================== COMEÇAR (perfil de visitante) */
  function comecar() {
    var p = SV.usuario.perfil();
    var h = '<div class="boas-vindas bv-passo">' + W.barra() + '<h1 class="t-titulo">' + tx('Como você gostaria de ser chamado?') + '</h1>' +
      '<p class="texto-grande">' + tx('Só o primeiro nome, se quiser.') + '</p>' +
      '<form data-form="comecar" action="#" novalidate><label for="campo-nome-bv" class="rotulo">' + tx('Primeiro nome') + ' <span class="opcional">(' + tx('opcional') + ')</span></label>' +
      '<input id="campo-nome-bv" data-foco class="campo-grande" type="text" maxlength="24" autocomplete="given-name" value="' + esc(p.nome) + '" placeholder="' + tx('Seu nome ou apelido') + '">' +
      '<p class="erro" id="erro-nome" role="alert"></p><button class="botao botao-primario botao-conversao" type="submit">' + tx('Começar') + '</button></form>' +
      '<button class="botao botao-terciario botao-cheio" data-acao="comecar-sem-nome">' + tx('Prefiro não dizer') + '</button>' +
      '<p class="nota">' + ic('lock', 18) + ' ' + tx('Fica guardado só neste aparelho. Não é uma conta online e não pedimos telefone, documento ou senha.') + '</p></div>';
    return { html: h, aba: null, titulo: tx('Começar'), semNav: true };
  }

  /* ===================================================== ACESSAR O PERFIL DO APARELHO */
  function entrar() {
    var p = SV.usuario.perfil(), tem = SV.usuario.temPerfil();
    var h = '<div class="boas-vindas bv-passo">' + W.barra('entrar') + '<h1 class="t-titulo">' + tx('Acessar meu perfil') + '</h1>';
    if (tem) h += '<section class="cartao continuar-perfil">' + W.avatar('avatar-g') + '<div><p class="texto2">' + tx('Perfil guardado neste aparelho') + '</p><p class="t-cartao">' + esc(p.nome || tx('Visitante')) + '</p></div>' +
      '<button class="botao botao-primario botao-conversao" data-acao="entrar-perfil" data-foco>' + ic('log-in') + '<span>' + (p.nome ? tx('Continuar como {nome}', { nome: esc(p.nome) }) : tx('Continuar')) + '</span></button></section>';
    else h += '<section class="cartao continuar-perfil"><p class="texto-grande">' + tx('Ainda não há um perfil neste aparelho.') + '</p><a class="botao botao-primario botao-conversao" href="#/comecar" data-foco>' + tx('Experimente grátis') + '</a></section>';
    h += '<p class="nota">' + ic('info', 18) + ' ' + tx('Por enquanto, o seu perfil existe só neste aparelho e neste navegador. Contas que funcionam em vários aparelhos estão em preparação.') + '</p></div>';
    return { html: h, aba: null, titulo: tx('Acessar meu perfil'), semNav: true };
  }

  /* ===================================================== PRIVACIDADE (pública) */
  function privacidade() {
    var h = W.barra() + '<div class="pagina pagina-texto"><h1 class="t-titulo">' + tx('Privacidade e condições de uso') + '</h1>' +
      W.aviso('info', tx('Versão provisória'), tx('Este texto descreve como o aplicativo funciona hoje. A política completa será revisada por um profissional antes do lançamento comercial.')) +
      '<h2 class="t-secao">' + tx('O que guardamos') + '</h2><ul class="passos"><li>' + tx('O primeiro nome (opcional), as preferências, os favoritos, o histórico e o progresso, só neste aparelho.') + '</li>' +
      '<li>' + tx('As anotações do Meu Manual ficam só na memória, a não ser que você escolha guardá-las neste aparelho.') + '</li>' +
      '<li>' + tx('Contagens de uso, sem nome e sem nada do que você escreve, só neste aparelho.') + '</li>' +
      '<li>' + tx('A conversa com o guia não é guardada.') + '</li></ul>' +
      '<h2 class="t-secao">' + tx('O que não fazemos') + '</h2><ul class="passos"><li>' + tx('Não enviamos os seus dados para nenhum servidor.') + '</li><li>' + tx('Não usamos ferramentas de publicidade nem de rastreamento.') + '</li>' +
      '<li>' + tx('Não pedimos documento, endereço, data de nascimento ou cartão.') + '</li></ul>' +
      '<h2 class="t-secao">' + tx('Os seus direitos') + '</h2><ul class="passos"><li>' + tx('Ver e baixar uma cópia de tudo o que está guardado: Meu perfil, Privacidade e meus dados.') + '</li>' +
      '<li>' + tx('Apagar tudo deste aparelho quando quiser.') + '</li></ul>' +
      '<h2 class="t-secao">' + tx('Condições') + '</h2><p>' + tx('O plano Livre é gratuito. Não existe cobrança. O {marca} é uma plataforma de conhecimento: não faz diagnóstico e não substitui o cuidado de um profissional de saúde.') + '</p></div>';
    return { html: h, aba: null, titulo: tx('Privacidade'), semNav: !SV.usuario.sessaoAtiva() };
  }

  SOMA.rotas.registrar({ 'boas-vindas': boasVindas, conheca: conheca, comecar: comecar, entrar: entrar, privacidade: privacidade,
    /* formulário de conta escondido até existir autenticação real */
    'criar-conta': function () { return { redirecionar: '#/entrar' }; } });

  function irParaInicio() { SOMA.app.entrarNoApp(); }
  SOMA.acoes.registrar({
    cta: function () { SV.metricas.registrar('experimentar_gratis'); },
    'comecar-sem-nome': function () { SV.usuario.definirVisitante(true); SV.metricas.registrar('perfil_criado', { tipo: 'sem-nome' }); irParaInicio(); },
    'entrar-perfil': function () { irParaInicio(); }
  });
  SOMA.formularios.registrar({
    comecar: function (f) {
      var v = f.querySelector('input').value.trim();
      SV.usuario.definirNome(v); SV.usuario.definirVisitante(true); SV.metricas.registrar('perfil_criado', { tipo: v ? 'com-nome' : 'sem-nome' }); irParaInicio();
    }
  });
})();
