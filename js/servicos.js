/* SOMA - camada de serviços.
   As telas (js/telas.js, js/app.js), o player e o guia pedem dados SÓ por aqui. Hoje os serviços leem o
   catálogo local (dados/catalogo.js) e o armazenamento local (js/estado.js). No futuro, cada serviço pode
   passar a falar com uma API, sem mudar as telas. Contratos descritos em docs/ARCHITECTURE.md.

   Regra de leitura: SOMA.servicos.retrato() devolve os dados da pessoa para as telas LEREM.
   Regra de escrita: toda alteração passa por um método de serviço (nunca alterar o retrato direto). */
(function () {
  var CFG = SOMA.CONFIG, C = SOMA.CATALOGO, E = SOMA.estado;
  var S = function () { return E.get(); };
  var CONTRATO = 1;      /* versão dos contratos desta camada */

  /* =========================================================== eventos técnicos
     Só fatos técnicos (erro de código, falha de áudio, falha de rede). Nunca nome, texto digitado,
     conversa com o guia ou o que a pessoa ouviu. Ficam na memória e somem ao fechar o app.
     Um coletor externo só existe se CONFIG.monitoramento.endpoint for preenchido (hoje é null). */
  var eventos = [];
  function registrar(tipo, dados) {
    eventos.push({ tipo: tipo, quando: Date.now(), versao: CFG.versao, dados: dados || null });
    if (eventos.length > 50) eventos.shift();
  }
  window.addEventListener('error', function (ev) {
    registrar('erro-codigo', { mensagem: String(ev.message || '').slice(0, 160), arquivo: String(ev.filename || '').split('/').pop().split('?')[0], linha: ev.lineno || 0 });
  });
  window.addEventListener('unhandledrejection', function (ev) {
    registrar('erro-promessa', { mensagem: String((ev.reason && ev.reason.message) || ev.reason || '').slice(0, 160) });
  });

  /* =========================================================== pedidos de rede
     pedir(url, { metodo, corpo, tempoMs, tentativas }) -> Promise com o JSON da resposta.
     Limite de tempo, novas tentativas controladas (só para falha de rede, 429 e erros 5xx) e erros
     com 'tipo': 'sem-internet' | 'tempo' | 'servidor' | 'recusado' | 'resposta'. */
  function erro(tipo, extra) { var e = new Error(tipo); e.tipo = tipo; if (extra) e.status = extra; return e; }
  function pedir(url, o) {
    o = o || {};
    var metodo = o.metodo || (o.corpo ? 'POST' : 'GET'), max = o.tentativas != null ? o.tentativas : (metodo === 'GET' ? 2 : 0), n = 0;
    function uma() {
      if (navigator.onLine === false) return Promise.reject(erro('sem-internet'));
      var ctrl = window.AbortController ? new AbortController() : null, estourou = false;
      var relogio = setTimeout(function () { estourou = true; if (ctrl) ctrl.abort(); }, o.tempoMs || 12000);
      return fetch(url, { method: metodo, signal: ctrl ? ctrl.signal : undefined, credentials: 'omit',
        headers: o.corpo ? { 'Content-Type': 'application/json' } : undefined, body: o.corpo ? JSON.stringify(o.corpo) : undefined })
        .then(function (r) {
          clearTimeout(relogio);
          if (r.status === 429 || r.status >= 500) throw erro('servidor', r.status);
          if (!r.ok) throw erro('recusado', r.status);
          return r.json().catch(function () { throw erro('resposta'); });
        }, function () { clearTimeout(relogio); throw erro(estourou ? 'tempo' : 'sem-internet'); })
        .catch(function (e) {
          var repetir = (e.tipo === 'servidor' || e.tipo === 'tempo' || e.tipo === 'sem-internet') && n < max && navigator.onLine !== false;
          if (!repetir) { registrar('falha-rede', { tipo: e.tipo, status: e.status || 0 }); throw e; }
          n++;
          return new Promise(function (ok) { setTimeout(ok, 600 * Math.pow(2, n - 1)); }).then(uma);
        });
    }
    return uma();
  }

  /* =========================================================== catálogo */
  /* índices sem herança: um id como '__proto__' vindo de um endereço não encontra nada */
  var vazio = function () { return Object.create(null); };
  var porId = vazio(), jornadaPorId = vazio(), universoPorId = vazio(), necPorId = vazio(), areaPorId = vazio(), pilarPorId = vazio();
  var FORMATOS = C.formatos, CLASSIF = C.classificacoes;
  var ID_OK = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  (C.universos || []).forEach(function (u) { universoPorId[u.id] = u; });
  (C.necessidades || []).forEach(function (n) { necPorId[n.id] = n; });
  (C.areas || []).forEach(function (a) { areaPorId[a.id] = a; });
  (C.pilares || []).forEach(function (p) { pilarPorId[p.id] = p; });

  /* Preenche os campos opcionais com o padrão. Depois disto, toda experiência tem o mesmo formato. */
  function normalizar(e) {
    e.necessidades = e.necessidades || []; e.tags = e.tags || []; e.momentos = e.momentos || [];
    e.referencias = e.referencias || []; e.seguranca = e.seguranca || {}; e.versoes = e.versoes || [];
    e.ambientes = e.ambientes || []; if (e.duracao === undefined) e.duracao = null; if (!e.audio) e.audio = null;
    e.disponivel = !!e.disponivel && !!e.audio;
    var u = universoPorId[e.universo];
    e.areas = (e.areas && e.areas.length ? e.areas : (u && u.area ? [u.area] : [])).filter(function (a) { return !!areaPorId[a]; });
    e.pilar = pilarPorId[e.pilar] ? e.pilar : null;
    e.pilares = (e.pilares || []).filter(function (p) { return !!pilarPorId[p]; });
    e.idioma = e.idioma || C.idioma || CFG.idioma;
    e.autor = e.autor || null;
    e.direitos = e.direitos || e.creditos || null;
    e.versao = e.versao || 1;
    e.status = e.status || (e.disponivel ? 'publicado' : 'em-preparacao');
    e.acesso = e.acesso || 'gratuito';   /* com CONFIG.acesso.premiumAtivo = false, tudo é tratado como gratuito */
    return e;
  }
  /* Confere um conteúdo antes de aceitá-lo (usado na importação em lote). Devolve a lista de problemas. */
  function validar(e) {
    var p = [];
    if (!e || typeof e !== 'object') return ['não é um objeto'];
    if (!ID_OK.test(String(e.id || ''))) p.push('id ausente ou fora do padrão (letras minúsculas, números e hífens)');
    if (!e.titulo || typeof e.titulo !== 'string') p.push('título ausente');
    if (!e.descricao || typeof e.descricao !== 'string') p.push('descrição ausente');
    if (!universoPorId[e.universo]) p.push('universo desconhecido: ' + e.universo);
    if (!catalogo.formato(e.formato)) p.push('formato desconhecido: ' + e.formato);
    (e.necessidades || []).forEach(function (n) { if (!necPorId[n]) p.push('necessidade desconhecida: ' + n); });
    (e.areas || []).forEach(function (a) { if (!areaPorId[a]) p.push('área desconhecida: ' + a); });
    if (e.pilar && !pilarPorId[e.pilar]) p.push('pilar desconhecido: ' + e.pilar);
    if (e.classificacao && !catalogo.classificacao(e.classificacao)) p.push('classificação desconhecida: ' + e.classificacao);
    if (e.acesso && ['gratuito', 'premium'].indexOf(e.acesso) < 0) p.push('nível de acesso desconhecido: ' + e.acesso);
    if (e.disponivel) {
      if (!e.audio) p.push('marcado como disponível, mas sem áudio');
      if (!(e.duracao > 0)) p.push('marcado como disponível, mas sem duração');
      if (!e.creditos && !e.direitos) p.push('áudio sem registro de direitos de uso');
    }
    if (e.audio && !enderecoSeguro(typeof e.audio === 'string' ? e.audio : e.audio.url)) p.push('endereço de áudio não aceito');
    return p;
  }
  C.experiencias.forEach(function (e) { porId[normalizar(e).id] = e; });
  C.jornadas.forEach(function (j) { j.experiencias = j.experiencias || []; jornadaPorId[j.id] = j; });

  var semAcento = function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  var VAZIAS = ['de', 'da', 'do', 'das', 'dos', 'em', 'no', 'na', 'nos', 'nas', 'um', 'uma', 'uns', 'umas', 'os', 'as', 'para', 'pra', 'por', 'com', 'sem',
    'que', 'qual', 'quais', 'quero', 'queria', 'gostaria', 'eu', 'me', 'meu', 'minha', 'meus', 'minhas', 'mais', 'sobre', 'como', 'algo', 'alguma', 'algum',
    'ser', 'ter', 'estou', 'esta', 'isso', 'isto', 'muito', 'pouco', 'ouvir', 'ouvi', 'agora', 'hoje', 'voce', 'tem', 'quer', 'nao', 'sim', 'ao', 'aos', 'se', 'mim'];

  var catalogo = {
    contrato: CONTRATO, esquema: C.esquema || 1, origem: 'local',
    exp: function (id) { return porId[id] || null; },
    jornada: function (id) { return jornadaPorId[id] || null; },
    universo: function (id) { return universoPorId[id] || null; },
    necessidade: function (id) { return necPorId[id] || null; },
    area: function (id) { return areaPorId[id] || null; },
    pilar: function (id) { return pilarPorId[id] || null; },
    universos: function () { return C.universos; },
    necessidades: function () { return C.necessidades; },
    areas: function () { return C.areas || []; },
    pilares: function () { return C.pilares || []; },
    jornadas: function () { return C.jornadas; },
    destaques: function () { return C.destaques || []; },
    capasPadrao: function () { return C.capasPadrao || {}; },
    formato: function (id) { return Object.prototype.hasOwnProperty.call(FORMATOS, id) ? FORMATOS[id] : null; },
    classificacao: function (id) { return Object.prototype.hasOwnProperty.call(CLASSIF, id) ? CLASSIF[id] : ''; },
    todas: function () { return C.experiencias; },
    disponiveis: function () { return C.experiencias.filter(function (e) { return e.disponivel; }); },
    /* ordena: primeiro as disponíveis */
    ordenar: function (l) { return l.slice().sort(function (a, b) { return (b.disponivel ? 1 : 0) - (a.disponivel ? 1 : 0); }); },
    doUniverso: function (u) { return catalogo.ordenar(C.experiencias.filter(function (e) { return e.universo === u; })); },
    daNecessidade: function (n) { return catalogo.ordenar(C.experiencias.filter(function (e) { return e.necessidades.indexOf(n) >= 0; })); },
    daArea: function (a) { return catalogo.ordenar(C.experiencias.filter(function (e) { return e.areas.indexOf(a) >= 0; })); },
    doPilar: function (p) { return catalogo.ordenar(C.experiencias.filter(function (e) { return e.pilar === p || e.pilares.indexOf(p) >= 0; })); },
    jornadasDe: function (u) { return C.jornadas.filter(function (j) { return j.categoria === u; }); },
    corDe: function (e) { var u = universoPorId[e.universo]; return u ? u.cor : '#48796C'; },
    /* As opções da página inicial, já com a situação real de cada uma. */
    intencoes: function () {
      return (C.intencoes || []).map(function (i) {
        var n = necPorId[i.necessidade]; if (!n) return null;
        var l = catalogo.daNecessidade(n.id);
        return { id: i.id, frase: i.frase, necessidade: n, total: l.length, disponiveis: l.filter(function (e) { return e.disponivel; }).length };
      }).filter(Boolean);
    },
    /* Devolve um pedaço da lista (para catálogos grandes): { itens, total, temMais } */
    pagina: function (l, tamanho, quantas) {
      var fim = (tamanho || 12) * (quantas || 1);
      return { itens: l.slice(0, fim), total: l.length, temMais: l.length > fim };
    },
    normalizar: semAcento,
    /* busca por título, assunto, palavras-chave, objetivo, universo, área e formato */
    buscar: function (q) {
      var t = semAcento(q).trim(); if (!t) return [];
      var partes = t.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(function (p) { return p.length > 1 && VAZIAS.indexOf(p) < 0; });
      if (!partes.length) return [];
      var res = C.experiencias.map(function (e) {
        var u = universoPorId[e.universo] || {}, f = FORMATOS[e.formato] || {};
        var nec = e.necessidades.map(function (n) { return (necPorId[n] || {}).nome; }).join(' ');
        var ar = e.areas.map(function (a) { return (areaPorId[a] || {}).nome; }).join(' ');
        var campo = semAcento([e.titulo, e.descricao, e.objetivo, e.tags.join(' '), u.nome, f.nome, nec, ar].join(' '));
        var tit = semAcento(e.titulo), pts = 0;
        /* palavra inteira (ou o começo dela, para palavras com 5 letras ou mais): "sono" não acha "sonoro" */
        var tem = function (txt, p) { return txt.split(/[^a-z0-9]+/).some(function (w) { return w === p || w === p + 's' || (p.length >= 5 && w.indexOf(p) === 0); }); };
        partes.forEach(function (p) { if (tem(campo, p)) pts += 1; if (tem(tit, p)) pts += 2; });
        if (partes.length > 1 && campo.indexOf(t) >= 0) pts += 3;
        return { e: e, pts: pts + (e.disponivel ? 0.5 : 0) };
      }).filter(function (r) { return r.pts >= 1; });
      res.sort(function (a, b) { return b.pts - a.pts; });
      return res.map(function (r) { return r.e; });
    },
    validar: validar,
    /* Importação em lote: recebe uma lista de conteúdos no formato do catálogo e acrescenta os válidos.
       Vale só para a sessão aberta (não grava em lugar nenhum): serve para conferir um lote antes de
       colocá-lo em dados/catalogo.js e, no futuro, para receber o catálogo de uma API. */
    importar: function (lote) {
      var aceitos = [], recusados = [];
      (Array.isArray(lote) ? lote : []).forEach(function (bruto) {
        var p = validar(bruto);
        if (!p.length && porId[bruto.id]) p.push('já existe um conteúdo com este id');
        if (p.length) { recusados.push({ id: (bruto && bruto.id) || '(sem id)', problemas: p }); return; }
        var e = normalizar(JSON.parse(JSON.stringify(bruto)));
        C.experiencias.push(e); porId[e.id] = e; aceitos.push(e.id);
      });
      return { aceitos: aceitos, recusados: recusados };
    }
  };

  /* =========================================================== áudios
     Separa o conteúdo (catálogo) do arquivo de som. O campo 'audio' de uma experiência pode ser:
     - 'audio/arquivo.mp3'            caminho no próprio site (como hoje);
     - 'https://...'                  arquivo num serviço de armazenamento (CDN);
     - { url, tipo, qualidades, protegido }  ver docs/CONTENT-SCHEMA.md.
     Áudio 'protegido' pede um endereço temporário a um servidor (CONFIG.midia.assinatura).
     Esse servidor ainda não existe: enquanto for null, um áudio protegido não toca. */
  function enderecoSeguro(u) {
    if (typeof u !== 'string' || !u) return false;
    if (/^https:\/\//i.test(u)) return true;
    return !/^[a-z][a-z0-9+.-]*:/i.test(u) && u.indexOf('//') !== 0 && u.indexOf('..') < 0 && u.indexOf('\\') < 0;
  }
  function absoluto(u) { return /^https:\/\//i.test(u) ? u : ((CFG.midia && CFG.midia.base) || '') + u; }
  function economia() { var c = navigator.connection; return !!c && (c.saveData || /(^|-)2g$|3g/.test(c.effectiveType || '')); }
  function escolherQualidade(a) {
    var q = (a.qualidades || []).filter(function (x) { return x && enderecoSeguro(x.url); });
    if (!q.length) return a.url;
    q.sort(function (x, y) { return (x.kbps || 0) - (y.kbps || 0); });
    return (economia() ? q[0] : q[q.length - 1]).url;
  }
  var audios = {
    contrato: CONTRATO,
    /* Endereço fixo, quando existe (áudio não protegido). Usado para baixar e para tocar. */
    endereco: function (e) {
      var a = e && e.audio; if (!a) return null;
      if (typeof a === 'string') return enderecoSeguro(a) ? absoluto(a) : null;
      if (a.protegido) return null;
      var u = escolherQualidade(a); return enderecoSeguro(u) ? absoluto(u) : null;
    },
    /* Promise com { url }. Para áudio protegido, pede um endereço temporário ao servidor. */
    resolver: function (e) {
      var a = e && e.audio;
      if (!a) return Promise.reject(erro('sem-audio'));
      var fixo = audios.endereco(e);
      if (fixo) return Promise.resolve({ url: fixo });
      if (typeof a === 'object' && a.protegido) {
        var srv = CFG.midia && CFG.midia.assinatura;
        if (!srv) return Promise.reject(erro('indisponivel'));
        return pedir(srv + (srv.indexOf('?') < 0 ? '?' : '&') + 'id=' + encodeURIComponent(e.id), { tentativas: 1 }).then(function (r) {
          if (!r || !/^https:\/\//i.test(r.url || '')) throw erro('resposta');
          return { url: r.url, expira: r.expira || null };
        });
      }
      return Promise.reject(erro('indisponivel'));
    },
    /* Só dá para guardar no aparelho áudios do próprio site (os de outro endereço dependem de autorização do servidor). */
    baixavel: function (e) { var u = audios.endereco(e); return !!u && !/^https:\/\//i.test(u) && 'caches' in window; },
    registrarFalha: function (e, motivo) { registrar('falha-audio', { id: e && e.id, motivo: motivo }); }
  };

  /* =========================================================== pessoa (hoje: só neste aparelho) */
  function listaPor(id) { return S().listas.filter(function (x) { return x.id === id; })[0] || null; }
  function novoId() { return 'l' + Date.now().toString(36) + Math.floor(Math.random() * 1000); }

  var usuario = {
    contrato: CONTRATO, origem: 'local',
    perfil: function () { return S().perfil; },
    definirNome: function (nome) { var p = S().perfil; p.nome = String(nome || '').trim().split(/\s+/)[0].slice(0, 24); E.gravar(); return p.nome; },
    definirVisitante: function (b) { S().perfil.visitante = !!b; E.gravar(); },
    concluirBoasVindas: function () { S().perfil.boasVindas = true; E.gravarAgora(); },
    alternarObjetivo: function (k) { var o = S().perfil.objetivos, i = o.indexOf(k); if (i >= 0) o.splice(i, 1); else o.push(k); E.gravar(); return i < 0; },
    limparObjetivos: function () { S().perfil.objetivos = []; E.gravar(); },
    definirFoto: function (dados) { S().perfil.foto = typeof dados === 'string' && dados.indexOf('data:image/') === 0 ? dados : ''; E.gravar(); },
    definirProtecao: function (resumo) { S().perfil.pin = resumo || ''; E.gravarAgora(); },
    protecao: function () { return S().perfil.pin || ''; },
    /* Cópia dos dados guardados neste aparelho, para a pessoa ver ou levar. Não inclui a proteção de 4 números. */
    exportar: function () {
      var c = JSON.parse(JSON.stringify(S())); delete c.perfil.pin;
      return { aplicativo: CFG.marca.nomeExibicao, versao: CFG.versao, esquema: c.esquema, exportadoEm: new Date().toISOString(),
        observacao: 'Estes são todos os dados que o SOMA guarda sobre você. Eles ficam só neste aparelho.', dados: c };
    },
    apagarTudo: function () { E.limparTudo(); }
  };

  var preferencias = {
    contrato: CONTRATO,
    obter: function () { return S().prefs; },
    definir: function (k, v) { var p = S().prefs; if (!(k in p)) return; p[k] = k === 'fonte' ? +v : String(v); E.gravar(); }
  };

  var favoritos = {
    contrato: CONTRATO,
    lista: function () { return S().favoritos; },
    tem: function (id) { return S().favoritos.indexOf(id) >= 0; },
    alternar: function (id) { var f = S().favoritos, i = f.indexOf(id); if (i >= 0) f.splice(i, 1); else f.unshift(id); E.gravar(); return i < 0; }
  };

  var jornadas = {
    contrato: CONTRATO,
    iniciar: function (jid) {
      var s = S(); if (!s.jornadas[jid]) s.jornadas[jid] = { iniciada: Date.now(), concluidas: [], concluida: null };
      s.ultimaJornada = jid; E.gravar(); return s.jornadas[jid];
    },
    progresso: function (jid) { var j = S().jornadas; return Object.prototype.hasOwnProperty.call(j, jid) ? j[jid] : null; },
    /* resumo pronto para a tela: { p, total, feitas, proxima, pct } */
    resumo: function (j) {
      var p = jornadas.progresso(j.id), total = j.experiencias.length || j.planejadas || 0, feitas = p ? p.concluidas.length : 0;
      var proxima = j.experiencias.filter(function (id) { return !p || p.concluidas.indexOf(id) < 0; })[0] || j.experiencias[0];
      return { p: p, total: total, feitas: feitas, proxima: proxima, pct: total ? Math.round(feitas / total * 100) : 0 };
    },
    contemExperiencia: function (id) { return Object.keys(S().jornadas).some(function (j) { var jj = jornadaPorId[j]; return jj && jj.experiencias.indexOf(id) >= 0; }); }
  };

  var historico = {
    contrato: CONTRATO,
    registrarInicio: function (id) {
      var s = S(); s.historico = [{ id: id, quando: Date.now() }].concat(s.historico.filter(function (h) { return h.id !== id; })).slice(0, 60);
      s.ultima = id; E.gravar();
    },
    limpar: function () { S().historico = []; E.gravar(); },
    posicao: function (id) { var p = S().posicoes; return Object.prototype.hasOwnProperty.call(p, id) ? +p[id] || 0 : 0; },
    guardarPosicao: function (id, seg, dur) {
      if (!id) return; var s = S();
      if (seg < 10 || (dur && seg > dur * 0.95)) delete s.posicoes[id]; else s.posicoes[id] = Math.floor(seg);
      E.gravar();
    },
    somarEscuta: function (seg) { S().estatisticas.segundos += seg; E.gravar(); },
    /* Conclusão: chamada pelo player quando a pessoa ouviu de fato 90% da faixa,
       ou quando ela marca a etapa como concluída na jornada. */
    concluir: function (id) {
      var s = S(); s.concluidas[id] = Date.now(); delete s.posicoes[id];
      Object.keys(s.jornadas).forEach(function (jid) {
        var j = jornadaPorId[jid], p = s.jornadas[jid];
        if (!j || !p || j.experiencias.indexOf(id) < 0) return;
        if (p.concluidas.indexOf(id) < 0) p.concluidas.push(id);
        if (!p.concluida && j.experiencias.every(function (x) { return p.concluidas.indexOf(x) >= 0; })) p.concluida = Date.now();
      });
      E.gravar();
    },
    concluida: function (id) { return !!S().concluidas[id]; }
  };

  var listas = {
    contrato: CONTRATO,
    todas: function () { return S().listas; },
    obter: listaPor,
    criar: function (nome, item) { var l = { id: novoId(), nome: String(nome).slice(0, 40), itens: item ? [item] : [] }; S().listas.push(l); E.gravar(); return l; },
    renomear: function (id, nome) { var l = listaPor(id); if (l) { l.nome = String(nome).slice(0, 40); E.gravar(); } },
    apagar: function (id) { var s = S(); s.listas = s.listas.filter(function (x) { return x.id !== id; }); E.gravar(); },
    /* põe ou tira; devolve true se passou a estar na lista */
    alternarItem: function (id, item) { var l = listaPor(id); if (!l) return false; var i = l.itens.indexOf(item); if (i >= 0) l.itens.splice(i, 1); else l.itens.push(item); E.gravar(); return i < 0; },
    tirarItem: function (id, item) { var l = listaPor(id); if (l) { l.itens = l.itens.filter(function (x) { return x !== item; }); E.gravar(); } }
  };

  var misturas = {
    contrato: CONTRATO,
    todas: function () { return S().misturas; },
    guardar: function (nome, sons) { S().misturas.push({ nome: String(nome).slice(0, 40), sons: sons }); E.gravar(); },
    apagar: function (i) { S().misturas.splice(i, 1); E.gravar(); }
  };

  /* =========================================================== recomendações
     Regras simples de demonstração, todas neste ponto único. A personalização de verdade
     (Inteligência SOMA) entra aqui no futuro, vinda do servidor, sem mudar as telas. */
  var ORDEM_MOMENTO = {
    manha: ['floresta-ao-amanhecer', 'preludio-em-do-maior', 'soltar-os-ombros', 'cachoeira', 'tambor-do-coracao', 'oceano-ao-entardecer', 'chuva-serena', 'ceu-estrelado'],
    dia: ['soltar-os-ombros', 'preludio-em-do-maior', 'tambor-do-coracao', 'cachoeira', 'oceano-ao-entardecer', 'floresta-ao-amanhecer', 'chuva-serena', 'ceu-estrelado'],
    noite: ['oceano-ao-entardecer', 'chuva-serena', 'ceu-estrelado', 'tambor-do-coracao', 'soltar-os-ombros', 'preludio-em-do-maior', 'cachoeira', 'floresta-ao-amanhecer']
  };
  var DURACOES_MOMENTO = [5, 15, 30, 60];
  var recomendacoes = {
    contrato: CONTRATO, origem: 'regras-locais',
    /* parte do dia: 'manha' | 'dia' | 'noite' (o parâmetro ?hora= serve para testes) */
    parteDoDia: function () {
      var q = new URLSearchParams(location.search).get('hora'), h = q !== null && q !== '' && isFinite(+q) ? +q : new Date().getHours();
      return h >= 5 && h < 12 ? 'manha' : h >= 12 && h < 18 ? 'dia' : 'noite';
    },
    experienciaDeHoje: function (parte) {
      var cands = catalogo.disponiveis().filter(function (e) { return e.momentos.indexOf(parte) >= 0; });
      if (!cands.length) cands = catalogo.disponiveis();
      if (!cands.length) return null;
      var diaDoAno = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5);
      return cands[diaDoAno % cands.length];
    },
    descanso: function (hoje) { var e = porId[hoje && hoje.id === 'ceu-estrelado' ? 'chuva-serena' : 'ceu-estrelado']; return e && e.disponivel ? e : null; },
    primeira: function () {
      var o = S().perfil.objetivos, tem = function (k) { return o.indexOf(k) >= 0; }, id;
      if (tem('dormir')) id = 'chuva-serena';
      else if (tem('equilibrio') || tem('mente') || !o.length) id = CFG.demonstracao;
      else if (tem('aprender')) id = 'preludio-em-do-maior';
      else id = 'floresta-ao-amanhecer';
      var e = porId[id]; return e && e.disponivel ? e : catalogo.disponiveis()[0] || null;
    },
    jornadaSugerida: function () { var u = S().ultimaJornada; return (u && jornadaPorId[u]) || jornadaPorId['primeiros-passos'] || C.jornadas[0] || null; },
    jornadaEmAndamento: function () { var u = S().ultimaJornada; return (u && jornadaPorId[u]) || null; },
    /* Sequência só com áudios reais; só é "suficiente" se preencher o tempo pedido sem repetir. */
    montarMomento: function (min, parte) {
      var alvo = min * 60, itens = [], total = 0;
      var ordem = (ORDEM_MOMENTO[parte] || ORDEM_MOMENTO.dia).slice();
      catalogo.disponiveis().forEach(function (e) { if (ordem.indexOf(e.id) < 0) ordem.push(e.id); });
      ordem.forEach(function (id) {
        var e = porId[id]; if (!e || !e.disponivel || !e.duracao || total >= alvo * 0.9) return;
        itens.push(e); total += e.duracao;
      });
      return { itens: itens, total: total, suficiente: total >= alvo * 0.9 };
    },
    duracoesMomento: function (parte) {
      var ok = DURACOES_MOMENTO.filter(function (m) { return recomendacoes.montarMomento(m, parte).suficiente; });
      return { disponiveis: ok, futuras: DURACOES_MOMENTO.filter(function (m) { return ok.indexOf(m) < 0; }) };
    }
  };

  SOMA.servicos = {
    contrato: CONTRATO,
    retrato: S,
    pedir: pedir,
    catalogo: catalogo, audios: audios, usuario: usuario, preferencias: preferencias, favoritos: favoritos,
    historico: historico, jornadas: jornadas, listas: listas, misturas: misturas, recomendacoes: recomendacoes,
    eventos: { registrar: registrar, recentes: function () { return eventos.slice(); } }
  };
  SOMA.dados = catalogo;   /* nome antigo, mantido para compatibilidade */
})();
