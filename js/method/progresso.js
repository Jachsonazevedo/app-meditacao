/* Method - progresso da pessoa: histórico de escuta, posições, conclusões, favoritos, jornadas, listas e misturas.
   Tudo neste aparelho, pelos serviços. Nada é marcado como concluído sem escuta real ou sem a pessoa marcar. */
(function () {
  var SV = SOMA.servicos, E = SOMA.estado, U = SOMA.util, D = SV.catalogo;
  var S = function () { return E.get(); };
  function listaPor(id) { return S().listas.filter(function (x) { return x.id === id; })[0] || null; }
  function novoId() { return 'l' + Date.now().toString(36) + Math.floor(Math.random() * 1000); }

  SV.favoritos = {
    contrato: 1,
    lista: function () { return S().favoritos; },
    tem: function (id) { return S().favoritos.indexOf(id) >= 0; },
    alternar: function (id) { var f = S().favoritos, i = f.indexOf(id); if (i >= 0) f.splice(i, 1); else f.unshift(id); E.gravar(); return i < 0; }
  };

  SV.historico = {
    contrato: 1,
    lista: function () { return S().historico.filter(function (h) { return !!D.exp(h.id); }); },
    registrarInicio: function (id) {
      var s = S(); s.historico = [{ id: id, quando: Date.now() }].concat(s.historico.filter(function (h) { return h.id !== id; })).slice(0, 60);
      s.ultima = id; E.gravar();
    },
    limpar: function () { S().historico = []; E.gravar(); },
    posicao: function (id) { var p = S().posicoes; return U.tem(p, id) ? +p[id] || 0 : 0; },
    emAndamento: function () { var s = S(); return s.historico.map(function (h) { return D.exp(h.id); }).filter(function (e) { return e && e.disponivel && U.tem(s.posicoes, e.id); }); },
    guardarPosicao: function (id, seg, dur) {
      if (!id) return; var s = S();
      if (seg < 10 || (dur && seg > dur * 0.95)) delete s.posicoes[id]; else s.posicoes[id] = Math.floor(seg);
      E.gravar();
    },
    somarEscuta: function (seg) { S().estatisticas.segundos += seg; E.gravar(); },
    /* chamada pelo player quando a pessoa ouviu de fato 90% da faixa, ou quando ela marca a etapa */
    concluir: function (id) {
      var s = S(); s.concluidas[id] = Date.now(); delete s.posicoes[id];
      Object.keys(s.jornadas).forEach(function (jid) {
        var j = D.jornada(jid), p = s.jornadas[jid];
        if (!j || !p || j.experiencias.indexOf(id) < 0) return;
        if (p.concluidas.indexOf(id) < 0) p.concluidas.push(id);
        if (!p.concluida && j.experiencias.every(function (x) { return p.concluidas.indexOf(x) >= 0; })) p.concluida = Date.now();
      });
      E.gravar();
    },
    concluida: function (id) { return U.tem(S().concluidas, id); },
    totalConcluidas: function () { return Object.keys(S().concluidas).length; }
  };

  SV.jornadas = {
    contrato: 1,
    iniciar: function (jid) {
      var s = S(), j = D.jornada(jid); if (!j || !j.disponivel) return null;
      if (!U.tem(s.jornadas, jid)) s.jornadas[jid] = { iniciada: Date.now(), concluidas: [], concluida: null };
      s.ultimaJornada = jid; E.gravar(); return s.jornadas[jid];
    },
    progresso: function (jid) { var j = S().jornadas; return U.tem(j, jid) ? j[jid] : null; },
    iniciadas: function () { var s = S(); return D.jornadas().filter(function (j) { return U.tem(s.jornadas, j.id); }); },
    resumo: function (j) {
      var p = SV.jornadas.progresso(j.id), total = j.experiencias.length || j.planejadas || 0, feitas = p ? p.concluidas.length : 0;
      var proxima = j.experiencias.filter(function (id) { return !p || p.concluidas.indexOf(id) < 0; })[0] || j.experiencias[0];
      return { p: p, total: total, feitas: feitas, proxima: proxima, pct: total ? Math.round(feitas / total * 100) : 0 };
    },
    contemExperiencia: function (id) { return Object.keys(S().jornadas).some(function (j) { var jj = D.jornada(j); return jj && jj.experiencias.indexOf(id) >= 0; }); }
  };

  SV.listas = {
    contrato: 1,
    todas: function () { return S().listas; },
    obter: listaPor,
    criar: function (nome, item) { var l = { id: novoId(), nome: String(nome).slice(0, 40), itens: item ? [item] : [] }; S().listas.push(l); E.gravar(); return l; },
    renomear: function (id, nome) { var l = listaPor(id); if (l) { l.nome = String(nome).slice(0, 40); E.gravar(); } },
    apagar: function (id) { var s = S(); s.listas = s.listas.filter(function (x) { return x.id !== id; }); E.gravar(); },
    alternarItem: function (id, item) { var l = listaPor(id); if (!l) return false; var i = l.itens.indexOf(item); if (i >= 0) l.itens.splice(i, 1); else l.itens.push(item); E.gravar(); return i < 0; },
    tirarItem: function (id, item) { var l = listaPor(id); if (l) { l.itens = l.itens.filter(function (x) { return x !== item; }); E.gravar(); } }
  };

  SV.misturas = {
    contrato: 1,
    todas: function () { return S().misturas; },
    guardar: function (nome, sons) { S().misturas.push({ nome: String(nome).slice(0, 40), sons: sons }); E.gravar(); },
    apagar: function (i) { S().misturas.splice(i, 1); E.gravar(); }
  };
})();
