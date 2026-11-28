/* Core - base dos serviços: pedidos de rede, eventos técnicos e utilidades.
   Todos os domínios penduram seus serviços em SOMA.servicos. As telas leem e gravam dados SÓ pelos serviços.
   Leitura: SOMA.servicos.retrato() (fotografia dos dados da pessoa). Escrita: sempre por um método de serviço. */
(function () {
  var CFG = SOMA.CONFIG;
  var tem = function (o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var semAcento = function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  SOMA.util = { tem: tem, esc: esc, semAcento: semAcento };

  /* ---------------- eventos técnicos: erros e falhas, sem dados pessoais; ficam só na memória ---------------- */
  var eventos = [];
  function registrar(tipo, dados) {
    eventos.push({ tipo: tipo, quando: Date.now(), versao: CFG.versao, dados: dados || null });
    if (eventos.length > 50) eventos.shift();
  }
  window.addEventListener('error', function (ev) {
    if (!ev.message) return;   /* falha de carregar imagem ou áudio: tratada por quem pediu */
    registrar('erro-codigo', { mensagem: String(ev.message).slice(0, 160), arquivo: String(ev.filename || '').split('/').pop().split('?')[0], linha: ev.lineno || 0 });
  });
  window.addEventListener('unhandledrejection', function (ev) { registrar('erro-promessa', { mensagem: String((ev.reason && ev.reason.message) || ev.reason || '').slice(0, 160) }); });

  /* ---------------- pedidos de rede ----------------
     pedir(url, { metodo, corpo, tempoMs, tentativas, sinal }) -> Promise com o JSON da resposta.
     Limite de tempo, novas tentativas só para falha de rede, 429 e 5xx (pedidos que alteram dados não repetem sozinhos),
     cancelamento pelo chamador ('sinal') e erro com 'tipo': sem-internet | tempo | servidor | recusado | resposta | cancelado. */
  function erro(tipo, status) { var e = new Error(tipo); e.tipo = tipo; if (status) e.status = status; return e; }
  function pedir(url, o) {
    o = o || {};
    var metodo = o.metodo || (o.corpo ? 'POST' : 'GET'), max = o.tentativas != null ? o.tentativas : (metodo === 'GET' ? 2 : 0), n = 0;
    function uma() {
      if (o.sinal && o.sinal.aborted) return Promise.reject(erro('cancelado'));
      if (navigator.onLine === false) return Promise.reject(erro('sem-internet'));
      var ctrl = window.AbortController ? new AbortController() : null, estourou = false;
      var relogio = setTimeout(function () { estourou = true; if (ctrl) ctrl.abort(); }, o.tempoMs || 12000);
      if (o.sinal && ctrl) o.sinal.addEventListener('abort', function () { ctrl.abort(); }, { once: true });
      return fetch(url, { method: metodo, signal: ctrl ? ctrl.signal : undefined, credentials: 'omit',
        headers: o.corpo ? { 'Content-Type': 'application/json' } : undefined, body: o.corpo ? JSON.stringify(o.corpo) : undefined })
        .then(function (r) {
          clearTimeout(relogio);
          if (r.status === 429 || r.status >= 500) throw erro('servidor', r.status);
          if (!r.ok) throw erro('recusado', r.status);
          return r.json().catch(function () { throw erro('resposta'); });
        }, function () { clearTimeout(relogio); throw erro(o.sinal && o.sinal.aborted ? 'cancelado' : estourou ? 'tempo' : 'sem-internet'); })
        .catch(function (e) {
          var repetir = (e.tipo === 'servidor' || e.tipo === 'tempo' || e.tipo === 'sem-internet') && n < max && navigator.onLine !== false;
          if (!repetir) { if (e.tipo !== 'cancelado') registrar('falha-rede', { tipo: e.tipo, status: e.status || 0 }); throw e; }
          n++;
          return new Promise(function (ok) { setTimeout(ok, 600 * Math.pow(2, n - 1)); }).then(uma);
        });
    }
    return uma();
  }

  SOMA.servicos = {
    contrato: 1,
    retrato: function () { return SOMA.estado.get(); },
    pedir: pedir,
    erro: erro,
    eventos: { registrar: registrar, recentes: function () { return eventos.slice(); } }
  };
})();
