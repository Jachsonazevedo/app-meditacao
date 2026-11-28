/* Knowledge - serviço do catálogo e da base de conhecimento.
   Lê dados/catalogo.js e dados/imagens.js, confere e completa cada item. No futuro a origem passa a ser uma API,
   com o mesmo contrato. */
(function () {
  var C = SOMA.CATALOGO, U = SOMA.util, CFG = SOMA.CONFIG;
  var vazio = function () { return Object.create(null); };   /* índices sem herança: '__proto__' vindo de um endereço não encontra nada */
  var porId = vazio(), jornadaPorId = vazio(), catPorId = vazio(), mundoPorId = vazio(), necPorId = vazio(), pilarPorId = vazio(), manualPorId = vazio();
  var FORMATOS = C.formatos || {}, CLASSIF = C.classificacoes || {}, ESTADOS = C.estadosEditoriais || [];
  var ID_OK = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  (C.mundos || []).forEach(function (m) { mundoPorId[m.id] = m; });
  (C.categorias || []).forEach(function (c) { catPorId[c.id] = c; });
  (C.necessidades || []).forEach(function (n) { necPorId[n.id] = n; });
  (C.pilares || []).forEach(function (p) { pilarPorId[p.id] = p; });
  (C.manual || []).forEach(function (m) { manualPorId[m.id] = m; });
  var aliasUniverso = (C.aliases && C.aliases.universo) || {}, aliasArea = (C.aliases && C.aliases.area) || {};

  function enderecoSeguro(u) {
    if (typeof u !== 'string' || !u) return false;
    if (/^https:\/\//i.test(u)) return true;
    return !/^[a-z][a-z0-9+.-]*:/i.test(u) && u.indexOf('//') !== 0 && u.indexOf('..') < 0 && u.indexOf('\\') < 0;
  }

  /* Completa os campos opcionais. Depois disto, toda experiência tem o mesmo formato. */
  function normalizar(e) {
    if (!e.categoria && e.universo) e.categoria = aliasUniverso[e.universo] || e.universo;   /* formato antigo (até 2.3) */
    e.categorias = (e.categorias || []).filter(function (c) { return !!catPorId[c] && c !== e.categoria; });
    e.necessidades = e.necessidades || []; e.tags = e.tags || []; e.momentos = e.momentos || [];
    e.referencias = e.referencias || []; e.seguranca = e.seguranca || {}; e.versoes = e.versoes || []; e.ambientes = e.ambientes || [];
    e.conceitos = e.conceitos || []; e.principios = e.principios || []; e.relacionados = e.relacionados || [];
    if (e.duracao === undefined) e.duracao = null; if (!e.audio) e.audio = null;
    e.disponivel = !!e.disponivel && !!e.audio;
    e.pilar = pilarPorId[e.pilar] ? e.pilar : null;
    e.pilares = (e.pilares || []).filter(function (p) { return !!pilarPorId[p]; });
    e.idioma = e.idioma || C.idioma || CFG.idioma;
    e.autor = e.autor || null; e.narrador = e.narrador || null; e.transcricao = e.transcricao || null;
    e.direitos = e.direitos || e.creditos || null;
    e.versao = e.versao || 1;
    e.estado = ESTADOS.indexOf(e.estado) >= 0 ? e.estado : (e.disponivel ? 'publicado' : 'em-producao');
    e.status = e.disponivel ? 'publicado' : 'em-preparacao';           /* nome antigo, mantido */
    e.acesso = e.acesso || 'gratuito';
    e.nivel = e.nivel || 1;
    e.objetivoEducacional = e.objetivoEducacional || null; e.reflexao = e.reflexao || null; e.aplicacaoPratica = e.aplicacaoPratica || null;
    e.criadoEm = e.criadoEm || null; e.revisadoEm = e.revisadoEm || null;
    return e;
  }
  /* Confere um conteúdo (usado na importação em lote). Devolve a lista de problemas. */
  function validar(e) {
    var p = [];
    if (!e || typeof e !== 'object') return ['não é um objeto'];
    if (!ID_OK.test(String(e.id || ''))) p.push('id ausente ou fora do padrão (letras minúsculas, números e hífens)');
    if (!e.titulo || typeof e.titulo !== 'string') p.push('título ausente');
    if (!e.descricao || typeof e.descricao !== 'string') p.push('descrição ausente');
    var cat = e.categoria || aliasUniverso[e.universo] || e.universo;
    if (!catPorId[cat]) p.push('categoria desconhecida: ' + cat);
    (e.categorias || []).forEach(function (c) { if (!catPorId[c]) p.push('categoria desconhecida: ' + c); });
    if (!U.tem(FORMATOS, e.formato)) p.push('formato desconhecido: ' + e.formato);
    (e.necessidades || []).forEach(function (n) { if (!necPorId[n]) p.push('necessidade desconhecida: ' + n); });
    if (e.pilar && !pilarPorId[e.pilar]) p.push('pilar desconhecido: ' + e.pilar);
    if (e.classificacao && !U.tem(CLASSIF, e.classificacao)) p.push('classificação desconhecida: ' + e.classificacao);
    if (e.acesso && ['gratuito', 'premium', 'avancado'].indexOf(e.acesso) < 0) p.push('nível de acesso desconhecido: ' + e.acesso);
    if (e.estado && ESTADOS.indexOf(e.estado) < 0) p.push('estado editorial desconhecido: ' + e.estado);
    if (e.disponivel) {
      if (!e.audio) p.push('marcado como disponível, mas sem áudio');
      if (!(e.duracao > 0)) p.push('marcado como disponível, mas sem duração');
      if (!e.creditos && !e.direitos) p.push('áudio sem registro de direitos de uso');
    }
    if (e.audio && !enderecoSeguro(typeof e.audio === 'string' ? e.audio : e.audio.url)) p.push('endereço de áudio não aceito');
    return p;
  }
  C.experiencias.forEach(function (e) { porId[normalizar(e).id] = e; });
  C.jornadas.forEach(function (j) {
    j.experiencias = j.experiencias || []; j.etapas = j.etapas || []; j.acesso = j.acesso || 'gratuito';
    if (j.categoria && !catPorId[j.categoria]) j.categoria = aliasUniverso[j.categoria] || null;
    jornadaPorId[j.id] = j;
  });

  /* ---------------- imagens ---------------- */
  var IM = SOMA.IMAGENS || {}, DISP = SOMA.IMAGENS_DISPONIVEIS || {};
  function imagem(id) {
    if (!id || !U.tem(IM, id)) return null;
    var r = IM[id], d = U.tem(DISP, id) ? DISP[id] : (r.mesmaDe && U.tem(DISP, r.mesmaDe) ? DISP[r.mesmaDe] : null);
    if (d) return { id: id, arquivo: d.arquivo, leve: d.leve || null, largura: d.largura, altura: d.altura, alt: r.alt, provisoria: false };
    var base = r.arquivo ? r : (r.mesmaDe && U.tem(IM, r.mesmaDe) && IM[r.mesmaDe].arquivo ? IM[r.mesmaDe] : null);
    if (!base) return null;
    return { id: id, arquivo: base.arquivo, leve: base.leve || null, largura: base.largura, altura: base.altura, alt: base.altProvisorio || base.alt, provisoria: !!base.provisoria };
  }

  var VAZIAS = ['de', 'da', 'do', 'das', 'dos', 'em', 'no', 'na', 'nos', 'nas', 'um', 'uma', 'uns', 'umas', 'os', 'as', 'a', 'o', 'e', 'para', 'pra', 'por', 'com', 'sem',
    'que', 'qual', 'quais', 'quero', 'queria', 'gostaria', 'eu', 'me', 'meu', 'minha', 'meus', 'minhas', 'mais', 'sobre', 'como', 'algo', 'alguma', 'algum',
    'ser', 'ter', 'estou', 'esta', 'isso', 'isto', 'muito', 'pouco', 'ouvir', 'ouvi', 'agora', 'hoje', 'voce', 'tem', 'quer', 'nao', 'sim', 'ao', 'aos', 'se', 'mim',
    'aprender', 'saber', 'entender', 'conhecer', 'fazer', 'melhor', 'melhorar', 'lidar', 'ajuda', 'preciso'];

  var cat = {
    contrato: 1, esquema: C.esquema || 1, origem: 'local',
    exp: function (id) { return porId[id] || null; },
    jornada: function (id) { return jornadaPorId[id] || null; },
    categoria: function (id) { return catPorId[id] || null; },
    mundo: function (id) { return mundoPorId[id] || null; },
    necessidade: function (id) { return necPorId[id] || null; },
    pilar: function (id) { return pilarPorId[id] || null; },
    secaoManual: function (id) { return manualPorId[id] || null; },
    /* endereços antigos: #/universo/<x> e #/area/<x> */
    categoriaDoUniverso: function (id) { return catPorId[U.tem(aliasUniverso, id) ? aliasUniverso[id] : id] || null; },
    categoriaDaArea: function (id) { return catPorId[U.tem(aliasArea, id) ? aliasArea[id] : id] || null; },
    mundos: function () { return C.mundos || []; },
    /* sem argumento: só as categorias de conhecimento (as coleções, como Sons para relaxar, ficam de fora) */
    categorias: function (mundo) { return (C.categorias || []).filter(function (c) { return mundo ? c.mundo === mundo : !!c.mundo; }); },
    colecoes: function () { return (C.categorias || []).filter(function (c) { return c.colecao; }); },
    paginaInicial: function () { return (C.paginaInicial || []).map(function (x) {
      var o = x.tipo === 'mundo' ? mundoPorId[x.id] : catPorId[x.id]; if (!o) return null;
      return { tipo: x.tipo, id: x.id, nome: x.nome || o.nome, icone: o.icone, cor: o.cor, imagem: x.imagem || o.imagem, href: (x.tipo === 'mundo' ? '#/mundo/' : '#/categoria/') + x.id };
    }).filter(Boolean); },
    manual: function () { return C.manual || []; },
    necessidades: function () { return C.necessidades || []; },
    intencoes: function () { return (C.intencoes || []).map(function (i) {
      var n = necPorId[i.necessidade]; if (!n) return null;
      var l = cat.daNecessidade(n.id);
      return { id: i.id, frase: i.frase, necessidade: n, total: l.length, disponiveis: l.filter(function (e) { return e.disponivel; }).length };
    }).filter(Boolean); },
    pilares: function () { return C.pilares || []; },
    jornadas: function () { return C.jornadas; },
    capasPadrao: function () { return C.capasPadrao || {}; },
    formato: function (id) { return U.tem(FORMATOS, id) ? FORMATOS[id] : null; },
    classificacao: function (id) { return U.tem(CLASSIF, id) ? CLASSIF[id] : ''; },
    imagem: imagem,
    imagemDe: function (e) { var c = e && catPorId[e.categoria]; return imagem(e && e.imagem) || (c && imagem(c.imagem)) || null; },
    todas: function () { return C.experiencias; },
    disponiveis: function () { return C.experiencias.filter(function (e) { return e.disponivel; }); },
    ordenar: function (l) { return l.slice().sort(function (a, b) { return (b.disponivel ? 1 : 0) - (a.disponivel ? 1 : 0); }); },
    daCategoria: function (c) { return cat.ordenar(C.experiencias.filter(function (e) { return e.categoria === c || e.categorias.indexOf(c) >= 0; })); },
    doMundo: function (m) { return cat.ordenar(C.experiencias.filter(function (e) { var c = catPorId[e.categoria]; return c && c.mundo === m; })); },
    daNecessidade: function (n) { return cat.ordenar(C.experiencias.filter(function (e) { return e.necessidades.indexOf(n) >= 0; })); },
    doPilar: function (p) { return cat.ordenar(C.experiencias.filter(function (e) { return e.pilar === p || e.pilares.indexOf(p) >= 0; })); },
    jornadasDe: function (c) { return C.jornadas.filter(function (j) { return j.categoria === c; }); },
    contagem: function (c) { var l = cat.daCategoria(c); return { total: l.length, disponiveis: l.filter(function (e) { return e.disponivel; }).length }; },
    corDe: function (e) { var c = catPorId[e.categoria]; return c ? c.cor : '#3F7566'; },
    pagina: function (l, tamanho, quantas) { var fim = (tamanho || 12) * (quantas || 1); return { itens: l.slice(0, fim), total: l.length, temMais: l.length > fim }; },
    normalizar: U.semAcento,
    palavras: function (q) { return U.semAcento(q).replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(function (p) { return p.length > 1 && VAZIAS.indexOf(p) < 0; }); },
    /* busca de experiências por título, assunto, palavras-chave, categoria, necessidade e formato */
    buscar: function (q) {
      var t = U.semAcento(q).trim(), partes = cat.palavras(q); if (!partes.length) return [];
      var res = C.experiencias.map(function (e) {
        var cs = [e.categoria].concat(e.categorias).map(function (c) { var x = catPorId[c]; return x ? x.nome + ' ' + x.sinonimos.join(' ') : ''; }).join(' ');
        var nec = e.necessidades.map(function (n) { return (necPorId[n] || {}).nome; }).join(' '), f = cat.formato(e.formato) || {};
        var campo = U.semAcento([e.titulo, e.descricao, e.objetivo, e.tags.join(' '), cs, f.nome, nec].join(' ')), tit = U.semAcento(e.titulo), pts = 0;
        var tem = function (txt, p) { return txt.split(/[^a-z0-9]+/).some(function (w) { return w === p || w === p + 's' || (p.length >= 5 && w.indexOf(p) === 0); }); };
        partes.forEach(function (p) { if (tem(campo, p)) pts += 1; if (tem(tit, p)) pts += 2; });
        if (partes.length > 1 && campo.indexOf(t) >= 0) pts += 3;
        return { e: e, pts: pts + (e.disponivel ? 0.5 : 0) };
      }).filter(function (r) { return r.pts >= 1; });
      res.sort(function (a, b) { return b.pts - a.pts; });
      return res.map(function (r) { return r.e; });
    },
    /* categorias que combinam com o texto (nome ou sinônimos) */
    buscarCategorias: function (q) {
      var t = ' ' + U.semAcento(q).replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim() + ' ', partes = cat.palavras(q);
      return (C.categorias || []).map(function (c) {
        var pts = 0, nome = U.semAcento(c.nome);
        if (t.indexOf(' ' + nome + ' ') >= 0) pts += 3;
        c.sinonimos.forEach(function (s) { if (s.indexOf(' ') >= 0 ? t.indexOf(' ' + s + ' ') >= 0 : partes.indexOf(s) >= 0 || partes.indexOf(s + 's') >= 0) pts += s.indexOf(' ') >= 0 ? 3 : 2; });
        return { c: c, pts: pts };
      }).filter(function (r) { return r.pts > 0; }).sort(function (a, b) { return b.pts - a.pts; }).map(function (r) { return r.c; });
    },
    validar: validar,
    enderecoSeguro: enderecoSeguro,
    /* Importação em lote: aceita os válidos e devolve os recusados com o motivo. Vale só para a sessão aberta. */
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
  SOMA.servicos.catalogo = cat;
  SOMA.dados = cat;   /* nome antigo, mantido para compatibilidade */
})();
