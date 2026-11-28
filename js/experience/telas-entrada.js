/* Experience - porta de entrada: boas-vindas, conheça a plataforma, começar como visitante, entrar, criar conta, privacidade.
   Contas com telefone e senha ainda NÃO existem (sem servidor): os formulários orientam a pessoa, nada é enviado nem guardado. */
(function () {
  var SV = SOMA.servicos, D = SV.catalogo, W = SOMA.ui.util, M = SOMA.MARCA, CFG = SOMA.CONFIG;
  var esc = W.esc, ic = W.ic, tx = W.tx;

  function imagemEntrada() {
    var im = D.imagem('boas-vindas');
    if (!im) return W.foto(null, { icone: 'headphones', cor: '#1D343D', cls: 'bv-foto' });
    return '<img class="bv-foto" src="' + esc(im.arquivo) + '"' + (im.leve ? ' srcset="' + esc(im.leve) + ' 720w, ' + esc(im.arquivo) + ' ' + im.largura + 'w" sizes="(min-width: 900px) 50vw, 100vw"' : '') +
      ' alt="' + esc(im.alt) + '" width="' + im.largura + '" height="' + im.altura + '" fetchpriority="high" decoding="async">';
  }
  function topoEntrada() {
    return '<header class="entrada-topo">' + W.logo() + '<div class="entrada-util">' + W.botaoAjuda('boas-vindas') +
      '<button class="botao-ajuda" data-acao="aparencia">' + ic('accessibility', 22) + '<span>' + tx('Letras e cores') + '</span></button></div>' +
      '<a class="botao botao-secundario botao-entrar" href="#/entrar">' + ic('log-in', 22) + '<span>' + tx('Entrar') + '</span></a></header>';
  }
  function informacoes() {
    return '<details class="detalhe bv-info"><summary>' + ic('shield-check') + '<span>' + tx('Privacidade, condições e informações importantes') + '</span>' + ic('chevron-down', 20) + '</summary><div>' +
      '<p><strong>' + tx('Privacidade.') + '</strong> ' + tx('Nesta fase não existe conta online: o seu nome, as suas preferências e o seu progresso ficam só neste aparelho. Não pedimos documento, endereço ou cartão.') + '</p>' +
      '<p><strong>' + tx('Condições.') + '</strong> ' + tx('O acesso Livre é gratuito. Nenhuma cobrança existe hoje. Se um dia houver um plano pago, ele será apresentado com clareza antes de qualquer cobrança.') + '</p>' +
      '<p><strong>' + tx('Importante.') + '</strong> ' + tx('O {marca} é uma plataforma de conhecimento. Não faz diagnóstico e não substitui o cuidado de um profissional. Em sofrimento intenso, ligue 188 (CVV); em emergência, 192 (SAMU).') + '</p>' +
      '<p><a href="#/privacidade">' + tx('Ler a política de privacidade') + '</a></p></div></details>';
  }

  /* ===================================================== BOAS-VINDAS */
  function boasVindas() {
    var demo = D.paginaInicial();
    var h = '<div class="entrada">' + topoEntrada() +
      '<section class="entrada-hero" aria-labelledby="bv-headline"><div class="entrada-imagem">' + imagemEntrada() + '</div>' +
      '<div class="entrada-texto"><h1 class="entrada-headline" id="bv-headline"><span>' + tx('Descubra como você funciona.') + '</span> <span>' + tx('Descubra como o mundo funciona.') + '</span> <span class="headline-destaque">' + tx('Basta ouvir.') + '</span></h1>' +
      '<p class="entrada-sub">' + tx('Um universo de conhecimento ao seu alcance.') + '</p>' +
      '<a class="botao botao-primario botao-conversao" href="#/comecar" data-acao="cta">' + ic('play') + '<span>' + tx('Experimente grátis') + '</span></a>' +
      '<div class="entrada-botoes"><a class="botao botao-secundario" href="#/conheca">' + ic('compass') + '<span>' + tx('Conheça a plataforma') + '</span></a>' +
      '<a class="botao botao-terciario" href="#/entrar">' + ic('log-in') + '<span>' + tx('Entrar') + '</span></a></div>' +
      '<p class="entrada-gratis">' + ic('check', 18) + tx('Sem cartão. Sem cadastro obrigatório.') + '</p></div></section>' +
      '<div class="entrada-corpo">' +
      '<section class="entrada-secao" aria-labelledby="bv-demo"><h2 class="entrada-h2" id="bv-demo">' + tx('Experimente antes de criar conta') + '</h2>' +
      '<p class="texto2">' + tx('Os primeiros conteúdos estão em produção. Toque em um assunto para conhecer a página dele.') + '</p>' +
      '<ul class="grade-assuntos grade-demo">' + demo.map(function (a) {
        return W.cartaoAssunto({ href: a.href, nome: a.nome, imagem: a.imagem, cor: a.cor, icone: a.icone, selo: '<span class="selo selo-prep">' + ic('clock', 16) + tx('Em breve') + '</span>' });
      }).join('') + '</ul></section>' +
      '<section class="entrada-secao" aria-labelledby="bv-como"><h2 class="entrada-h2" id="bv-como">' + esc(M.slogan) + '</h2><ol class="como">' +
        [['eye', tx('Veja a foto e reconheça o assunto')], ['headphones', tx('Escute, no seu ritmo')], ['lightbulb', tx('Aprenda como as coisas funcionam')], ['sprout', tx('Leve o que aprendeu para a vida')]]
          .map(function (x) { return '<li><span class="como-ic">' + ic(x[0], 28) + '</span><span>' + x[1] + '</span></li>'; }).join('') + '</ol></section>' +
      '<section class="entrada-secao entrada-final"><h2 class="entrada-h2">' + tx('Nunca é tarde para aprender.') + '</h2>' +
        '<p class="texto-grande">' + tx('Não importa sua idade ou até onde você estudou. O conhecimento também é para você.') + '</p>' +
        '<a class="botao botao-primario botao-conversao" href="#/comecar" data-acao="cta">' + tx('Começar gratuitamente') + '</a></section>' +
      informacoes() + '</div></div>';
    SV.metricas.registrar('visita_entrada');
    return { html: h, aba: null, titulo: tx('Boas-vindas'), semNav: true };
  }

  /* ===================================================== CONHEÇA A PLATAFORMA */
  function conheca() {
    var h = W.barra('boas-vindas') + '<div class="pagina pagina-conheca"><h1 class="t-titulo">' + tx('Conheça o {marca}') + '</h1>' +
      '<p class="texto-grande">' + tx('Uma plataforma de conhecimento e desenvolvimento humano pela imagem e pelo som. Você reconhece o assunto pela foto, aperta um botão e escuta.') + '</p>' +
      '<h2 class="t-secao">' + tx('Dois universos de conhecimento') + '</h2><ul class="grade-mundos">' + D.mundos().map(function (m) {
        return W.cartaoAssunto({ href: '#/mundo/' + m.id, nome: m.nome, sub: esc(m.pergunta), imagem: m.imagem, cor: m.cor, icone: m.icone }, { grande: true });
      }).join('') + '</ul>' +
      '<h2 class="t-secao">' + tx('O que você encontra') + '</h2><ul class="recursos">' +
        [['mic', tx('Toque e fale'), tx('Peça um assunto com a sua voz, ou digite.')], ['radio', tx('Minha rádio'), tx('Escolha quanto tempo você tem e escute uma sequência.')],
         ['message-circle-heart', tx('Meu guia'), tx('Um guia para encontrar o que você procura.')], ['notebook-pen', tx('Meu Manual'), tx('Anote o que você descobre sobre você mesmo. Só você vê.')],
         ['route', tx('Jornadas'), tx('Sequências de vários dias, no seu ritmo.')], ['accessibility', tx('Feito para todos'), tx('Letras grandes, botões grandes e ajuda falada.')]]
          .map(function (r) { return '<li><span class="ben-ic">' + ic(r[0], 26) + '</span><span><b>' + r[1] + '</b><br><span class="texto2">' + r[2] + '</span></span></li>'; }).join('') + '</ul>' +
      '<h2 class="t-secao">' + tx('O caminho que seguimos com você') + '</h2><ol class="pilares">' + D.pilares().map(function (p) {
        return '<li class="pilar"><span class="pilar-ic">' + ic(p.icone, 28) + '</span><span class="item-txt"><span class="item-tit">' + esc(p.nome) + '</span><span class="pilar-exp">' + esc(p.explicacao) + '</span></span></li>';
      }).join('') + '</ol>' +
      '<h2 class="t-secao">' + tx('Planos') + '</h2><p class="texto2">' + tx('Hoje todo o conteúdo disponível é gratuito, no plano Livre. Os planos pagos estão em preparação e nenhuma cobrança existe.') + '</p>' +
      '<div class="pilha-botoes"><a class="botao botao-primario botao-conversao" href="#/comecar" data-acao="cta">' + tx('Experimente grátis') + '</a></div></div>';
    return { html: h, aba: null, titulo: tx('Conheça a plataforma'), semNav: !SV.usuario.sessaoAtiva() };
  }

  /* ===================================================== COMEÇAR (perfil de visitante) */
  function comecar() {
    var p = SV.usuario.perfil();
    var h = '<div class="boas-vindas bv-passo">' + W.barra() + '<h1 class="t-titulo">' + tx('Como você gostaria de ser chamado?') + '</h1>' +
      '<p class="texto-grande">' + tx('Só o primeiro nome, se quiser. Ele serve para o {marca} falar com você.') + '</p>' +
      '<form data-form="comecar" action="#" novalidate><label for="campo-nome-bv" class="rotulo">' + tx('Primeiro nome') + ' <span class="opcional">(' + tx('opcional') + ')</span></label>' +
      '<input id="campo-nome-bv" data-foco class="campo-grande" type="text" maxlength="24" autocomplete="given-name" value="' + esc(p.nome) + '" placeholder="' + tx('Seu nome ou apelido') + '">' +
      '<p class="erro" id="erro-nome" role="alert"></p><button class="botao botao-primario botao-conversao" type="submit">' + tx('Começar') + '</button></form>' +
      '<button class="botao botao-terciario botao-cheio" data-acao="comecar-sem-nome">' + tx('Prefiro não dizer') + '</button>' +
      '<p class="nota">' + ic('lock', 18) + ' ' + tx('Fica guardado só neste aparelho. Não é uma conta online e não pedimos telefone, documento ou senha para começar.') + '</p>' +
      '<p class="nota"><a href="#/entrar">' + tx('Já usei o {marca} neste aparelho') + '</a></p></div>';
    return { html: h, aba: null, titulo: tx('Começar'), semNav: true };
  }

  /* ===================================================== ENTRAR */
  function aviso() {
    return W.aviso('clock', tx('Contas com telefone e senha estão em preparação.'), tx('Por enquanto, o {marca} funciona com um perfil guardado neste aparelho. O que você digitar aqui não é enviado nem guardado.'), 'aviso-breve');
  }
  function campoTelefone(id) {
    return '<label class="rotulo" for="' + id + '">' + tx('Telefone com DDD') + '</label><div class="telefone"><label class="sr" for="' + id + '-pais">' + tx('Código do país') + '</label>' +
      '<select id="' + id + '-pais" class="campo-grande campo-pais" autocomplete="off">' + [['55', 'Brasil +55'], ['351', 'Portugal +351'], ['244', 'Angola +244'], ['258', 'Moçambique +258'], ['1', 'EUA e Canadá +1'], ['34', 'Espanha +34']]
        .map(function (x) { return '<option value="' + x[0] + '">' + x[1] + '</option>'; }).join('') + '</select>' +
      '<input id="' + id + '" class="campo-grande" type="tel" inputmode="tel" autocomplete="off" maxlength="20" placeholder="(71) 99999-1234"></div><p class="erro" id="' + id + '-erro" role="alert"></p>';
  }
  function campoSenha(id, rotulo) {
    return '<label class="rotulo" for="' + id + '">' + rotulo + '</label><div class="senha"><input id="' + id + '" class="campo-grande" type="password" autocomplete="off" maxlength="72">' +
      '<button type="button" class="botao-icone botao-borda" data-acao="mostrar-senha" data-alvo="' + id + '" aria-pressed="false" aria-label="' + tx('Mostrar a senha') + '">' + ic('eye') + '</button></div><p class="erro" id="' + id + '-erro" role="alert"></p>';
  }
  function entrar() {
    var p = SV.usuario.perfil(), tem = SV.usuario.temPerfil();
    var h = '<div class="boas-vindas bv-passo">' + W.barra('entrar') + '<h1 class="t-titulo">' + tx('Entrar') + '</h1>';
    if (tem) h += '<section class="cartao continuar-perfil">' + W.avatar('avatar-g') + '<div><p class="texto2">' + tx('Perfil guardado neste aparelho') + '</p><p class="t-cartao">' + esc(p.nome || tx('Visitante')) + '</p></div>' +
      '<button class="botao botao-primario botao-conversao" data-acao="entrar-perfil" data-foco>' + ic('log-in') + '<span>' + (p.nome ? tx('Continuar como {nome}', { nome: esc(p.nome) }) : tx('Continuar')) + '</span></button></section>';
    else h += '<section class="cartao continuar-perfil"><p class="texto-grande">' + tx('Ainda não há um perfil neste aparelho.') + '</p><a class="botao botao-primario botao-conversao" href="#/comecar" data-foco>' + tx('Experimente grátis') + '</a></section>';
    h += '<h2 class="t-secao">' + tx('Entrar com telefone e senha') + '</h2>' + aviso() +
      '<form data-form="login" action="#" novalidate class="form-conta">' + campoTelefone('login-tel') + campoSenha('login-senha', tx('Senha')) +
      '<p class="erro" id="login-geral" role="alert"></p><button class="botao botao-secundario botao-cheio" type="submit">' + tx('Entrar') + '</button></form>' +
      '<div class="linha-botoes"><button class="botao botao-terciario" data-acao="esqueci-senha">' + tx('Esqueci minha senha') + '</button><a class="botao botao-terciario" href="#/criar-conta">' + ic('user-plus') + '<span>' + tx('Criar conta') + '</span></a></div></div>';
    return { html: h, aba: null, titulo: tx('Entrar'), semNav: true };
  }
  function criarConta() {
    var h = '<div class="boas-vindas bv-passo">' + W.barra() + '<h1 class="t-titulo">' + tx('Criar conta') + '</h1>' + aviso() +
      '<p class="texto2">' + tx('Pedimos só o necessário: primeiro nome, telefone e uma senha. Nada de documento, endereço ou cartão.') + '</p>' +
      '<form data-form="cadastro" action="#" novalidate class="form-conta"><label class="rotulo" for="cad-nome">' + tx('Primeiro nome') + '</label><input id="cad-nome" class="campo-grande" type="text" maxlength="24" autocomplete="off"><p class="erro" id="cad-nome-erro" role="alert"></p>' +
      campoTelefone('cad-tel') + campoSenha('cad-senha', tx('Crie uma senha (pelo menos 8 caracteres)')) +
      '<label class="opcao opcao-aceite"><input type="checkbox" id="cad-aceite"><span>' + tx('Li e aceito os termos de uso e a') + ' <a href="#/privacidade">' + tx('política de privacidade') + '</a>.</span></label><p class="erro" id="cad-aceite-erro" role="alert"></p>' +
      '<p class="erro" id="cad-geral" role="alert"></p><button class="botao botao-secundario botao-cheio" type="submit">' + tx('Criar conta') + '</button></form>' +
      '<a class="botao botao-primario botao-cheio" href="#/comecar">' + tx('Continuar como visitante') + '</a></div>';
    return { html: h, aba: null, titulo: tx('Criar conta'), semNav: true };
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

  SOMA.rotas.registrar({ 'boas-vindas': boasVindas, conheca: conheca, comecar: comecar, entrar: entrar, 'criar-conta': criarConta, privacidade: privacidade });

  /* ---------------- ações ---------------- */
  function irParaInicio() { SOMA.app.entrarNoApp(); }
  SOMA.acoes.registrar({
    cta: function () { SV.metricas.registrar('experimentar_gratis'); },
    'comecar-sem-nome': function () { SV.usuario.definirVisitante(true); SV.metricas.registrar('perfil_criado', { tipo: 'sem-nome' }); irParaInicio(); },
    'entrar-perfil': function () { irParaInicio(); },
    'mostrar-senha': function (d, b) {
      var c = document.getElementById(d.alvo); if (!c) return;
      var mostrar = c.type === 'password'; c.type = mostrar ? 'text' : 'password';
      b.setAttribute('aria-pressed', mostrar); b.setAttribute('aria-label', tx(mostrar ? 'Ocultar a senha' : 'Mostrar a senha')); b.innerHTML = ic(mostrar ? 'eye-off' : 'eye');
    },
    'esqueci-senha': function () {
      SOMA.app.folha(tx('Esqueci minha senha'), '<p class="texto-grande">' + tx('As contas com telefone e senha ainda não existem, então ainda não há senha para recuperar.') + '</p>' +
        '<p class="texto2">' + tx('Quando existirem, você vai receber um código no seu telefone para criar uma senha nova.') + '</p>');
    }
  });
  function erros(prefixo, problemas, campos) {
    var primeiro = null;
    campos.forEach(function (c) { var el = document.getElementById(prefixo + '-' + c[0] + '-erro'); if (el) el.textContent = problemas[c[1]] || ''; if (problemas[c[1]] && !primeiro) primeiro = document.getElementById(prefixo + '-' + c[0]); });
    if (primeiro) primeiro.focus();
    return !!primeiro;
  }
  function limparSenha(id) { var s = document.getElementById(id); if (s) s.value = ''; }
  SOMA.formularios.registrar({
    comecar: function (f) {
      var v = f.querySelector('input').value.trim();
      SV.usuario.definirNome(v); SV.usuario.definirVisitante(true); SV.metricas.registrar('perfil_criado', { tipo: v ? 'com-nome' : 'sem-nome' }); irParaInicio();
    },
    login: function () {
      var d = { telefone: document.getElementById('login-tel').value, pais: document.getElementById('login-tel-pais').value, senha: document.getElementById('login-senha').value };
      if (erros('login', SV.conta.validarEntrada(d), [['tel', 'telefone'], ['senha', 'senha']])) return;
      SV.metricas.registrar('tentativa_login');
      SV.autenticacao.entrar(d).then(function () {}, function (e) {
        limparSenha('login-senha');
        document.getElementById('login-geral').textContent = e && e.tipo === 'indisponivel' ? tx('O acesso com telefone e senha ainda não está disponível. Nada foi enviado nem guardado.') : tx('Não foi possível entrar agora. Tente de novo.');
      });
    },
    cadastro: function () {
      var d = { nome: document.getElementById('cad-nome').value, telefone: document.getElementById('cad-tel').value, pais: document.getElementById('cad-tel-pais').value,
        senha: document.getElementById('cad-senha').value, aceite: document.getElementById('cad-aceite').checked };
      if (erros('cad', SV.conta.validarCadastro(d), [['nome', 'nome'], ['tel', 'telefone'], ['senha', 'senha'], ['aceite', 'aceite']])) return;
      SV.metricas.registrar('tentativa_conta');
      SV.autenticacao.criarConta(d).then(function () {}, function (e) {
        limparSenha('cad-senha');
        document.getElementById('cad-geral').textContent = e && e.tipo === 'indisponivel' ? tx('Ainda não é possível criar contas. Seus dados não foram enviados nem guardados. Você pode usar o {marca} como visitante.') : tx('Não foi possível criar a conta agora. Tente de novo.');
      });
    }
  });
})();
