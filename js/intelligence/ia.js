/* Intelligence - adaptador para inteligência artificial, independente de fornecedor.

   O app NUNCA fala direto com um fornecedor de IA e NUNCA guarda chaves. Ele fala com um servidor próprio
   (CONFIG.ia.endpoint), que escolhe o provedor, aplica limites e custos, consulta a base de conhecimento curada
   e devolve uma resposta no formato do app. Hoje nenhum servidor existe: CONFIG.ia.ativo = false.

   Contrato (versão 1):
     pedido  POST { agente: 'guia', mensagem, historico: [{ de, texto }] (até 10), idioma, versaoApp }
     resposta { mensagens: [{ texto, cards: [ids do catálogo], links: [{ rotulo, href }] }], opcoes: [textos], ir? }
   A resposta é sempre conferida aqui: conteúdos que não existem e links para fora do app são descartados.
   Agentes previstos (só no servidor): guia, pesquisador, curador, metodologia, roteirista, produtor sonoro,
   revisor, recomendador, analista de dados, atendimento, marketing. */
(function () {
  var SV = SOMA.servicos, CFG = SOMA.CONFIG, D = SV.catalogo;
  function conferir(r) {
    if (!r || !Array.isArray(r.mensagens)) throw SV.erro('resposta');
    r.mensagens = r.mensagens.slice(0, 6).map(function (m) {
      m = m || {};
      return { texto: typeof m.texto === 'string' ? m.texto.slice(0, 1200) : '',
        cards: (Array.isArray(m.cards) ? m.cards : []).filter(function (id) { return !!D.exp(id); }).slice(0, 4),
        links: (Array.isArray(m.links) ? m.links : []).filter(function (l) { return l && typeof l.rotulo === 'string' && /^(#\/[a-z0-9\/-]*|tel:1[0-9]{2})$/.test(l.href || ''); }).slice(0, 3) };
    });
    r.opcoes = (Array.isArray(r.opcoes) ? r.opcoes : []).filter(function (o) { return typeof o === 'string'; }).slice(0, 6);
    if (r.ir && !/^#\/[a-z0-9\/-]*$/.test(r.ir)) delete r.ir;
    return r;
  }
  SV.ia = {
    contrato: 1,
    disponivel: function () { return !!(CFG.ia.ativo && CFG.ia.endpoint) || (CFG.guia.modo === 'api' && !!CFG.guia.endpoint); },
    conferir: conferir,
    perguntar: function (agente, mensagem, historico, sinal) {
      var url = CFG.ia.endpoint || CFG.guia.endpoint;
      if (!url) return Promise.reject(SV.erro('indisponivel'));
      return SV.pedir(url, { corpo: { agente: agente, mensagem: mensagem, historico: (historico || []).slice(-10), idioma: SOMA.idiomaAtual, versaoApp: CFG.versao },
        tempoMs: CFG.guia.tempoLimiteMs || 15000, tentativas: 0, sinal: sinal }).then(conferir);
    }
  };
})();
