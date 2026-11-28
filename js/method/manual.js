/* Method - Meu Manual: as descobertas que a pessoa anota sobre si mesma.

   Privacidade em primeiro lugar:
   - Por padrão, os registros ficam SÓ NA MEMÓRIA: somem ao fechar ou recarregar o app.
   - Só são gravados neste aparelho se a pessoa ligar "Guardar neste aparelho", depois de ler o aviso.
     Ficam numa chave separada ('soma.manual'), fora do cache do app e de qualquer métrica.
   - Nunca são enviados a lugar nenhum, nunca são compartilhados automaticamente e não recebem interpretação.
   - Futuro: guarda criptografada na conta, com consentimento específico (dados possivelmente sensíveis). */
(function () {
  var SV = SOMA.servicos, E = SOMA.estado, U = SOMA.util, CHAVE = 'soma.manual', LIMITE = 2000;
  var memoria = [];

  function persistir() { return SV.preferencias.obter().manualNoAparelho === true; }
  function ler() {
    if (!persistir()) return memoria;
    try { var l = JSON.parse(localStorage.getItem(CHAVE)); return Array.isArray(l) ? l.filter(valido) : []; } catch (e) { return []; }
  }
  function gravar(l) {
    memoria = l;
    if (!persistir()) return true;
    try { localStorage.setItem(CHAVE, JSON.stringify(l)); return true; } catch (e) { return false; }
  }
  function valido(r) { return r && typeof r.id === 'string' && typeof r.texto === 'string' && !!SV.catalogo.secaoManual(r.secao); }

  var manual = {
    contrato: 1,
    guardaNoAparelho: persistir,
    /* liga ou desliga a guarda no aparelho. Ao desligar, apaga o que estava gravado e mantém só na memória. */
    definirGuarda: function (ligar) {
      var atuais = ler();
      SV.preferencias.definir('manualNoAparelho', !!ligar); E.gravarAgora();
      if (ligar) gravar(atuais); else { try { localStorage.removeItem(CHAVE); } catch (e) {} memoria = atuais; }
    },
    todos: function () { return ler().slice().sort(function (a, b) { return b.criadoEm - a.criadoEm; }); },
    daSecao: function (s) { return manual.todos().filter(function (r) { return r.secao === s; }); },
    contagem: function () { var c = Object.create(null); ler().forEach(function (r) { c[r.secao] = (c[r.secao] || 0) + 1; }); return c; },
    obter: function (id) { return ler().filter(function (r) { return r.id === id; })[0] || null; },
    validar: function (d) {
      var p = {};
      if (!SV.catalogo.secaoManual(d.secao)) p.secao = 'Escolha um assunto.';
      var t = String(d.texto || '').trim();
      if (!t) p.texto = 'Escreva a sua descoberta.'; else if (t.length > LIMITE) p.texto = 'Use até ' + LIMITE + ' caracteres.';
      return p;
    },
    criar: function (d) {
      var p = manual.validar(d); if (Object.keys(p).length) return { ok: false, problemas: p };
      var r = { id: E.novoId(), secao: d.secao, texto: String(d.texto).trim(), criadoEm: Date.now(), editadoEm: null };
      var l = ler().concat([r]); return { ok: gravar(l), registro: r };
    },
    editar: function (id, d) {
      var p = manual.validar(d); if (Object.keys(p).length) return { ok: false, problemas: p };
      var l = ler(), r = l.filter(function (x) { return x.id === id; })[0]; if (!r) return { ok: false, problemas: { texto: 'Registro não encontrado.' } };
      r.secao = d.secao; r.texto = String(d.texto).trim(); r.editadoEm = Date.now();
      return { ok: gravar(l), registro: r };
    },
    excluir: function (id) { return gravar(ler().filter(function (r) { return r.id !== id; })); },
    limite: LIMITE,
    exportarDados: function () { return manual.todos().map(function (r) { return { assunto: (SV.catalogo.secaoManual(r.secao) || {}).nome, texto: r.texto, criadoEm: new Date(r.criadoEm).toISOString(), editadoEm: r.editadoEm ? new Date(r.editadoEm).toISOString() : null }; }); },
    exportarTexto: function () {
      return manual.todos().map(function (r) {
        return '[' + SOMA.formatar.data(r.criadoEm) + '] ' + ((SV.catalogo.secaoManual(r.secao) || {}).nome || '') + '\n' + r.texto;
      }).join('\n\n');
    },
    /* ao sair: se nada está gravado no aparelho, os registros da memória são descartados */
    limparMemoria: function () { memoria = []; }
  };
  SV.manual = manual;
})();
