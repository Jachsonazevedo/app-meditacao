/* Intelligence - voz: reconhecimento de fala (microfone) e ajuda sonora (voz do aparelho).
   - O reconhecimento de fala usa o serviço do próprio navegador (no Chrome, o áudio é processado pelo Google).
     Só aparece onde existe, e o app avisa a pessoa sobre isso na primeira vez.
   - A ajuda sonora lê instruções do APLICATIVO com a voz do aparelho. Não é conteúdo educativo.
     Onde não houver voz, o mesmo texto aparece escrito. */
(function () {
  var SV = SOMA.servicos;
  var Rec = window.SpeechRecognition || window.webkitSpeechRecognition, atual = null;
  var voz = {
    contrato: 1,
    reconhecimentoDisponivel: function () { return !!Rec; },
    falaDisponivel: function () { return 'speechSynthesis' in window && typeof SpeechSynthesisUtterance === 'function'; },
    /* ouvir({ aoResultado(texto), aoErro(tipo), aoTerminar() }) */
    ouvir: function (o) {
      if (!Rec) { o.aoErro && o.aoErro('indisponivel'); return null; }
      if (atual) { try { atual.stop(); } catch (e) {} atual = null; return null; }
      var r = new Rec(); r.lang = SOMA.idiomaAtual; r.interimResults = false; r.maxAlternatives = 1;
      r.onresult = function (ev) { var t = ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : ''; if (t && o.aoResultado) o.aoResultado(t); };
      r.onerror = function (ev) { o.aoErro && o.aoErro(ev.error === 'not-allowed' || ev.error === 'service-not-allowed' ? 'negado' : ev.error === 'no-speech' ? 'silencio' : 'falha'); };
      r.onend = function () { atual = null; o.aoTerminar && o.aoTerminar(); };
      atual = r; try { r.start(); } catch (e) { atual = null; o.aoErro && o.aoErro('falha'); }
      return r;
    },
    ouvindo: function () { return !!atual; },
    parar: function () { if (atual) try { atual.stop(); } catch (e) {} },
    falar: function (texto) {
      if (!voz.falaDisponivel()) return false;
      try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(texto); u.lang = SOMA.idiomaAtual; u.rate = 0.9; speechSynthesis.speak(u); return true; } catch (e) { return false; }
    },
    calar: function () { if (voz.falaDisponivel()) try { speechSynthesis.cancel(); } catch (e) {} }
  };
  SV.voz = voz;
})();
