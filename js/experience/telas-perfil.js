/* Experience - Meu perfil: dados, interesses, assinatura, indicações, preferências, acessibilidade, idioma, histórico,
   favoritos, listas, ajuda, privacidade, Sair e apagar o perfil. Mostra só o que funciona para o tipo de conta;
   o que depende de servidor aparece como indisponível, de forma clara. */
(function () {
  var SV = SOMA.servicos, D = SV.catalogo, W = SOMA.ui.util, CFG = SOMA.CONFIG, M = SOMA.MARCA;
  var esc = W.esc, ic = W.ic, tx = W.tx;

  function grupo(titulo, itens) {
    return '<h2 class="t-secao">' + titulo + '</h2><ul class="menu-espaco">' + itens.map(function (i) {
      return '<li><a class="cartao menu-item" href="#/perfil/' + i[0] + '"><span class="menu-ic">' + ic(i[1], 26) + '</span><span class="item-txt"><span class="item-tit">' + i[2] + '</span><span class="item-meta">' + i[3] + '</span></span>' + ic('chevron-right') + '</a></li>';
    }).join('') + '</ul>';
  }
  function perfil(secao) {
    if (secao) return perfilSecao(secao);
    var s = SV.retrato(), p = s.perfil, concl = SV.historico.totalConcluidas(), cont = SV.historico.emAndamento().length, ini = SV.jornadas.iniciadas().length;
    var plano = SV.planos.atual();
    var h = '<div class="pagina"><div class="titulo-linha"><h1 class="sr">' + tx('nav.perfil') + '</h1></div><header class="espaco-topo">' + W.avatar('avatar-g') + '<div><p class="saudacao saudacao-esc">' + (p.nome ? tx('Olá, {nome}!', { nome: esc(p.nome) }) : tx('Olá!')) + '</p>' +
      '<p class="texto2">' + tx('Perfil de visitante neste aparelho') + ' · ' + tx('Plano') + ' ' + esc(plano.nome) + '</p></div>' + W.botaoAjuda('perfil') + '</header>' +
      '<dl class="numeros"><div><dt>' + tx('Tempo ouvido') + '</dt><dd>' + W.horas(s.estatisticas.segundos) + '</dd></div><div><dt>' + tx('Experiências concluídas') + '</dt><dd>' + concl + '</dd></div>' +
      '<div><dt>' + tx('Jornadas iniciadas') + '</dt><dd>' + ini + '</dd></div></dl>' +
      grupo(tx('Minha conta'), [['dados', 'user-round', tx('Meus dados'), tx('Nome, foto, telefone e proteção')], ['interesses', 'heart', tx('Meus interesses'), SV.usuario.interesses().length + ' ' + tx('assuntos escolhidos')],
        ['assinatura', 'crown', tx('Minha assinatura'), tx('Plano') + ' ' + esc(plano.nome)], ['indique', 'gift', tx('Indique e ganhe'), tx('Em preparação')]]) +
      grupo(tx('Minhas coisas'), [['favoritos', 'heart', tx('Favoritos'), s.favoritos.length ? s.favoritos.length + ' ' + tx('salvos') : tx('Nenhum ainda')], ['continuar', 'circle-play', tx('Continuar ouvindo'), cont ? cont + ' ' + tx('em andamento') : tx('Nada pela metade')],
        ['historico', 'history', tx('Histórico'), s.historico.length ? tx('Últimas') + ' ' + Math.min(s.historico.length, 60) : tx('Ainda vazio')], ['listas', 'list', tx('Minhas listas'), s.listas.length ? s.listas.length + ' ' + tx(s.listas.length === 1 ? 'lista' : 'listas') : tx('Crie a sua sequência')],
        ['jornadas', 'route', tx('Minhas jornadas'), ini ? ini + ' ' + tx('iniciadas') : tx('Veja as jornadas')]]) +
      grupo(tx('Preferências'), [['acessibilidade', 'accessibility', tx('Acessibilidade e aparência'), tx('Tamanho das letras, cores e ajuda falada')], ['audio', 'headphones', tx('Preferências de áudio'), tx('Velocidade e reprodução contínua')],
        ['idioma', 'languages', tx('Idioma'), 'Português (Brasil)']]) +
      grupo(tx('Ajuda e privacidade'), [['ajuda', 'circle-help', tx('Ajuda'), tx('Como usar, apoio e instalação')], ['privacidade', 'shield-check', tx('Privacidade e meus dados'), tx('Ver, baixar e apagar os seus dados')]]) +
      '<div class="pilha-botoes sair-bloco"><button class="botao botao-secundario botao-cheio botao-sair" data-acao="sair">' + ic('log-out') + '<span>' + tx('Sair') + '</span></button></div></div>';
    return { html: h, aba: 'perfil', titulo: tx('nav.perfil') };
  }

  function perfilSecao(sec) {
    var s = SV.retrato(), p = s.perfil, h = W.barra(), t = '';
    if (sec === 'dados' || sec === 'preferencias') {
      t = tx('Meus dados');
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">' + tx('Meu nome') + '</h2><p class="texto2">' + tx('Só o primeiro nome. Nomes iguais aos de outras pessoas não têm problema.') + '</p><form data-form="nome" action="#" class="form-linha"><label for="campo-nome" class="sr">' + tx('Primeiro nome') + '</label>' +
        '<input id="campo-nome" type="text" maxlength="24" autocomplete="given-name" value="' + esc(p.nome) + '" placeholder="' + tx('Seu primeiro nome') + '"><button class="botao botao-primario" type="submit">' + tx('Guardar') + '</button></form></section>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">' + tx('Foto') + '</h2><div class="form-linha">' + W.avatar('avatar-g') + '<div class="pilha-botoes"><button class="botao botao-secundario" data-acao="foto">' + ic('pencil') + '<span>' + tx(p.foto ? 'Trocar a foto' : 'Escolher uma foto') + '</span></button>' +
        (p.foto ? '<button class="botao botao-terciario" data-acao="tirar-foto">' + ic('trash-2') + '<span>' + tx('Tirar a foto') + '</span></button>' : '') + '</div></div></section>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">' + tx('Telefone, e-mail e senha') + '</h2>' + W.aviso('clock', tx('Disponível quando as contas chegarem.'), tx('Hoje o seu perfil existe só neste aparelho, sem telefone, e-mail ou senha.'), 'aviso-breve') +
        '<a class="botao botao-terciario" href="#/criar-conta">' + ic('user-plus') + '<span>' + tx('Ver como será a conta') + '</span></a></section>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">' + tx('Proteção com 4 números') + '</h2><p class="texto2">' + tx('Uma trava simples para outras pessoas não abrirem o seu perfil neste aparelho. Não é a senha de uma conta online e não protege contra quem conhece bem o aparelho.') + '</p>' +
        (p.pin ? '<div class="linha-botoes"><button class="botao botao-secundario" data-acao="pin-criar">' + tx('Trocar os números') + '</button><button class="botao botao-terciario" data-acao="pin-tirar">' + tx('Tirar a proteção') + '</button></div>'
          : '<button class="botao botao-secundario" data-acao="pin-criar">' + ic('lock') + '<span>' + tx('Criar a proteção') + '</span></button>') + '</section></div>';
    } else if (sec === 'interesses') {
      t = tx('Meus interesses'); var esc2 = SV.usuario.interesses();
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1><p class="texto-grande">' + tx('Toque nos assuntos que você quer descobrir. Eles ajudam o {marca} a sugerir conteúdos.') + '</p>' +
        D.mundos().map(function (m) { return '<h2 class="t-secao">' + esc(m.nome) + '</h2><div class="chips chips-interesses">' + D.categorias(m.id).map(function (c) {
          return '<button class="chip" data-acao="interesse" data-valor="' + c.id + '" aria-pressed="' + (esc2.indexOf(c.id) >= 0) + '">' + esc(c.nome) + '</button>'; }).join('') + '</div>'; }).join('') + '</div>';
    } else if (sec === 'assinatura') {
      t = tx('Minha assinatura'); var atual = SV.planos.atual();
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1><p class="texto-grande">' + tx('Você está no plano') + ' <strong>' + esc(atual.nome) + '</strong>. ' + tx('Hoje todo o conteúdo disponível é gratuito e nenhuma cobrança existe.') + '</p><ul class="planos">' +
        SV.planos.lista().map(function (pl) {
          var preco = SV.planos.preco(pl, 'mensal');
          return '<li class="cartao plano' + (pl.id === atual.id ? ' plano-atual' : '') + '"><div class="plano-cab"><h2 class="t-cartao">' + esc(pl.nome) + '</h2>' + (pl.id === atual.id ? '<span class="selo selo-ok">' + ic('check', 16) + tx('Seu plano') + '</span>' : pl.ativo ? '' : W.seloPrep()) + '</div>' +
            (preco ? '<p class="plano-preco">' + preco + ' ' + tx('por mês') + '</p>' : '') + '<ul class="passos">' + pl.beneficios.map(function (b) { return '<li>' + esc(tx(b)) + '</li>'; }).join('') + '</ul></li>';
        }).join('') + '</ul><p class="nota">' + tx('Quando houver planos pagos, as condições e os preços serão mostrados com clareza antes de qualquer cobrança. Nenhum cartão é pedido hoje.') + '</p></div>';
    } else if (sec === 'indique') {
      t = tx('Indique e ganhe'); var cm = SV.indicacoes.comissao();
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1>' + W.aviso('clock', tx('Programa em preparação.'), tx('Ainda não existem links individuais, indicações registradas nem ganhos. Nada é pago hoje.'), 'aviso-breve') +
        '<h2 class="t-secao">' + tx('Como vai funcionar') + '</h2><ol class="passos"><li>' + tx('Você terá um link só seu.') + '</li><li>' + tx('Compartilha pelo WhatsApp ou pelas redes sociais.') + '</li>' +
        '<li>' + tx('Quando alguém assinar pelo seu link, você recebe uma parte do valor pago, enquanto a assinatura continuar.') + '</li><li>' + tx('Você acompanha as indicações e os pagamentos aqui.') + '</li></ol>' +
        '<h2 class="t-secao">' + tx('Regras') + '</h2><ul class="passos">' + SV.indicacoes.regras().map(function (r) { return '<li>' + esc(tx(r)) + '</li>'; }).join('') + '</ul>' +
        (cm.emEstudo ? '<p class="nota">' + tx('O percentual da comissão ainda está em estudo e será informado antes do início do programa.') + '</p>' : '') +
        '<h2 class="t-secao">' + tx('Já dá para fazer') + '</h2><p class="texto2">' + tx('Compartilhar o {marca} com quem você gosta, sem ganhos por enquanto.') + '</p>' +
        '<button class="botao botao-primario botao-cheio" data-acao="compartilhar-rota" data-rota="" data-titulo="' + esc(M.nomeExibicao) + '">' + ic('share-2') + '<span>' + tx('Compartilhar o {marca}') + '</span></button></div>';
    } else if (sec === 'acessibilidade' || sec === 'aparencia') {
      t = tx('Acessibilidade e aparência');
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1>' + blocoAparencia(s) +
        '<section class="cartao bloco-form"><h2 class="t-cartao">' + tx('Movimento') + '</h2><p class="texto2">' + tx('Se o seu celular estiver com “reduzir movimento” ligado, o {marca} desliga as animações.') + '</p></section></div>';
    } else if (sec === 'audio') {
      t = tx('Preferências de áudio');
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1><section class="cartao bloco-form"><fieldset><legend class="t-cartao">' + tx('Velocidade da fala') + '</legend>' +
        SOMA.player.VELOCIDADES.map(function (v) { return W.radio('velocidade', v, s.prefs.velocidade, String(v).replace('.', ',') + 'x' + (v === 1 ? ' (' + tx('normal') + ')' : '')); }).join('') + '</fieldset></section>' +
        '<section class="cartao bloco-form">' + W.interruptor('autoProxima', s.prefs.autoProxima, tx('Tocar a próxima automaticamente'), tx('Numa sequência, passa sozinho para o áudio seguinte.')) + '</section></div>';
    } else if (sec === 'idioma') {
      t = tx('Idioma');
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1><section class="cartao bloco-form"><fieldset><legend class="sr">' + t + '</legend>' + CFG.idiomas.map(function (i) {
        return W.radio('idioma', i.id, s.prefs.idioma, esc(i.nome), i.disponivel ? '' : ' <span class="selo selo-prep">' + tx('Em preparação') + '</span>', !i.disponivel); }).join('') +
        '</fieldset><p class="texto2">' + tx('Outros idiomas e vozes regionais chegam nas próximas etapas.') + '</p></section></div>';
    } else if (sec === 'jornadas') { return { redirecionar: '#/jornadas' };
    } else if (sec === 'favoritos') {
      t = tx('Favoritos'); var f = SV.favoritos.lista().map(D.exp).filter(Boolean);
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1>' + (f.length ? W.lista(f, { fila: 'favoritos' }) : W.vazio('heart', tx('Nenhum favorito ainda'), tx('Na página de uma experiência, toque em “Salvar nos favoritos”.'), '<a class="botao botao-secundario" href="#/explorar">' + tx('Explorar') + '</a>')) + '</div>';
    } else if (sec === 'continuar') {
      t = tx('Continuar ouvindo'); var c = SV.historico.emAndamento();
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1>' + (c.length ? '<ul class="lista">' + c.map(function (e) { return W.item(e, { rotulo: tx('Parou em') + ' ' + W.mmss(SV.historico.posicao(e.id)) }); }).join('') + '</ul>'
        : W.vazio('circle-play', tx('Nada pela metade'), tx('Quando você pausar um áudio antes do fim, ele aparece aqui.'))) + '</div>';
    } else if (sec === 'historico') {
      t = tx('Histórico'); var hi = SV.historico.lista();
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1>' + (hi.length ? '<ul class="lista">' + hi.map(function (x) { return W.item(D.exp(x.id), { rotulo: W.quando(x.quando) }); }).join('') + '</ul>' +
        '<button class="botao botao-terciario" data-acao="limpar-historico">' + ic('trash-2') + '<span>' + tx('Limpar o histórico') + '</span></button>' : W.vazio('history', tx('Histórico vazio'), tx('Os áudios que você ouvir aparecem aqui.'))) + '</div>';
    } else if (sec === 'listas') {
      t = tx('Minhas listas'); var ls = SV.listas.todas();
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1><p class="texto2">' + tx('Monte a sua sequência e ouça na ordem que quiser.') + '</p>' +
        (ls.length ? '<ul class="lista-jornadas">' + ls.map(function (l) { return '<li><a class="cartao jornada-cartao" href="#/lista/' + esc(l.id) + '">' + W.capaIcone('#3F7566', 'list', 'capa-mini') + '<span class="item-txt"><span class="item-tit">' + esc(l.nome) + '</span><span class="item-meta">' + l.itens.length + ' ' + tx(l.itens.length === 1 ? 'experiência' : 'experiências') + '</span></span>' + ic('chevron-right') + '</a></li>'; }).join('') + '</ul>' : '') +
        '<button class="botao botao-secundario botao-cheio" data-acao="nova-lista">' + ic('plus') + '<span>' + tx('Criar uma lista') + '</span></button></div>';
    } else if (sec === 'ajuda') {
      t = tx('Ajuda'); var wpp = SV.retrato() && CFG.whatsapp.numero;
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">' + tx('Como usar') + '</h2><ol class="passos"><li>' + tx('Na página inicial, toque no microfone e diga o que quer aprender. Ou toque em uma foto.') + '</li>' +
        '<li>' + tx('Toque em “Ouvir agora”. O áudio continua tocando enquanto você navega.') + '</li><li>' + tx('Para pausar, toque no botão redondo do tocador, embaixo da tela.') + '</li>' +
        '<li>' + tx('Em cada tela essencial, o botão “Ajuda” lê as instruções em voz alta.') + '</li></ol><p class="texto2">' + tx('Não ouça experiências de relaxamento dirigindo ou operando máquinas.') + '</p></section>' +
        '<section class="cartao bloco-form apoio"><h2 class="t-cartao">' + tx('Precisa de apoio?') + '</h2><p>' + tx('O {marca} é uma plataforma de conhecimento. Não faz diagnóstico nem substitui o cuidado de um profissional. Se você faz algum tratamento, continue normalmente.') + '</p>' +
        CFG.apoio.map(function (a) { return '<a class="botao botao-secundario botao-cheio" href="tel:' + a.telefone + '">' + ic('phone') + '<span>' + esc(a.nome) + ' · ' + esc(a.telefone) + ' — ' + esc(a.descricao) + '</span></a>'; }).join('') + '</section>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">' + tx('Instalar no celular') + '</h2><p class="texto2">' + tx('No Android (Chrome): menu ⋮ e “Instalar app” ou “Adicionar à tela inicial”. No iPhone (Safari): botão Compartilhar e “Adicionar à Tela de Início”.') + '</p>' +
        '<button class="botao botao-secundario" data-acao="instalar" hidden id="botao-instalar">' + ic('download') + '<span>' + tx('Instalar agora') + '</span></button></section>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">' + tx('Seu guia também no WhatsApp') + '</h2>' + (wpp ? '<a class="botao botao-secundario" href="https://wa.me/' + encodeURIComponent(CFG.whatsapp.numero) + '?text=' + encodeURIComponent(CFG.whatsapp.mensagemInicial) + '" target="_blank" rel="noopener noreferrer">' + tx('Acessar pelo WhatsApp') + '</a>'
          : '<p class="texto2">' + tx('Este canal ainda está em preparação.') + '</p>' + W.seloPrep()) + '</section>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">' + tx('Sobre') + '</h2><p class="texto2">' + esc(M.nomeExibicao) + ' · ' + tx('versão') + ' ' + esc(CFG.versao) + '. ' + esc(M.slogan) + '</p><p class="texto2"><a href="#/conheca">' + tx('Conheça a plataforma') + '</a> · <a href="CREDITOS.md" target="_blank" rel="noopener noreferrer">' + tx('Créditos e licenças') + '</a></p></section></div>';
    } else if (sec === 'privacidade') {
      t = tx('Privacidade e meus dados');
      h += '<div class="pagina"><h1 class="t-titulo">' + t + '</h1><section class="cartao bloco-form"><h2 class="t-cartao">' + tx('O que fica guardado') + '</h2><ul class="passos">' +
        '<li>' + tx('Nome, preferências, favoritos, histórico e progresso: só neste aparelho. Não há conta online.') + '</li><li>' + tx('Meu Manual: só na memória, a não ser que você escolha guardar neste aparelho.') + '</li>' +
        '<li>' + tx('A conversa com o guia não é guardada.') + '</li><li>' + tx('Contagens de uso, sem nome e sem o que você escreve, só neste aparelho.') + '</li>' +
        '<li>' + tx('Nada é enviado para servidores, e não há publicidade nem rastreamento.') + '</li></ul><p><a href="#/privacidade">' + tx('Ler a política de privacidade') + '</a></p>' +
        '<button class="botao botao-secundario botao-cheio" data-acao="exportar-dados">' + ic('download') + '<span>' + tx('Baixar uma cópia dos meus dados') + '</span></button></section>' +
        '<section class="cartao bloco-form"><h2 class="t-cartao">' + tx('Sair ou apagar') + '</h2><p class="texto2">' + tx('Sair fecha o {marca} neste aparelho e guarda o seu perfil para a próxima vez. Apagar remove o perfil e tudo o que ele guarda, sem volta.') + '</p>' +
        '<button class="botao botao-secundario botao-cheio" data-acao="sair">' + ic('log-out') + '<span>' + tx('Sair') + '</span></button>' +
        '<button class="botao botao-perigo botao-cheio" data-acao="limpar-dados">' + ic('trash-2') + '<span>' + tx('Apagar meu perfil deste aparelho') + '</span></button></section></div>';
    } else return SOMA.telas.naoEncontrado();
    return { html: h, aba: sec === 'favoritos' ? 'favoritos' : sec === 'historico' ? 'historico' : 'perfil', titulo: t };
  }
  function blocoAparencia(s) {
    return '<section class="cartao bloco-form"><fieldset><legend class="t-cartao">' + tx('Tamanho das letras') + '</legend>' + W.radio('fonte', 100, s.prefs.fonte, tx('Normal')) + W.radio('fonte', 115, s.prefs.fonte, '<span class="amostra-115">' + tx('Grande') + '</span>') +
      W.radio('fonte', 130, s.prefs.fonte, '<span class="amostra-130">' + tx('Extragrande') + '</span>') + W.radio('fonte', 150, s.prefs.fonte, '<span class="amostra-150">' + tx('Máximo') + '</span>') +
      '</fieldset><p class="texto2">' + tx('O {marca} também respeita o tamanho de letra e o zoom do seu celular.') + '</p></section>' +
      '<section class="cartao bloco-form"><fieldset><legend class="t-cartao">' + tx('Cores') + '</legend>' + W.radio('tema', 'escuro', s.prefs.tema, tx('Escuro')) + W.radio('tema', 'claro', s.prefs.tema, tx('Claro')) + W.radio('tema', 'sistema', s.prefs.tema, tx('Igual ao do celular')) + '</fieldset></section>' +
      '<section class="cartao bloco-form">' + W.interruptor('ajudaSonora', s.prefs.ajudaSonora, tx('Botão de ajuda falada'), tx('Mostra o botão “Ajuda”, que lê as instruções da tela em voz alta.')) + '</section>';
  }
  function listaUsuario(id) {
    var l = SV.listas.obter(id); if (!l) return SOMA.telas.naoEncontrado();
    var its = l.itens.map(D.exp).filter(Boolean);
    var h = W.barra() + '<div class="pagina"><h1 class="t-titulo">' + esc(l.nome) + '</h1><p class="meta">' + its.length + ' ' + tx(its.length === 1 ? 'experiência' : 'experiências') + '</p>' +
      (its.filter(function (e) { return e.disponivel; }).length ? '<button class="botao botao-primario botao-cheio" data-acao="tocar-lista" data-id="' + esc(id) + '">' + ic('play') + '<span>' + tx('Ouvir a lista em sequência') + '</span></button>' : '') +
      (its.length ? '<ul class="lista">' + its.map(function (e) { return W.item(e, { fila: 'lista:' + id }).replace('</li>', '<button class="botao-icone" data-acao="tirar-da-lista" data-lista="' + esc(id) + '" data-id="' + e.id + '" aria-label="' + esc(tx('Tirar da lista:') + ' ' + e.titulo) + '">' + ic('x') + '</button></li>'); }).join('') + '</ul>'
        : W.vazio('list-plus', tx('Lista vazia'), tx('Na página de uma experiência, toque em “Pôr numa lista”.'), '<a class="botao botao-secundario" href="#/explorar">' + tx('Explorar') + '</a>')) +
      '<div class="linha-botoes"><button class="botao botao-terciario" data-acao="renomear-lista" data-id="' + esc(id) + '">' + ic('pencil') + '<span>' + tx('Mudar o nome') + '</span></button>' +
      '<button class="botao botao-terciario" data-acao="apagar-lista" data-id="' + esc(id) + '">' + ic('trash-2') + '<span>' + tx('Apagar a lista') + '</span></button></div></div>';
    return { html: h, aba: 'perfil', titulo: l.nome };
  }
  SOMA.rotas.registrar({ perfil: perfil, lista: listaUsuario, espaco: function (p) { return { redirecionar: '#/perfil' + (p ? '/' + p : '') }; } });
  SOMA.ui.blocoAparencia = blocoAparencia;
})();
