/* SOMA - configuração central.
   Para mudar nome, slogan, número do WhatsApp ou o modo do guia, altere SÓ este arquivo. */
window.SOMA = window.SOMA || {};
SOMA.CONFIG = {
  versao: '2.3.0',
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
    arquivo: 'assets/images/boas-vindas/soma-boas-vindas.webp',          /* foto oficial (1199 x 1312) */
    leve: 'assets/images/boas-vindas/soma-boas-vindas-720.webp',         /* versão menor para celulares */
    descricao: 'Mulher de cabelos grisalhos, com fones de ouvido, sorri olhando o céu ao amanhecer, no alto de uma montanha.',
    largura: 1199, altura: 1312,
    enquadramento: null         /* null = usa o recorte definido no CSS para celular e computador (.entrada-imagem img) */
  },

  /* Experiência de demonstração, ouvida sem cadastro na página de entrada. Precisa existir no catálogo com áudio. */
  demonstracao: 'soltar-os-ombros',
  /* Futura apresentação oficial do SOMA (áudio narrado). Quando existir no catálogo com áudio, coloque o id aqui:
     ela passa a ser a experiência de demonstração. Enquanto for null, vale 'demonstracao'. */
  apresentacaoOficial: null,

  /* Modelo de acesso. Na fase de validação, tudo o que aparece é gratuito.
     Preparado para o futuro: cada experiência pode ter acesso: 'gratuito' | 'premium' no catálogo.
     Com premiumAtivo = false, o app trata tudo como gratuito e não mostra preços nem planos. */
  acesso: { fase: 'validacao', premiumAtivo: false },

  /* Identificação. Hoje: só local (nome neste aparelho + proteção opcional de 4 números).
     Futuro: 'whatsapp' (código enviado pelo WhatsApp, validado por um servidor) com o PIN como complemento. */
  autenticacao: { modo: 'local', servidor: null },

  /* Onde ficam os arquivos de áudio. Hoje: no próprio site (base vazia).
     Futuro: 'base' pode ser o endereço de um armazenamento com distribuição (CDN), por exemplo
     'https://audios.exemplo.com/'. 'assinatura' é o endereço de um servidor próprio que entrega endereços
     temporários para áudios protegidos (ainda não existe: deixe null). Ao usar outro endereço, é preciso
     também liberá-lo na política de segurança do index.html (media-src). Ver docs/ARCHITECTURE.md. */
  midia: { base: '', assinatura: null },

  /* Eventos técnicos (erros e falhas de áudio, sem dados pessoais). Hoje ficam só na memória.
     Futuro: endereço de um coletor próprio. Enquanto for null, nada é enviado para fora do aparelho. */
  monitoramento: { endpoint: null },

  /* Endereço público do app, usado nos links compartilhados. */
  enderecoPublico: 'https://jachsonazevedo.github.io/app-meditacao/',

  armazenamento: { chave: 'soma', esquema: 2 }
};
