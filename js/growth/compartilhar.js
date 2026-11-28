/* Growth - links compartilháveis, origem da visita (campanha ou indicação) e programa de indicações.

   Links: endereço público + rota (#/categoria/<id>, #/experiencia/<id>, #/jornada/<id>, #/mundo/<id>).
   Quem recebe o link abre a página direto, sem instalar e sem cadastro.
   Campanhas: ?utm_source=&utm_medium=&utm_campaign= e indicações ?ref=<código>, antes do '#'.
   A origem da PRIMEIRA visita fica guardada neste aparelho (sem dados pessoais) e o endereço é limpo em seguida.
   Registros do Meu Manual nunca são compartilhados automaticamente. */
(function () {
  var SV = SOMA.servicos, CFG = SOMA.CONFIG, E = SOMA.estado, OK = /^[A-Za-z0-9_-]{1,40}$/;

  function link(rota, campanha) {
    var base = CFG.marca.enderecoPublico, q = [];
    if (campanha) Object.keys(campanha).forEach(function (k) { if (OK.test(String(campanha[k] || ''))) q.push(k + '=' + encodeURIComponent(campanha[k])); });
    return base + (q.length ? '?' + q.join('&') : '') + (rota ? '#/' + rota.replace(/^#?\/?/, '') : '');
  }
  function textoWhatsApp(texto, url) { return 'https://wa.me/?text=' + encodeURIComponent(texto + '\n' + url); }

  /* guarda a origem da primeira visita e limpa os parâmetros do endereço */
  function capturarOrigem() {
    var p = new URLSearchParams(location.search), achou = false, o = { quando: Date.now() };
    [['ref', 'ref'], ['utm_source', 'fonte'], ['utm_medium', 'meio'], ['utm_campaign', 'campanha']].forEach(function (x) {
      var v = p.get(x[0]); if (v != null) { achou = true; if (OK.test(v)) o[x[1]] = v; p.delete(x[0]); }
    });
    if (!achou) return null;
    var s = E.get(); if (!s.origem) { s.origem = o; E.gravar(); }
    try { var resto = p.toString(); history.replaceState(null, '', location.pathname + (resto ? '?' + resto : '') + location.hash); } catch (e) {}
    return o;
  }

  SV.compartilhar = {
    contrato: 1,
    link: link,
    whatsapp: textoWhatsApp,
    nativo: function () { return typeof navigator.share === 'function'; },
    /* -> Promise<'compartilhado'|'cancelado'|'sem-suporte'> */
    abrir: function (dados) {
      if (typeof navigator.share !== 'function') return Promise.resolve('sem-suporte');
      return navigator.share(dados).then(function () { return 'compartilhado'; }, function () { return 'cancelado'; });
    },
    capturarOrigem: capturarOrigem,
    origem: function () { return E.get().origem; }
  };

  /* ---------------- indicações (inativo) ----------------
     Contrato futuro (tudo no servidor, com auditoria): meuCodigo, minhasIndicacoes, conversoes, comissoes, pagamentos.
     Atribuição: código da indicação (?ref=) guardado na primeira visita -> vinculado à assinatura na conversão.
     Comissão: percentual configurável (CONFIG.indicacoes), só sobre valores efetivamente recebidos; estorno e cancelamento
     desfazem; sem pagamento por recrutamento; participação gratuita; prevenção de fraude (autoindicação, contas repetidas). */
  function indisponivel() { return Promise.reject(SV.erro('indisponivel')); }
  SV.indicacoes = {
    contrato: 1,
    ativo: function () { return !!CFG.indicacoes.ativo && SV.autenticacao.disponivel(); },
    regras: function () { return CFG.indicacoes.regras.slice(); },
    comissao: function () { return { percentual: CFG.indicacoes.comissaoPercentual, emEstudo: !!CFG.indicacoes.comissaoEmEstudo, recorrente: !!CFG.indicacoes.recorrente }; },
    meuCodigo: function () { return null; },          /* exige conta: o código é criado no servidor */
    meuLink: function () { return null; },
    minhasIndicacoes: indisponivel, comissoes: indisponivel, pagamentos: indisponivel
  };
})();
