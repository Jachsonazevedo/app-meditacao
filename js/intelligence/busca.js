/* Intelligence - entende pedidos simples ("quero aprender sobre dinheiro", "quero continuar de onde parei")
   pelos nomes das categorias e pelos sinônimos cadastrados no catálogo. Não é inteligência artificial:
   quando não reconhece, diz isso e oferece a busca. O guia com IA usará o mesmo formato de resposta. */
(function () {
  var SV = SOMA.servicos, D = SV.catalogo, U = SOMA.util;
  var CONTINUAR = ['continuar de onde parei', 'continuar ouvindo', 'onde parei', 'continuar'];
  var RADIO = ['minha radio', 'radio', 'ligar a radio', 'tocar algo', 'quero ouvir algo'];
  var MANUAL = ['meu manual', 'minhas descobertas', 'anotar', 'registrar descoberta'];

  /* -> { tipo: 'continuar'|'radio'|'manual'|'categoria'|'experiencias'|'nada', categoria, categorias, experiencias, texto } */
  function interpretar(texto) {
    var t = U.semAcento(texto).replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim(), r = { texto: String(texto || '').trim() };
    if (!t) { r.tipo = 'nada'; return r; }
    var tem = function (lista) { return lista.some(function (f) { return (' ' + t + ' ').indexOf(' ' + f + ' ') >= 0; }); };
    if (tem(CONTINUAR)) { r.tipo = 'continuar'; r.experiencias = SV.historico.emAndamento(); return r; }
    if (tem(MANUAL)) { r.tipo = 'manual'; return r; }
    if (tem(RADIO)) { r.tipo = 'radio'; return r; }
    var cats = D.buscarCategorias(t), exps = D.buscar(t);
    if (cats.length) { r.tipo = 'categoria'; r.categoria = cats[0]; r.categorias = cats.slice(0, 4); r.experiencias = exps.slice(0, 6); return r; }
    if (exps.length) { r.tipo = 'experiencias'; r.experiencias = exps; r.categorias = []; return r; }
    r.tipo = 'nada'; r.categorias = []; r.experiencias = []; return r;
  }
  SV.busca = { contrato: 1, interpretar: interpretar };
})();
