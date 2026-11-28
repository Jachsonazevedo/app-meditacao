/* Marca - TUDO o que identifica a marca fica neste arquivo.
   O nome atual é PROVISÓRIO. Para trocar a marca: altere este arquivo e rode
   "node ferramentas/aplicar-marca.js" (atualiza o index.html, o manifesto da instalação e a página sem conexão).
   Procedimento completo em docs/BRAND-CONFIG.md. */
window.SOMA = window.SOMA || {};
SOMA.MARCA = {
  provisoria: true,                                   /* enquanto true, a marca não deve ser tratada como definitiva */
  nome: 'soma',                                       /* como aparece no logotipo (minúsculas) */
  nomeExibicao: 'SOMA',                               /* como aparece nos textos (use {marca} nos textos da interface) */
  slogan: 'Veja. Escute. Aprenda. Evolua.',
  conceito: 'Veja. Escute. Aprenda. Evolua.',
  frase: 'O conhecimento não deve ser um privilégio de quem sabe ler.',
  apresentacao: 'Um universo de conhecimento ao seu alcance.',
  descricao: 'Plataforma de conhecimento e desenvolvimento humano pela imagem e pelo som. Descubra como você funciona e como o mundo funciona. Basta ouvir.',

  /* Endereços. 'dominio' fica null até existir um domínio próprio (nenhum foi registrado). */
  dominio: null,
  enderecoPublico: 'https://jachsonazevedo.github.io/app-meditacao/',

  /* Arquivos visuais da marca (caminhos dentro do site) */
  logotipo: { simbolo: 'icones/simbolo.svg' },       /* o desenho do símbolo também está em ui.simbolo() (js/experience/ui.js) */
  favicon: 'icones/simbolo.svg',
  icones: { i180: 'icones/icone-180.png', i192: 'icones/icone-192.png', i512: 'icones/icone-512.png', mascara: 'icones/icone-mascara-512.png' },
  imagemCompartilhamento: 'icones/icone-512.png',

  /* Cores institucionais usadas fora do CSS (barra do navegador, instalação). As cores da interface ficam em css/soma.css. */
  cores: { barraClaro: '#132F29', barraEscuro: '#101F28', fundoInstalacao: '#101F28', destaque: '#CFB17C' },

  /* Contato. Vazio = o app não mostra o canal. */
  contato: { email: '', whatsapp: '', site: '' },

  /* Identidade usada em futuras mensagens (e-mail, WhatsApp, notificações). */
  mensagens: { remetente: 'Equipe SOMA', assinatura: 'Equipe SOMA' },

  /* Instalação na tela inicial (PWA) */
  pwa: { nome: 'SOMA · Veja. Escute. Aprenda. Evolua.', nomeCurto: 'SOMA', descricao: 'Conhecimento e desenvolvimento humano pela imagem e pelo som.' }
};
