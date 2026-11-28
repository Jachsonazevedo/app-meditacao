/* Growth - métricas de uso, respeitando a privacidade.
   Hoje: só CONTAGENS por dia, guardadas neste aparelho ('soma.metricas'), sem nome, sem texto digitado, sem o que foi
   escrito no Meu Manual, sem identificador pessoal. Nada é enviado (CONFIG.metricas.endpoint = null).
   Serve para o futuro coletor próprio e para testes. Indicadores e definições: docs/GROWTH.md. */
(function () {
  var SV = SOMA.servicos, CFG = SOMA.CONFIG, CHAVE = 'soma.metricas';
  var EVENTOS = ['visita_entrada', 'visita_inicio', 'experimentar_gratis', 'perfil_criado', 'entrada', 'saida', 'tentativa_conta', 'tentativa_login',
    'categoria_aberta', 'mundo_aberto', 'busca', 'busca_voz', 'reproducao_iniciada', 'reproducao_concluida', 'radio_iniciada', 'jornada_iniciada', 'jornada_concluida',
    'compartilhamento', 'indicacao_link', 'manual_registro', 'guia_mensagem', 'ajuda_sonora', 'conversao', 'renovacao', 'cancelamento'];
  var PROPS = ['id', 'categoria', 'mundo', 'canal', 'resultado', 'minutos', 'tipo'];
  function dia() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function ler() { try { var m = JSON.parse(localStorage.getItem(CHAVE)); return m && typeof m === 'object' ? m : {}; } catch (e) { return {}; } }
  var M = {
    contrato: 1,
    eventosPermitidos: EVENTOS.slice(),
    /* registrar('categoria_aberta', { id: 'mente' }) - propriedades fora da lista, ou que não sejam códigos curtos, são descartadas */
    registrar: function (evento, props) {
      if (!CFG.metricas.ativo || EVENTOS.indexOf(evento) < 0) return false;
      var limpo = {};
      Object.keys(props || {}).forEach(function (k) { var v = props[k]; if (PROPS.indexOf(k) >= 0 && (typeof v === 'number' || /^[a-z0-9-]{1,40}$/.test(String(v)))) limpo[k] = v; });
      var m = ler(), d = dia(); m[d] = m[d] || {}; m[d][evento] = (m[d][evento] || 0) + 1;
      var dias = Object.keys(m).sort(); while (dias.length > 60) delete m[dias.shift()];
      try { localStorage.setItem(CHAVE, JSON.stringify(m)); } catch (e) {}
      /* futuro: envio agregado a CFG.metricas.endpoint (coletor próprio), com consentimento quando aplicável */
      return limpo;
    },
    resumo: function () { var m = ler(), t = {}; Object.keys(m).forEach(function (d) { Object.keys(m[d]).forEach(function (e) { t[e] = (t[e] || 0) + m[d][e]; }); }); return t; },
    limpar: function () { try { localStorage.removeItem(CHAVE); } catch (e) {} }
  };
  SV.metricas = M;
})();
