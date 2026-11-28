/* Configuração central. Tudo o que muda o comportamento do app sem mexer nas telas.
   Marca: js/core/marca.js · Textos: dados/textos.pt-BR.js · Conteúdos: dados/catalogo.js */
window.SOMA = window.SOMA || {};
SOMA.CONFIG = {
  versao: '2.4.0',
  idioma: 'pt-BR',
  idiomas: [{ id: 'pt-BR', nome: 'Português (Brasil)', disponivel: true },
            { id: 'es', nome: 'Español', disponivel: false }, { id: 'en', nome: 'English', disponivel: false }],
  moeda: 'BRL',
  pais: 'BR',

  marca: SOMA.MARCA,                                   /* atalho (a fonte é js/core/marca.js) */
  enderecoPublico: SOMA.MARCA.enderecoPublico,

  /* WhatsApp oficial (vazio = canal "em preparação") */
  whatsapp: { numero: SOMA.MARCA.contato.whatsapp, mensagemInicial: 'Olá! Quero conversar com o meu guia.' },

  /* Guia. 'regras' = demonstração no aparelho. 'ia' = provedor configurado em 'ia' abaixo (nenhum existe). */
  guia: { modo: 'regras', endpoint: null, tempoLimiteMs: 15000 },

  /* Inteligência artificial: nenhum provedor ativo. Chaves NUNCA ficam aqui: o app só fala com um servidor próprio
     ('endpoint'), e esse servidor escolhe o provedor. Ver docs/ARCHITECTURE.md (Intelligence). */
  ia: { ativo: false, endpoint: null, provedor: null, limiteMensagensPorDia: 30 },

  /* Apoio em situações de sofrimento ou risco. */
  apoio: [
    { nome: 'CVV', telefone: '188', descricao: 'Apoio emocional, gratuito, 24 horas por dia' },
    { nome: 'SAMU', telefone: '192', descricao: 'Emergência médica, em caso de risco imediato' }
  ],

  /* Foto principal da página de entrada (ver docs/IMAGE-MANIFEST.md). */
  imagemBoasVindas: {
    arquivo: 'assets/images/boas-vindas/soma-boas-vindas.webp',
    leve: 'assets/images/boas-vindas/soma-boas-vindas-720.webp',
    descricao: 'Mulher de cabelos grisalhos, com fones de ouvido, sorri olhando o céu ao amanhecer, no alto de uma montanha.',
    largura: 1199, altura: 1312
  },

  /* Áudios: 'base' vazio = arquivos do próprio site. Futuro: endereço de armazenamento com CDN.
     'assinatura' = servidor que entrega endereços temporários para áudio protegido (não existe). */
  midia: { base: '', assinatura: null },

  /* Planos. Nenhuma cobrança existe. 'exibirPrecos' fica false até a cobrança existir de verdade.
     A permissão real de acesso será conferida no servidor (ver docs/GROWTH.md). */
  planos: {
    exibirPrecos: false,
    cobrancaAtiva: false,
    atual: 'livre',
    lista: [
      { id: 'livre', nome: 'Livre', precos: {}, ativo: true,
        beneficios: ['Acesso gratuito permanente', 'Categorias e conteúdos selecionados', 'Experiências introdutórias', 'Compartilhar conhecimento'] },
      { id: 'premium', nome: 'Premium', ativo: false, precos: { BRL: { mensal: 9.90, anual: 69.90 } },
        beneficios: ['Acesso ampliado aos conteúdos', 'Jornadas completas', 'Funcionalidades adicionais'] },
      { id: 'avancado', nome: 'Avançado', ativo: false, precos: {},
        beneficios: ['Grupos de desenvolvimento', 'Especialistas e mentorias', 'Experiências aprofundadas', 'Comunidades de aprendizagem'] }
    ]
  },

  /* Programa de indicações (inativo). O percentual está EM ESTUDO e não foi aprovado. */
  indicacoes: {
    ativo: false,
    comissaoPercentual: 20, comissaoEmEstudo: true, recorrente: true,
    regras: ['Comissão só sobre vendas reais e valores efetivamente recebidos.', 'Nada é pago pelo simples cadastro de novos indicadores.',
      'Participar é gratuito.', 'Cancelamentos e estornos desfazem a comissão correspondente.']
  },

  /* Métricas: só contagens locais, sem dados pessoais e sem ferramenta externa. 'endpoint' null = nada sai do aparelho. */
  metricas: { ativo: true, endpoint: null },
  monitoramento: { endpoint: null },

  /* Contas. Hoje: só perfil de visitante neste aparelho. 'servidor' null = contas com telefone e senha indisponíveis.
     Nunca guardar senha no aparelho. Ver docs/SECURITY.md. */
  autenticacao: { modo: 'visitante', servidor: null, paisPadrao: '55' },

  acesso: { fase: 'validacao', premiumAtivo: false },
  demonstracao: 'soltar-os-ombros',
  apresentacaoOficial: null,

  armazenamento: { chave: 'soma', esquema: 3 }
};
