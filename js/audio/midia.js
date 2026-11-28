/* Audio - de onde vem cada arquivo de som. Separa o conteúdo (catálogo) do arquivo.
   O campo 'audio' de uma experiência pode ser: caminho do site, endereço https (CDN) ou
   { url, tipo, qualidades: [{ rotulo, url, kbps }], protegido }. Ver docs/CONTENT-SCHEMA.md. */
(function () {
  var CFG = SOMA.CONFIG, SV = SOMA.servicos, ok = SV.catalogo.enderecoSeguro;
  function absoluto(u) { return /^https:\/\//i.test(u) ? u : ((CFG.midia && CFG.midia.base) || '') + u; }
  function economia() { var c = navigator.connection; return !!c && (c.saveData || /(^|-)2g$|3g/.test(c.effectiveType || '')); }
  function escolherQualidade(a) {
    var q = (a.qualidades || []).filter(function (x) { return x && ok(x.url); });
    if (!q.length) return a.url;
    q.sort(function (x, y) { return (x.kbps || 0) - (y.kbps || 0); });
    return (economia() ? q[0] : q[q.length - 1]).url;
  }
  var audios = {
    contrato: 1,
    endereco: function (e) {
      var a = e && e.audio; if (!a) return null;
      if (typeof a === 'string') return ok(a) ? absoluto(a) : null;
      if (a.protegido) return null;
      var u = escolherQualidade(a); return ok(u) ? absoluto(u) : null;
    },
    /* Promise { url }. Áudio protegido pede um endereço temporário ao servidor (CONFIG.midia.assinatura, hoje null). */
    resolver: function (e) {
      var a = e && e.audio;
      if (!a) return Promise.reject(SV.erro('sem-audio'));
      var fixo = audios.endereco(e);
      if (fixo) return Promise.resolve({ url: fixo });
      if (typeof a === 'object' && a.protegido) {
        var srv = CFG.midia && CFG.midia.assinatura;
        if (!srv) return Promise.reject(SV.erro('indisponivel'));
        return SV.pedir(srv + (srv.indexOf('?') < 0 ? '?' : '&') + 'id=' + encodeURIComponent(e.id), { tentativas: 1 }).then(function (r) {
          if (!r || !/^https:\/\//i.test(r.url || '')) throw SV.erro('resposta');
          return { url: r.url, expira: r.expira || null };
        });
      }
      return Promise.reject(SV.erro('indisponivel'));
    },
    baixavel: function (e) { var u = audios.endereco(e); return !!u && !/^https:\/\//i.test(u) && 'caches' in window; },
    registrarFalha: function (e, motivo) { SV.eventos.registrar('falha-audio', { id: e && e.id, motivo: motivo }); }
  };
  SV.audios = audios;
})();
