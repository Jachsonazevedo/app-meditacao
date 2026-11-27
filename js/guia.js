/* SOMA - Meu guia (DEMONSTRAÇÃO).
   Nesta versão o guia funciona no próprio aparelho, com palavras-chave e o catálogo real.
   Não é uma inteligência artificial e nunca recomenda um conteúdo que não esteja no catálogo.
   Para ligar um agente de IA no futuro: CONFIG.guia.modo = 'api' e CONFIG.guia.endpoint = URL do seu servidor.
   O servidor recebe { mensagem, historico } e devolve { mensagens: [{ texto, cards, links }], opcoes } (ver README.md).
   A conversa fica só na memória: não é guardada no aparelho. */
(function () {
  var CAT = SOMA.servicos.catalogo;
  var N = function (s) { return CAT.normalizar(s); };
  function palavras(t) { return t.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean); }
  /* uma chave de uma palavra casa com o começo de uma palavra do texto; chave com espaço casa com a frase */
  function casa(t, ps, chave) {
    if (chave.indexOf(' ') >= 0) return t.indexOf(chave) >= 0;
    for (var i = 0; i < ps.length; i++) if (ps[i].indexOf(chave) === 0) return true;
    return false;
  }
  function pontos(t, ps, chaves) { var n = 0; chaves.forEach(function (c) { if (casa(t, ps, c)) n++; }); return n; }

  var CRISE = ['suicid', 'me matar', 'tirar minha vida', 'tirar a minha vida', 'nao quero mais viver', 'nao quero viver', 'quero morrer',
    'vontade de morrer', 'me machucar', 'acabar com tudo', 'me cortar', 'sem vontade de viver', 'melhor sem mim'];

  var INTENCOES = [
    { id: 'emocoes', chaves: ['triste', 'tristeza', 'sozinh', 'solidao', 'saudade', 'luto', 'raiva', 'chatead', 'magoa', 'rancor', 'chorar', 'choro', 'desanim', 'abatid'],
      pergunta: 'Obrigado por contar. Você prefere um som para acolher este momento ou algo para soltar a tensão do corpo?',
      opcoes: [{ rotulo: 'Acolher o momento', chaves: ['acolher', 'som', 'calma', 'momento'], recomendar: ['chuva-serena', 'ceu-estrelado'] },
               { rotulo: 'Soltar a tensão do corpo', chaves: ['soltar', 'tensao', 'corpo'], recomendar: ['soltar-os-ombros', 'tambor-do-coracao'] }],
      dica: 'Se esse peso estiver grande demais, conversar com alguém ajuda. O CVV atende pelo 188, de graça, 24 horas.' },
    { id: 'preocupacao', chaves: ['preocup', 'ansios', 'ansiedade', 'nervos', 'aflit', 'estress', 'tenso', 'tensa', 'tensao', 'agitad', 'acelerad', 'angusti', 'medo', 'inquiet'],
      pergunta: 'Entendo. Você prefere algo para acalmar o corpo agora ou um som tranquilo para deixar de fundo?',
      opcoes: [{ rotulo: 'Acalmar o corpo agora', chaves: ['corpo', 'agora', 'acalmar', 'respirar'], recomendar: ['soltar-os-ombros', 'tambor-do-coracao'], respirar: true },
               { rotulo: 'Um som de fundo', chaves: ['fundo', 'som', 'natureza', 'ambiente'], recomendar: ['chuva-serena', 'oceano-ao-entardecer', 'cachoeira'] }] },
    { id: 'sono', chaves: ['dormir', 'sono', 'insonia', 'deitar', 'descansar', 'cansad', 'adormecer'],
      pergunta: 'Para descansar, você prefere sons da natureza ou uma música bem suave?',
      opcoes: [{ rotulo: 'Sons da natureza', chaves: ['natureza', 'chuva', 'mar', 'agua', 'oceano'], recomendar: ['chuva-serena', 'oceano-ao-entardecer'] },
               { rotulo: 'Música suave', chaves: ['musica', 'suave', 'piano', 'acorde'], recomendar: ['ceu-estrelado', 'preludio-em-do-maior'] }],
      dica: 'No player, use o temporizador para o som parar sozinho.' },
    { id: 'dinheiro', chaves: ['dinheiro', 'prosper', 'financ', 'riqueza', 'abundan', 'divida', 'orcamento', 'economizar', 'gastos', 'salario'],
      pergunta: 'Você gostaria de entender melhor suas crenças sobre dinheiro ou aprender estratégias práticas de organização financeira?',
      opcoes: [{ rotulo: 'Minhas crenças sobre dinheiro', chaves: ['crenc', 'relacao', 'sentimento', 'entender'], universo: 'prosperidade', preparar: ['minha-relacao-com-dinheiro'] },
               { rotulo: 'Organização financeira', chaves: ['organiz', 'pratic', 'estrateg', 'orcamento', 'planilha'], universo: 'prosperidade', preparar: ['organizar-o-dinheiro-do-mes'] }],
      dica: 'O SOMA oferece conhecimento geral sobre dinheiro. Não faz recomendação financeira individual.' },
    { id: 'mente', chaves: ['minha mente', 'mente', 'pensamento', 'habito', 'cerebro', 'autoconhecimento', 'me conhecer', 'conhecer melhor'],
      pergunta: 'Você quer entender como a mente funciona ou prefere um momento de silêncio para observar seus pensamentos?',
      opcoes: [{ rotulo: 'Entender a mente', chaves: ['entender', 'funciona', 'aprender'], universo: 'mente', preparar: ['como-a-mente-forma-habitos'] },
               { rotulo: 'Um momento de silêncio', chaves: ['silencio', 'observar', 'calma', 'momento'], recomendar: ['preludio-em-do-maior', 'tambor-do-coracao'] }] },
    { id: 'confianca', chaves: ['confian', 'coragem', 'autoestima', 'seguranc', 'insegur', 'acreditar em mim'],
      pergunta: 'Vamos por partes. Você quer começar acalmando o corpo ou prefere algo para começar o dia com disposição?',
      opcoes: [{ rotulo: 'Acalmar o corpo', chaves: ['acalmar', 'corpo', 'calma'], recomendar: ['tambor-do-coracao', 'soltar-os-ombros'] },
               { rotulo: 'Começar o dia', chaves: ['dia', 'disposic', 'manha', 'comecar', 'energia'], recomendar: ['floresta-ao-amanhecer', 'preludio-em-do-maior'] }] },
    { id: 'aprender', chaves: ['aprender', 'conhecer', 'saber', 'curios', 'historia', 'ciencia', 'filosof', 'universo', 'planeta', 'estrela', 'geografia', 'astronom', 'pensador', 'novo', 'nova'],
      pergunta: 'Que bom! Qual assunto chama mais a sua atenção?',
      opcoes: [{ rotulo: 'Filosofia', chaves: ['filosof', 'pensador'], universo: 'pensadores' },
               { rotulo: 'História', chaves: ['historia', 'passado'], universo: 'nossa-historia' },
               { rotulo: 'Ciência e universo', chaves: ['ciencia', 'universo', 'estrela', 'planeta', 'astronom', 'espaco'], universo: 'universo' },
               { rotulo: 'A mente', chaves: ['mente', 'cerebro'], universo: 'mente' }] },
    { id: 'despertar', chaves: ['manha', 'acordar', 'despertar', 'energia', 'disposic', 'animo', 'inspir', 'motiva'],
      pergunta: 'Para começar bem, você prefere sons da natureza ou uma música serena?',
      opcoes: [{ rotulo: 'Sons da natureza', chaves: ['natureza', 'passaro', 'floresta'], recomendar: ['floresta-ao-amanhecer'] },
               { rotulo: 'Música serena', chaves: ['musica', 'serena', 'piano'], recomendar: ['preludio-em-do-maior'] }] }
  ];

  var SUGESTOES = ['Estou preocupado', 'Quero aprender algo novo', 'Quero ter mais confiança', 'Quero melhorar meu sono', 'Quero conhecer minha mente', 'Quero trabalhar minha prosperidade'];
  var SAUDACAO = ['oi', 'ola', 'bom', 'boa', 'dia', 'tarde', 'noite', 'tudo', 'bem', 'e', 'ai', 'opa', 'eae', 'hey'];
  var ctx = { pendente: null, tentativas: 0, historico: [] };

  function disponiveis(ids) { return (ids || []).filter(function (id) { var e = CAT.exp(id); return e && e.disponivel && e.audio; }); }

  function resultado(intencao, op) {
    ctx.pendente = null; ctx.tentativas = 0;
    var msgs = [];
    if (op.recomendar) {
      var ids = disponiveis(op.recomendar);
      msgs.push({ texto: ids.length > 1 ? 'Estas são boas opções para agora. Comece pela primeira:' : 'Esta é uma boa opção para agora:', cards: ids.slice(0, 2) });
      if (op.respirar) msgs.push({ texto: 'Se quiser, também há uma respiração guiada, bem suave.', links: [{ rotulo: 'Abrir a respiração guiada', href: '#/respirar' }] });
    } else if (op.universo) {
      var u = CAT.universo(op.universo), reais = CAT.doUniverso(op.universo).filter(function (e) { return e.disponivel; });
      if (reais.length) msgs.push({ texto: 'No universo “' + u.nome + '” você já pode ouvir:', cards: reais.slice(0, 2).map(function (e) { return e.id; }) });
      else msgs.push({ texto: 'Os conteúdos de “' + u.nome + '” ainda estão em preparação. Não quero indicar algo que ainda não existe. Veja o que está planejado:' });
      var prep = (op.preparar || CAT.doUniverso(op.universo).filter(function (e) { return !e.disponivel; }).map(function (e) { return e.id; })).slice(0, 2);
      if (prep.length) msgs.push({ cards: prep });
      msgs.push({ links: [{ rotulo: 'Abrir o universo ' + u.nome, href: '#/universo/' + u.id }] });
    }
    if (intencao.dica) msgs.push({ texto: intencao.dica });
    return { mensagens: msgs, opcoes: ['Quero outra sugestão', 'Ver tudo no Explorar'] };
  }

  function perguntar(intencao) {
    ctx.pendente = intencao; ctx.tentativas = 0;
    return { mensagens: [{ texto: intencao.pergunta }], opcoes: intencao.opcoes.map(function (o) { return o.rotulo; }) };
  }

  function regras(texto) {
    var t = N(texto).trim(), ps = palavras(t);
    if (!t) return { mensagens: [{ texto: 'Pode escrever do seu jeito. Por exemplo: “quero dormir melhor”.' }], opcoes: SUGESTOES };

    if (CRISE.some(function (c) { return t.indexOf(c) >= 0; })) {
      ctx.pendente = null;
      return { crise: true, mensagens: [{ texto: 'Sinto muito que você esteja passando por isso. Você não precisa enfrentar isso sozinho. Ligue agora para o CVV, no 188: é gratuito e atende 24 horas. Se houver risco imediato, ligue 192 (SAMU) ou procure o pronto-socorro mais próximo.',
        links: [{ rotulo: 'Ligar para o CVV (188)', href: 'tel:188' }, { rotulo: 'Ligar para o SAMU (192)', href: 'tel:192' }] }], opcoes: [] };
    }
    if (t === 'ver tudo no explorar') { ctx.pendente = null; return { ir: '#/explorar', mensagens: [{ texto: 'Abrindo o Explorar.' }], opcoes: [] }; }
    if (t === 'quero outra sugestao') { ctx.pendente = null; return { mensagens: [{ texto: 'Claro. Sobre o que você gostaria de ouvir agora?' }], opcoes: SUGESTOES }; }

    /* responde à pergunta que o guia acabou de fazer */
    if (ctx.pendente) {
      var int = ctx.pendente, escolha = null;
      int.opcoes.forEach(function (o) { if (!escolha && (N(o.rotulo) === t || pontos(t, ps, o.chaves) > 0)) escolha = o; });
      if (escolha) return resultado(int, escolha);
    }
    if (ps.every(function (p) { return SAUDACAO.indexOf(p) >= 0; })) {
      return { mensagens: [{ texto: 'Olá! Que bom ter você aqui. O que você gostaria de desenvolver hoje?' }], opcoes: SUGESTOES };
    }
    if (ps.some(function (p) { return p.indexOf('obrigad') === 0 || p === 'valeu'; })) {
      ctx.pendente = null;
      return { mensagens: [{ texto: 'Por nada! Estarei aqui quando quiser. Boa escuta.' }], opcoes: [] };
    }
    /* nova intenção */
    var melhor = null, mp = 0;
    INTENCOES.forEach(function (i) { var p = pontos(t, ps, i.chaves); if (p > mp) { mp = p; melhor = i; } });
    if (melhor) return perguntar(melhor);

    /* busca direta no catálogo */
    var achados = CAT.buscar(texto).filter(function (e) { return e.disponivel; }).slice(0, 2);
    if (achados.length) { ctx.pendente = null; return { mensagens: [{ texto: 'Encontrei isto no catálogo:', cards: achados.map(function (e) { return e.id; }) }], opcoes: ['Quero outra sugestão'] }; }

    if (ctx.pendente && ++ctx.tentativas < 2) {
      return { mensagens: [{ texto: 'Não entendi bem. Pode escolher uma destas opções?' }], opcoes: ctx.pendente.opcoes.map(function (o) { return o.rotulo; }) };
    }
    ctx.pendente = null;
    return { mensagens: [{ texto: 'Desculpe, ainda não sei responder a isso. Posso ajudar com uma destas opções:' }], opcoes: SUGESTOES };
  }

  /* resposta de um servidor futuro: só aceita ids que existem no catálogo */
  function validar(r) {
    if (!r || !Array.isArray(r.mensagens)) throw new Error('resposta inválida');
    r.mensagens = r.mensagens.slice(0, 6).map(function (m) {
      m = m || {};
      return { texto: typeof m.texto === 'string' ? m.texto.slice(0, 1200) : '',
        cards: (Array.isArray(m.cards) ? m.cards : []).filter(function (id) { return !!CAT.exp(id); }).slice(0, 4),
        /* só aceita atalhos para dentro do app ou telefone de apoio: nunca um endereço vindo de fora */
        links: (Array.isArray(m.links) ? m.links : []).filter(function (l) { return l && typeof l.rotulo === 'string' && /^(#\/[a-z0-9\/-]*|tel:1[0-9]{2})$/.test(l.href || ''); }).slice(0, 3) };
    });
    r.opcoes = (Array.isArray(r.opcoes) ? r.opcoes : []).filter(function (o) { return typeof o === 'string'; }).slice(0, 6);
    if (r.ir && !/^#\/[a-z0-9\/-]*$/.test(r.ir)) delete r.ir;
    return r;
  }

  SOMA.guia = {
    SUGESTOES: SUGESTOES,
    demonstracao: function () { return SOMA.CONFIG.guia.modo !== 'api' || !SOMA.CONFIG.guia.endpoint; },
    reiniciar: function () { ctx = { pendente: null, tentativas: 0, historico: [] }; },
    responder: function (texto) {
      ctx.historico.push({ de: 'pessoa', texto: texto });
      var cfg = SOMA.CONFIG.guia;
      if (cfg.modo === 'api' && cfg.endpoint && navigator.onLine) {
        return SOMA.servicos.pedir(cfg.endpoint, { corpo: { mensagem: texto, historico: ctx.historico.slice(-10) }, tempoMs: cfg.tempoLimiteMs || 12000, tentativas: 0 })
          .then(validar).catch(function () { return regras(texto); });
      }
      return Promise.resolve(regras(texto));
    }
  };
})();
