/* SOMA - aplica o modo de cores e o tamanho do texto antes de desenhar a página, para não piscar.
   Fica num arquivo separado (e não dentro do index.html) para a política de segurança poder
   proibir qualquer código escrito direto na página. */
(function () {
  try {
    var a = JSON.parse(localStorage.getItem('soma.aparencia')) || {}, h = document.documentElement;
    if (a.tema === 'claro' || a.tema === 'escuro') h.setAttribute('data-tema', a.tema);
    var f = +a.fonte;
    if (f === 100 || f === 115 || f === 130 || f === 150) { h.style.fontSize = f + '%'; h.setAttribute('data-fonte', f); }
  } catch (e) {}
})();
