/* Experience - Meu Manual: o manual de funcionamento que a pessoa escreve sobre si mesma.
   Sem interpretações, diagnósticos ou rótulos. Privacidade: ver js/method/manual.js. */
(function () {
  var SV = SOMA.servicos, D = SV.catalogo, W = SOMA.ui.util, MN = SV.manual;
  var esc = W.esc, ic = W.ic, tx = W.tx;

  function caixaPrivacidade() {
    var guarda = MN.guardaNoAparelho();
    return '<section class="cartao privacidade-manual">' + ic('lock', 26) + '<div><p class="aviso-tit">' + tx(guarda ? 'Guardado só neste aparelho' : 'Só enquanto o app estiver aberto') + '</p>' +
      '<p>' + tx(guarda ? 'Suas anotações ficam neste aparelho e não são enviadas a lugar nenhum. Quem usar este aparelho e este navegador pode vê-las.'
        : 'Por segurança, suas anotações ainda não são guardadas: elas somem quando você fecha o app ou sai. Se quiser, guarde neste aparelho.') + '</p>' +
      '<button class="botao botao-terciario" data-acao="manual-guarda">' + ic(guarda ? 'lock' : 'download') + '<span>' + tx(guarda ? 'Parar de guardar neste aparelho' : 'Guardar neste aparelho') + '</span></button></div></section>';
  }
  function registroHtml(r) {
    var s = D.secaoManual(r.secao) || {};
    return '<li class="registro"><div class="registro-cab"><span class="selo selo-ok">' + ic(s.icone || 'lightbulb', 16) + esc(s.nome || '') + '</span><span class="item-meta">' + esc(SOMA.formatar.data(r.criadoEm)) + (r.editadoEm ? ' · ' + tx('editado') : '') + '</span></div>' +
      '<p class="registro-texto">' + esc(r.texto).replace(/\n/g, '<br>') + '</p><div class="linha-botoes"><button class="botao botao-terciario" data-acao="manual-editar" data-id="' + r.id + '">' + ic('pencil') + '<span>' + tx('Editar') + '</span></button>' +
      '<button class="botao botao-terciario" data-acao="manual-excluir" data-id="' + r.id + '">' + ic('trash-2') + '<span>' + tx('Excluir') + '</span></button></div></li>';
  }
  function manual(secao) {
    if (secao) return manualSecao(secao);
    var cont = MN.contagem(), todos = MN.todos();
    var h = '<div class="pagina"><div class="titulo-linha"><p class="meta">' + tx('nav.manual') + '</p>' + W.botaoAjuda('manual') + '</div>' +
      W.banner({ id: 'manual-tit', h: 'h1', imagem: 'mundo-interior', cor: '#9568F5', chapeu: tx('Meu Manual'), titulo: tx('Descubra a pessoa que existe em você.'),
        texto: tx('Ao aprender como as pessoas funcionam, você começa a compreender como você funciona.'),
        acoes: '<button class="botao botao-primario" data-acao="manual-novo">' + ic('square-pen') + '<span>' + tx('Registrar descoberta') + '</span></button>' }) + caixaPrivacidade() +
      '<h2 class="t-secao">' + tx('Os assuntos do seu manual') + '</h2><ul class="grade-assuntos">' + D.manual().map(function (s) {
        var n = cont[s.id] || 0;
        return W.cartaoAssunto({ href: '#/manual/' + s.id, nome: s.nome, imagem: s.imagem, cor: '#1D343D', icone: s.icone, sub: n ? n + ' ' + tx(n === 1 ? 'anotação' : 'anotações') : tx('Nenhuma anotação') });
      }).join('') + '</ul>';
    if (todos.length) h += '<h2 class="t-secao">' + tx('Anotações recentes') + '</h2><ul class="registros">' + todos.slice(0, 5).map(registroHtml).join('') + '</ul>' +
      '<button class="botao botao-secundario botao-cheio" data-acao="manual-exportar">' + ic('download') + '<span>' + tx('Baixar minhas anotações') + '</span></button>';
    return { html: h + '</div>', aba: 'manual', titulo: tx('nav.manual') };
  }
  function manualSecao(id) {
    var s = D.secaoManual(id); if (!s) return SOMA.telas.naoEncontrado();
    var l = MN.daSecao(id);
    var h = W.barra('manual') + '<div class="pagina"><div class="hero">' + W.foto(s.imagem, { cor: '#1D343D', icone: s.icone, decorativa: true, cls: 'foto-secao' }) + '<div><p class="meta">' + tx('nav.manual') + '</p><h1 class="t-titulo">' + esc(s.nome) + '</h1></div></div>' +
      '<button class="botao botao-primario botao-cheio" data-acao="manual-novo" data-secao="' + id + '">' + ic('square-pen') + '<span>' + tx('Registrar descoberta') + '</span></button>' +
      (l.length ? '<ul class="registros">' + l.map(registroHtml).join('') + '</ul>' : W.vazio('notebook-pen', tx('Nenhuma anotação ainda'), tx('Quando perceber algo sobre você neste assunto, anote aqui.'))) + '</div>';
    return { html: h, aba: 'manual', titulo: s.nome };
  }
  SOMA.rotas.registrar({ manual: manual });

  function formulario(r, secao) {
    var atual = r ? r.secao : secao || '';
    return '<form data-form="' + (r ? 'manual-editar:' + r.id : 'manual-novo') + '" action="#" novalidate>' +
      '<label class="rotulo" for="manual-secao">' + tx('Assunto') + '</label><select id="manual-secao" class="campo-grande"><option value="">' + tx('Escolha um assunto') + '</option>' +
      D.manual().map(function (s) { return '<option value="' + s.id + '"' + (s.id === atual ? ' selected' : '') + '>' + esc(s.nome) + '</option>'; }).join('') + '</select><p class="erro" id="manual-secao-erro" role="alert"></p>' +
      '<label class="rotulo" for="manual-texto">' + tx('O que você descobriu?') + '</label><textarea id="manual-texto" class="campo-grande campo-texto" rows="6" maxlength="' + MN.limite + '">' + (r ? esc(r.texto) : '') + '</textarea>' +
      (SV.voz.reconhecimentoDisponivel() ? '<button type="button" class="botao botao-terciario" data-acao="manual-ditar" aria-pressed="false">' + ic('mic') + '<span>' + tx('Falar em vez de escrever') + '</span></button>' : '') +
      '<p class="erro" id="manual-texto-erro" role="alert"></p><p class="nota">' + tx('Evite escrever informações que você não gostaria que outra pessoa deste aparelho lesse.') + '</p>' +
      '<button class="botao botao-primario botao-cheio" type="submit">' + tx(r ? 'Salvar alterações' : 'Salvar descoberta') + '</button></form>';
  }
  function salvar(r, editarId) {
    var d = { secao: document.getElementById('manual-secao').value, texto: document.getElementById('manual-texto').value };
    var res = editarId ? MN.editar(editarId, d) : MN.criar(d);
    if (!res.ok && res.problemas) { document.getElementById('manual-secao-erro').textContent = res.problemas.secao || ''; document.getElementById('manual-texto-erro').textContent = res.problemas.texto || ''; return; }
    if (!res.ok) { document.getElementById('manual-texto-erro').textContent = tx('Não há espaço para guardar neste aparelho.'); return; }
    if (!editarId) SV.metricas.registrar('manual_registro');
    SOMA.app.fecharFolha(); SOMA.app.repintar(); SOMA.avisar(tx(editarId ? 'Anotação atualizada.' : 'Descoberta registrada.'));
  }
  function baixar(nome, conteudo, tipo) {
    try {
      var arq = new Blob([conteudo], { type: tipo }), end = URL.createObjectURL(arq), a = document.createElement('a');
      a.href = end; a.download = nome; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(end); }, 4000); return true;
    } catch (e) { return false; }
  }
  SOMA.ui.baixarArquivo = baixar;
  SOMA.acoes.registrar({
    'manual-novo': function (d) { SOMA.app.folha(tx('Registrar descoberta'), formulario(null, d.secao)); },
    'manual-editar': function (d) { var r = MN.obter(d.id); if (r) SOMA.app.folha(tx('Editar anotação'), formulario(r)); },
    'manual-excluir': function (d) {
      SOMA.app.folha(tx('Excluir esta anotação?'), '<p class="texto-grande">' + tx('Ela será apagada e não dá para desfazer.') + '</p><button class="botao botao-perigo botao-cheio" data-acao="manual-excluir-sim" data-id="' + esc(d.id) + '">' + tx('Excluir') + '</button>');
    },
    'manual-excluir-sim': function (d) { MN.excluir(d.id); SOMA.app.fecharFolha(); SOMA.app.repintar(); SOMA.avisar(tx('Anotação excluída.')); },
    'manual-guarda': function () {
      if (MN.guardaNoAparelho()) {
        SOMA.app.folha(tx('Parar de guardar neste aparelho?'), '<p class="texto-grande">' + tx('As anotações saem da memória do aparelho e ficam só enquanto o app estiver aberto.') + '</p><button class="botao botao-primario botao-cheio" data-acao="manual-guarda-sim" data-valor="nao">' + tx('Parar de guardar') + '</button>');
      } else {
        SOMA.app.folha(tx('Guardar o Meu Manual neste aparelho?'), '<p class="texto-grande">' + tx('As anotações passam a ficar guardadas neste aparelho, mesmo depois de fechar o app.') + '</p><ul class="passos">' +
          '<li>' + tx('Elas não são enviadas a lugar nenhum.') + '</li><li>' + tx('Quem usar este aparelho e este navegador pode vê-las.') + '</li><li>' + tx('Você pode apagá-las a qualquer momento.') + '</li></ul>' +
          '<button class="botao botao-primario botao-cheio" data-acao="manual-guarda-sim" data-valor="sim">' + tx('Sim, guardar neste aparelho') + '</button>');
      }
    },
    'manual-guarda-sim': function (d) { MN.definirGuarda(d.valor === 'sim'); SOMA.app.fecharFolha(); SOMA.app.repintar(); SOMA.avisar(tx(d.valor === 'sim' ? 'O Meu Manual agora fica guardado neste aparelho.' : 'O Meu Manual não fica mais guardado neste aparelho.')); },
    'manual-ditar': function (d, b) {
      if (SV.voz.ouvindo()) { SV.voz.parar(); return; }
      SOMA.app.confirmarMicrofone(function () {
        b.setAttribute('aria-pressed', 'true'); SOMA.avisar(tx('Pode falar. Estou ouvindo.'));
        SV.voz.ouvir({ aoResultado: function (t) { var c = document.getElementById('manual-texto'); if (c) { c.value = (c.value ? c.value.replace(/\s*$/, ' ') : '') + t; c.focus(); } },
          aoErro: function () { SOMA.avisar(tx('Não consegui ouvir. Você pode escrever.')); }, aoTerminar: function () { b.setAttribute('aria-pressed', 'false'); } });
      });
    },
    'manual-exportar': function () { SOMA.avisar(baixar('meu-manual.txt', MN.exportarTexto(), 'text/plain;charset=utf-8') ? tx('Arquivo criado: meu-manual.txt.') : tx('Não foi possível criar o arquivo neste navegador.')); }
  });
  window.addEventListener('beforeunload', function (ev) {
    if (!MN.guardaNoAparelho() && MN.todos().length) { ev.preventDefault(); ev.returnValue = ''; }
  });
  SOMA.formularios.registrar({ 'manual-novo': function () { salvar(null); }, 'manual-editar:': function (f, v, tipo) { salvar(null, tipo.split(':')[1]); } });
})();
