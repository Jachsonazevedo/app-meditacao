/* SOMA - configuração central.
   Para mudar nome, slogan, número do WhatsApp ou o modo do guia, altere SÓ este arquivo. */
window.SOMA = window.SOMA || {};
SOMA.CONFIG = {
  versao: '2.1.0',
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

  /* Foto principal da página de entrada. Enquanto 'arquivo' for null, o app mostra a ilustração do SOMA.
     Para usar a foto: salve-a em assets/images/soma-boas-vindas.webp e preencha 'arquivo'.
     'enquadramento' controla o recorte (object-position): ajuste para não cortar o rosto. */
  imagemBoasVindas: {
    arquivo: null,              /* ex.: 'assets/images/soma-boas-vindas.webp' */
    descricao: '',              /* texto alternativo: descreva a cena em uma frase */
    largura: 1200, altura: 1500,
    enquadramento: '50% 30%'
  },

  /* Experiência de demonstração, ouvida sem cadastro na página de entrada. Precisa existir no catálogo com áudio. */
  demonstracao: 'soltar-os-ombros',

  /* Modelo de acesso. Na fase de validação, tudo o que aparece é gratuito.
     Preparado para o futuro: cada experiência pode ter acesso: 'gratuito' | 'premium' no catálogo.
     Com premiumAtivo = false, o app trata tudo como gratuito e não mostra preços nem planos. */
  acesso: { fase: 'validacao', premiumAtivo: false },

  /* Identificação. Hoje: só local (nome neste aparelho + proteção opcional de 4 números).
     Futuro: 'whatsapp' (código enviado pelo WhatsApp, validado por um servidor) com o PIN como complemento. */
  autenticacao: { modo: 'local', servidor: null },

  /* Endereço público do app, usado nos links compartilhados. */
  enderecoPublico: 'https://jachsonazevedo.github.io/app-meditacao/',

  armazenamento: { chave: 'soma', esquema: 2 }
};
