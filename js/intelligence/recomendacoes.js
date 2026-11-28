/* Intelligence - recomendações e programação da rádio.
   Regras simples, num ponto único, usando SÓ conteúdos que existem. A personalização de verdade
   (metodologia e Inteligência) entra aqui no futuro, vinda do servidor, sem mudar as telas. */
(function () {
  var SV = SOMA.servicos, D = SV.catalogo;
  var ORDEM = {
    manha: ['floresta-ao-amanhecer', 'preludio-em-do-maior', 'soltar-os-ombros', 'cachoeira', 'tambor-do-coracao', 'oceano-ao-entardecer', 'chuva-serena', 'ceu-estrelado'],
    dia: ['soltar-os-ombros', 'preludio-em-do-maior', 'tambor-do-coracao', 'cachoeira', 'oceano-ao-entardecer', 'floresta-ao-amanhecer', 'chuva-serena', 'ceu-estrelado'],
    noite: ['oceano-ao-entardecer', 'chuva-serena', 'ceu-estrelado', 'tambor-do-coracao', 'soltar-os-ombros', 'preludio-em-do-maior', 'cachoeira', 'floresta-ao-amanhecer']
  };
  var DURACOES = [5, 15, 30, 60];
  var R = {
    contrato: 1, origem: 'regras-locais',
    /* 'manha' | 'dia' | 'noite' ('?hora=' no endereço serve para testes) */
    parteDoDia: function () {
      var q = new URLSearchParams(location.search).get('hora'), h = q !== null && q !== '' && isFinite(+q) ? +q : new Date().getHours();
      return h >= 5 && h < 12 ? 'manha' : h >= 12 && h < 18 ? 'dia' : 'noite';
    },
    experienciaDeHoje: function (parte) {
      var c = D.disponiveis().filter(function (e) { return e.momentos.indexOf(parte) >= 0; });
      if (!c.length) c = D.disponiveis(); if (!c.length) return null;
      var dia = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5);
      return c[dia % c.length];
    },
    primeira: function () {
      var e = D.exp(SOMA.CONFIG.apresentacaoOficial || SOMA.CONFIG.demonstracao);
      return e && e.disponivel ? e : D.disponiveis()[0] || null;
    },
    jornadaEmAndamento: function () { var u = SV.retrato().ultimaJornada; return (u && D.jornada(u)) || null; },
    /* Minha rádio: sequência só com áudios reais. Só é "suficiente" se preencher o tempo pedido sem repetir. */
    programarRadio: function (min, parte) {
      var alvo = min * 60, itens = [], total = 0, ordem = (ORDEM[parte] || ORDEM.dia).slice();
      D.disponiveis().forEach(function (e) { if (ordem.indexOf(e.id) < 0) ordem.push(e.id); });
      ordem.forEach(function (id) {
        var e = D.exp(id); if (!e || !e.disponivel || !e.duracao || total >= alvo * 0.9) return;
        if (!SV.planos.pode(e).permitido) return;
        itens.push(e); total += e.duracao;
      });
      return { minutos: min, itens: itens, total: total, suficiente: total >= alvo * 0.9 };
    },
    duracoesRadio: function (parte) {
      return DURACOES.map(function (m) { return { minutos: m, disponivel: R.programarRadio(m, parte).suficiente }; });
    }
  };
  R.montarMomento = R.programarRadio;   /* nome antigo (2.2/2.3) */
  SV.recomendacoes = R;
})();
