/* SOMA - configuração central.
   Para mudar nome, slogan, número do WhatsApp ou o modo do guia, altere SÓ este arquivo. */
window.SOMA = window.SOMA || {};
SOMA.CONFIG = {
  versao: '2.0.0',
  idioma: 'pt-BR',

  marca: {
    nome: 'soma',                                  /* como aparece no logotipo (minúsculas) */
    nomeExibicao: 'SOMA',                          /* como aparece em textos e no título da página */
    slogan: 'A vida é uma descoberta contínua.',
    conceito: 'Ouça. Descubra. Evolua.',
    apresentacao: 'Um novo jeito de aprender, se conhecer e desenvolver ao longo da vida.'
  },

  /* Canal oficial no WhatsApp. Enquanto 'numero' estiver vazio, o app mostra o canal como "em preparação".
     Formato: só números, com país e DDD. Ex.: '5571999999999'. */
  whatsapp: {
    numero: '',
    mensagemInicial: 'Olá! Quero conversar com o meu guia SOMA.'
  },

  /* Guia: 'regras' = funciona no próprio aparelho, com palavras-chave e o catálogo (demonstração).
     'api' = envia a mensagem para um servidor próprio (ainda não existe). Ver README.md. */
  guia: {
    modo: 'regras',
    endpoint: null,
    tempoLimiteMs: 12000
  },

  /* Apoio em situações de sofrimento ou risco. */
  apoio: [
    { nome: 'CVV', telefone: '188', descricao: 'Apoio emocional, gratuito, 24 horas por dia' },
    { nome: 'SAMU', telefone: '192', descricao: 'Emergência médica, em caso de risco imediato' }
  ],

  /* Endereço público do app, usado nos links compartilhados. */
  enderecoPublico: 'https://jachsonazevedo.github.io/app-meditacao/',

  armazenamento: { chave: 'soma', esquema: 2 }
};
