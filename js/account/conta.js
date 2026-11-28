/* Account - identidade, sessão, preferências, autenticação (contrato), planos e permissões.

   HOJE: só existe o perfil de VISITANTE neste aparelho (primeiro nome, opcional). Entrar e Sair funcionam de verdade
   para esse perfil. Contas com telefone e senha NÃO existem: exigem um servidor seguro (CONFIG.autenticacao.servidor).
   O contrato abaixo descreve como serão; enquanto não houver servidor, todas as operações de conta respondem
   'indisponivel' e NADA é enviado nem guardado. Nunca guardar senha no aparelho. Ver docs/SECURITY.md. */
(function () {
  var SV = SOMA.servicos, E = SOMA.estado, CFG = SOMA.CONFIG, U = SOMA.util;
  var S = function () { return E.get(); };

  /* ---------------- telefone (formato internacional E.164) ---------------- */
  var telefone = {
    /* '(71) 99999-1234' -> '+5571999991234'. Sem código do país, usa o país padrão. Devolve null se não parece válido. */
    normalizar: function (bruto, pais) {
      var s = String(bruto || '').trim(), mais = s.charAt(0) === '+', d = s.replace(/\D/g, '');
      if (!d) return null;
      if (!mais && d.indexOf('00') === 0) { d = d.slice(2); mais = true; }
      if (!mais) { d = d.replace(/^0+/, ''); d = String(pais || CFG.autenticacao.paisPadrao || '55') + d; }
      if (d.length < 8 || d.length > 15) return null;
      if (d.indexOf('55') === 0 && !/^55[1-9]{2}9?\d{8}$/.test(d)) return null;   /* Brasil: DDD + 8 ou 9 dígitos */
      return '+' + d;
    },
    mascarar: function (e164) { var d = String(e164 || '').replace(/\D/g, ''); return d.length > 6 ? '+' + d.slice(0, 4) + ' •••• ' + d.slice(-2) : ''; }
  };

  /* ---------------- validação dos formulários de conta (só para orientar a pessoa) ---------------- */
  function validarCadastro(d) {
    var p = {};
    var nome = String(d.nome || '').trim();
    if (!nome) p.nome = 'Escreva o seu primeiro nome.';
    else if (nome.length > 24) p.nome = 'Use até 24 letras.';
    if (!telefone.normalizar(d.telefone, d.pais)) p.telefone = 'Confira o número, com o DDD. Exemplo: (71) 99999-1234.';
    if (!d.senha || String(d.senha).length < 8) p.senha = 'A senha precisa ter pelo menos 8 caracteres.';
    if (!d.aceite) p.aceite = 'Para criar a conta, é preciso aceitar os termos e a política de privacidade.';
    return p;
  }
  function validarEntrada(d) {
    var p = {};
    if (!telefone.normalizar(d.telefone, d.pais)) p.telefone = 'Confira o número, com o DDD.';
    if (!d.senha) p.senha = 'Escreva a sua senha.';
    return p;
  }

  /* ---------------- autenticação: contrato do serviço ----------------
     criarConta({ nome, telefone(E.164), senha, aceite: { termos, versao } }) -> { usuario, sessao }
     entrar({ telefone, senha }) -> { usuario, sessao }   recuperarSenha({ telefone }) -> { enviado }
     alterarTelefone, alterarSenha, adicionarEmail, sair, excluirConta.
     A sessão real será um token de validade curta guardado com segurança, nunca a senha.
     Sem servidor, tudo responde com o erro 'indisponivel'. */
  function indisponivel() { return Promise.reject(SV.erro('indisponivel')); }
  function chamar(rota, corpo) {
    var srv = CFG.autenticacao.servidor; if (!srv) return indisponivel();
    return SV.pedir(srv.replace(/\/$/, '') + rota, { corpo: corpo, tentativas: 0 });
  }
  var autenticacao = {
    contrato: 1,
    disponivel: function () { return !!CFG.autenticacao.servidor; },
    criarConta: function (d) { return chamar('/contas', { nome: d.nome, telefone: telefone.normalizar(d.telefone, d.pais), senha: d.senha, aceite: d.aceite }); },
    entrar: function (d) { return chamar('/sessoes', { telefone: telefone.normalizar(d.telefone, d.pais), senha: d.senha }); },
    recuperarSenha: function (d) { return chamar('/recuperacao', { telefone: telefone.normalizar(d.telefone, d.pais) }); },
    alterarTelefone: function () { return indisponivel(); }, alterarSenha: function () { return indisponivel(); },
    adicionarEmail: function () { return indisponivel(); }, excluirConta: function () { return indisponivel(); }
  };

  /* ---------------- perfil e sessão deste aparelho (funcionam hoje) ---------------- */
  var usuario = {
    contrato: 1, origem: 'aparelho',
    tipo: function () { return autenticacao.disponivel() && !S().perfil.visitante ? 'conta' : 'visitante'; },
    perfil: function () { return S().perfil; },
    temPerfil: function () { var p = S().perfil; return !!(p.boasVindas || p.nome); },
    sessaoAtiva: function () { return S().sessao.ativa === true; },
    /* Entrar com o perfil deste aparelho (visitante) */
    entrar: function () { var s = S(); s.sessao = { ativa: true, desde: Date.now() }; s.perfil.boasVindas = true; if (!s.perfil.criadoEm) s.perfil.criadoEm = Date.now(); E.gravarAgora(); },
    /* Sair: encerra a sessão; o perfil, as preferências e o progresso continuam guardados neste aparelho */
    sair: function () { var s = S(); s.sessao = { ativa: false, desde: null }; E.gravarAgora(); },
    definirNome: function (nome) { var p = S().perfil; p.nome = String(nome || '').trim().split(/\s+/)[0].slice(0, 24); E.gravar(); return p.nome; },
    definirVisitante: function (b) { S().perfil.visitante = !!b; E.gravar(); },
    concluirBoasVindas: function () { usuario.entrar(); },
    alternarObjetivo: function (k) { var o = S().perfil.objetivos, i = o.indexOf(k); if (i >= 0) o.splice(i, 1); else o.push(k); E.gravar(); return i < 0; },
    limparObjetivos: function () { S().perfil.objetivos = []; E.gravar(); },
    interesses: function () { return S().perfil.interesses.filter(function (c) { return !!SV.catalogo.categoria(c); }); },
    alternarInteresse: function (c) { if (!SV.catalogo.categoria(c)) return false; var l = S().perfil.interesses, i = l.indexOf(c); if (i >= 0) l.splice(i, 1); else l.push(c); E.gravar(); return i < 0; },
    definirFoto: function (dados) { S().perfil.foto = typeof dados === 'string' && dados.indexOf('data:image/') === 0 ? dados : ''; E.gravar(); },
    definirProtecao: function (resumo) { S().perfil.pin = resumo || ''; E.gravarAgora(); },
    protecao: function () { return S().perfil.pin || ''; },
    /* Cópia de tudo o que está guardado neste aparelho. Não inclui o resumo da proteção de 4 números. */
    exportar: function () {
      var c = JSON.parse(JSON.stringify(S())); delete c.perfil.pin;
      var r = { aplicativo: CFG.marca.nomeExibicao, versao: CFG.versao, esquema: c.esquema, exportadoEm: new Date().toISOString(),
        observacao: 'Estes são todos os dados que o aplicativo guarda sobre você. Eles ficam só neste aparelho.', dados: c };
      if (SV.manual) r.meuManual = SV.manual.exportarDados();
      return r;
    },
    apagarTudo: function () { E.limparTudo(); if (SV.manual) SV.manual.limparMemoria(); }
  };

  var preferencias = {
    contrato: 1,
    obter: function () { return S().prefs; },
    definir: function (k, v) {
      var p = S().prefs; if (!U.tem(p, k)) return;
      if (k === 'fonte' || k === 'velocidade') v = +v;
      else if (k === 'ajudaSonora' || k === 'autoProxima' || k === 'manualNoAparelho') v = v === true || v === 'true' || v === 'sim';
      else v = String(v);
      p[k] = v; E.gravar();
    }
  };

  /* ---------------- planos e permissões ----------------
     A interface usa 'pode' só para decidir o que mostrar. A autorização REAL do Premium será do servidor. */
  var planos = {
    contrato: 1,
    lista: function () { return CFG.planos.lista; },
    atual: function () { return CFG.planos.lista.filter(function (p) { return p.id === CFG.planos.atual; })[0]; },
    preco: function (plano, periodo) {
      if (!CFG.planos.exibirPrecos) return null;
      var p = plano.precos && plano.precos[CFG.moeda]; return p && p[periodo] != null ? SOMA.formatar.moeda(p[periodo], CFG.moeda) : null;
    },
    pode: function (recurso) {
      if (recurso && recurso.acesso && recurso.acesso !== 'gratuito' && CFG.acesso.premiumAtivo) return { permitido: false, motivo: 'plano' };
      return { permitido: true };
    }
  };

  SV.telefone = telefone;
  SV.conta = { validarCadastro: validarCadastro, validarEntrada: validarEntrada };
  SV.autenticacao = autenticacao;
  SV.usuario = usuario;
  SV.preferencias = preferencias;
  SV.planos = planos;
})();
