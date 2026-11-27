/* SOMA - catálogo de conteúdos. As telas leem tudo daqui: para incluir um conteúdo novo,
   acrescente um item em 'experiencias' (e, se quiser, numa jornada). Ver README.md.

   Campos de cada experiência:
   id            identificador único, usado no link #/experiencia/<id> (letras minúsculas e hífens)
   titulo        nome que aparece no app
   descricao     até duas linhas
   sobre         texto mais longo, aberto só se a pessoa quiser (opcional)
   objetivo      para que serve, em uma frase
   universo      id de um dos universos abaixo
   formato       despertar | desconectar | descobertas | experiencias | jornadas | viagens | sintonias | historias
   necessidades  ids das necessidades da página inicial
   tags          palavras para a busca e para o guia
   momentos      manha | dia | noite (para a "experiência de hoje")
   duracao       em segundos (null se ainda não existe áudio)
   audio         caminho relativo do MP3 (null = "Em preparação")
   icone         ícone da capa (nome Lucide em js/icones.js)
   capa          caminho de uma imagem (opcional; sem imagem, o app desenha a capa)
   narrador      nome de quem narra (null se não houver voz)
   transcricao   texto da narração (null se não houver)
   referencias   lista de textos
   disponivel    true quando o áudio está pronto
   classificacao ciencia | filosofia | pratica | tradicao | hipotese | sonora
   seguranca     { ambienteTranquilo, olhosFechados, atencaoExclusiva, fones, aviso }
   versoes       outras versões reais do mesmo conteúdo: [{ rotulo, narrador, audio }]
   ambientes     faixas de ambiente separadas, quando existirem: [{ rotulo, audio }]
   repetir       true para faixas que emendam o fim no começo (sons contínuos)
   creditos      autoria do áudio

   Campos acrescentados na versão 2.3 (todos opcionais; o serviço de catálogo preenche o padrão):
   areas         ids de 'areas' (área de conhecimento). Sem este campo, vale a área do universo
   pilar         id do pilar principal (null = ainda não classificado pela metodologia)
   pilares       ids dos pilares complementares
   idioma        padrão 'pt-BR'
   autor         quem escreveu o conteúdo
   direitos      situação dos direitos de uso (sem este campo, vale o texto de 'creditos')
   versao        número da versão do conteúdo (padrão 1)
   status        'publicado' | 'em-preparacao' | 'retirado' (padrão: conforme 'disponivel')
   acesso        'gratuito' | 'premium' (padrão 'gratuito'; o Premium não está ativo)
   audio         além do caminho simples, aceita um endereço https completo ou um objeto
                 { url, tipo, qualidades: [{ rotulo, url, kbps }], protegido } - ver docs/CONTENT-SCHEMA.md
   Descrição completa de todos os campos: docs/CONTENT-SCHEMA.md */
window.SOMA = window.SOMA || {};
SOMA.CATALOGO = {
  esquema: 2,          /* versão do formato deste catálogo (contrato de dados) */
  idioma: 'pt-BR',

  /* Os quatro pilares do SOMA. Sempre mostrados com a explicação simples ao lado. */
  pilares: [
    { id: 'autoconhecimento', nome: 'Autoconhecimento', explicacao: 'Conheça melhor a si mesmo.', icone: 'eye' },
    { id: 'autodescoberta', nome: 'Autodescoberta', explicacao: 'Descubra novas possibilidades.', icone: 'compass' },
    { id: 'autodesenvolvimento', nome: 'Autodesenvolvimento', explicacao: 'Aprenda e desenvolva suas habilidades.', icone: 'sprout' },
    { id: 'autotransformacao', nome: 'Autotransformação', explicacao: 'Leve suas descobertas para a vida.', icone: 'sunrise' }
  ],

  /* Áreas de conhecimento. Cada universo aponta para uma área; um conteúdo pode ter outras em 'areas'. */
  areas: [
    { id: 'filosofia', nome: 'Filosofia' },
    { id: 'historia', nome: 'História' },
    { id: 'geografia', nome: 'Geografia' },
    { id: 'ciencia', nome: 'Ciência' },
    { id: 'astronomia', nome: 'Astronomia' },
    { id: 'mente-corpo', nome: 'Mente e corpo' },
    { id: 'espiritualidade', nome: 'Espiritualidade' },
    { id: 'longevidade', nome: 'Longevidade' },
    { id: 'prosperidade', nome: 'Prosperidade' }
  ],

  universos: [
    { id: 'mente', nome: 'Minha mente', descricao: 'Como pensamos, aprendemos e criamos hábitos.', icone: 'brain', cor: '#6D6284', area: 'mente-corpo' },
    { id: 'emocoes', nome: 'Minhas emoções', descricao: 'Entender e acolher o que sentimos.', icone: 'heart', cor: '#9A5968', area: 'mente-corpo' },
    { id: 'minha-historia', nome: 'Minha história', descricao: 'Olhar para o caminho percorrido com novos olhos.', icone: 'fingerprint', cor: '#6D6284', area: 'mente-corpo' },
    { id: 'ciclos', nome: 'Meus novos ciclos', descricao: 'Recomeços, mudanças e novas fases da vida.', icone: 'sunrise', cor: '#48796C', area: 'longevidade' },
    { id: 'prosperidade', nome: 'Minha prosperidade', descricao: 'Relação com o dinheiro e educação financeira.', icone: 'sprout', cor: '#927038', area: 'prosperidade' },
    { id: 'corpo', nome: 'Meu corpo', descricao: 'Respiração, relaxamento e atenção ao corpo.', icone: 'person-standing', cor: '#48796C', area: 'mente-corpo' },
    { id: 'espiritualidade', nome: 'Minha espiritualidade', descricao: 'Silêncio, sentido e as grandes tradições.', icone: 'sparkles', cor: '#71629B', area: 'espiritualidade' },
    { id: 'universo', nome: 'O universo', descricao: 'Estrelas, planetas e as perguntas da ciência.', icone: 'orbit', cor: '#356D8A', area: 'astronomia' },
    { id: 'nossa-historia', nome: 'Nossa história', descricao: 'Povos, viagens e acontecimentos que nos formaram.', icone: 'landmark', cor: '#9A6947', area: 'historia' },
    { id: 'planeta', nome: 'Nosso planeta', descricao: 'Natureza, paisagens e os sons da Terra.', icone: 'globe', cor: '#356D8A', area: 'geografia' },
    { id: 'pensadores', nome: 'Grandes pensadores', descricao: 'Ideias que atravessaram os séculos.', icone: 'book-open', cor: '#78634F', area: 'filosofia' },
    { id: 'proximo-capitulo', nome: 'Meu próximo capítulo', descricao: 'Propósito e o que ainda quero viver.', icone: 'route', cor: '#927038', area: 'longevidade' }
  ],

  /* Necessidades: o que a pessoa procura. Um conteúdo pode atender a várias.
     Os ids antigos (acalmar, inspirar, emocoes, prosperidade, aprender, dormir) foram mantidos para não quebrar links. */
  necessidades: [
    { id: 'acalmar', nome: 'Encontrar tranquilidade', icone: 'leaf', cor: '#48796C' },
    { id: 'medo', nome: 'Lidar com o medo', icone: 'shield-check', cor: '#356D8A' },
    { id: 'raiva', nome: 'Lidar com a raiva', icone: 'flame', cor: '#9A5968' },
    { id: 'momentos-dificeis', nome: 'Superar momentos difíceis', icone: 'mountain', cor: '#6D6284' },
    { id: 'pensamentos', nome: 'Compreender meus pensamentos', icone: 'brain', cor: '#6D6284' },
    { id: 'emocoes', nome: 'Cuidar das minhas emoções', icone: 'heart', cor: '#9A5968' },
    { id: 'confianca', nome: 'Desenvolver confiança', icone: 'smile', cor: '#9A6947' },
    { id: 'proposito', nome: 'Encontrar propósito', icone: 'compass', cor: '#927038' },
    { id: 'aprender', nome: 'Aprender coisas novas', icone: 'lightbulb', cor: '#356D8A' },
    { id: 'habitos', nome: 'Melhorar hábitos', icone: 'footprints', cor: '#48796C' },
    { id: 'prosperidade', nome: 'Cultivar prosperidade', icone: 'sprout', cor: '#927038' },
    { id: 'inspirar', nome: 'Começar bem o dia', icone: 'sunrise', cor: '#9A6947' },
    { id: 'dormir', nome: 'Descansar melhor', icone: 'moon', cor: '#34445D' }
  ],

  /* Página inicial: "O que você gostaria de melhorar em sua vida?" Cada opção leva a uma necessidade.
     Se a necessidade ainda não tiver áudio, o app mostra a opção como "Em preparação". */
  intencoes: [
    { id: 'paz', frase: 'Quero ter mais paz', necessidade: 'acalmar' },
    { id: 'mente', frase: 'Quero entender minha mente', necessidade: 'pensamentos' },
    { id: 'emocoes', frase: 'Quero lidar com minhas emoções', necessidade: 'emocoes' },
    { id: 'prosperar', frase: 'Quero prosperar', necessidade: 'prosperidade' },
    { id: 'proposito', frase: 'Quero encontrar meu propósito', necessidade: 'proposito' },
    { id: 'dormir', frase: 'Quero dormir melhor', necessidade: 'dormir' },
    { id: 'aprender', frase: 'Quero aprender algo novo', necessidade: 'aprender' },
    { id: 'comecar-o-dia', frase: 'Quero começar bem o dia', necessidade: 'inspirar' }
  ],

  /* Seção "Um universo de possibilidades para você descobrir" da página inicial.
     Imagens provisórias (recortes conceituais), usadas só em tamanho pequeno. */
  destaques: [
    { titulo: 'Conheça sua mente', imagem: 'assets/images/universos/universo-mente.webp', link: '#/universo/mente' },
    { titulo: 'Desenvolva suas emoções', imagem: 'assets/images/universos/universo-emocoes.webp', link: '#/universo/emocoes' },
    { titulo: 'Explore o universo', imagem: 'assets/images/universos/universo-universo.webp', link: '#/universo/universo' },
    { titulo: 'Aprenda com os sábios', imagem: 'assets/images/universos/universo-sabios.webp', link: '#/universo/pensadores' },
    { titulo: 'Cultive prosperidade', imagem: 'assets/images/universos/universo-prosperidade.webp', link: '#/universo/prosperidade' },
    { titulo: 'Encontre tranquilidade', imagem: 'assets/images/universos/universo-tranquilidade.webp', link: '#/necessidade/acalmar' }
  ],

  /* Capas editoriais de reserva: para jornadas sem capa própria e para a experiência de demonstração. */
  capasPadrao: { jornada: 'assets/images/capas/capa-jornada.webp', audio: 'assets/images/capas/capa-audio.webp' },

  formatos: {
    despertar: { nome: 'Despertar', descricao: 'Experiências para a manhã' },
    desconectar: { nome: 'Desconectar', descricao: 'Experiências para a noite' },
    descobertas: { nome: 'Descobertas', descricao: 'Aprender e conhecer' },
    experiencias: { nome: 'Experiências', descricao: 'Práticas de autoconhecimento' },
    jornadas: { nome: 'Jornadas', descricao: 'Sequências organizadas' },
    viagens: { nome: 'Viagens', descricao: 'Aprendizagem imersiva' },
    sintonias: { nome: 'Sintonias', descricao: 'Músicas e paisagens sonoras' },
    historias: { nome: 'Histórias', descricao: 'Narrativas que inspiram' }
  },

  classificacoes: {
    ciencia: 'Ciência e conhecimento',
    filosofia: 'Filosofia',
    pratica: 'Prática de desenvolvimento',
    tradicao: 'Tradição cultural ou espiritual',
    hipotese: 'Exploração de hipóteses e perspectivas',
    sonora: 'Música e paisagem sonora'
  },

  experiencias: [
    /* ---------------- com áudio real ---------------- */
    {
      id: 'soltar-os-ombros', titulo: 'Soltar os ombros',
      descricao: 'Tambor que desacelera aos poucos e água corrente. Respire junto com o ritmo.',
      sobre: 'Composição original do SOMA. O tambor começa rápido, a 84 batidas por minuto, e desacelera até 54. A harmonia sai do tom menor e termina no maior, com uma flauta. Esta é a versão só com música; a versão narrada está em preparação.',
      objetivo: 'Desacelerar o corpo junto com a música.',
      universo: 'corpo', formato: 'sintonias', necessidades: ['acalmar', 'emocoes'],
      tags: ['estresse', 'ombros', 'tensão', 'respirar', 'tambor', 'água', 'calma', 'relaxar', 'preocupação', 'ansiedade'],
      momentos: ['dia'], duracao: 167, audio: 'audio/soltar-os-ombros-musica.mp3', icone: 'person-standing',
      narrador: null, transcricao: null, referencias: [], disponivel: true, classificacao: 'sonora',
      seguranca: { ambienteTranquilo: true, fones: true }, versoes: [], ambientes: [], repetir: false,
      creditos: 'Composição e produção: SOMA, por síntese digital. Sem gravações de terceiros.'
    },
    {
      id: 'tambor-do-coracao', titulo: 'Tambor do coração',
      descricao: 'Percussão suave, a 60 batidas por minuto, sobre um som grave e contínuo.',
      sobre: 'Um tambor grave que bate como um coração em repouso: uma batida forte e outra mais leve logo depois. A faixa emenda o fim no começo, para você ouvir pelo tempo que quiser.',
      objetivo: 'Respirar no ritmo do tambor.',
      universo: 'corpo', formato: 'sintonias', necessidades: ['acalmar'],
      tags: ['tambor', 'coração', 'ritmo', 'percussão', 'respirar', 'calma', 'xamânico'],
      momentos: ['dia', 'noite'], duracao: 180, audio: 'audio/tambor-do-coracao.mp3', icone: 'drum',
      narrador: null, transcricao: null, referencias: [], disponivel: true, classificacao: 'sonora',
      seguranca: { fones: true }, versoes: [], ambientes: [], repetir: true,
      creditos: 'Composição e produção: SOMA, por síntese digital.'
    },
    {
      id: 'floresta-ao-amanhecer', titulo: 'Floresta ao amanhecer',
      descricao: 'Brisa nas folhas e pássaros despertando. Para começar o dia com leveza.',
      sobre: 'Paisagem sonora criada pelo SOMA: vento suave entre as árvores e cantos de pássaros vindos de lugares diferentes. Repete sem emenda, pelo tempo que você quiser.',
      objetivo: 'Começar o dia com calma.',
      universo: 'planeta', formato: 'sintonias', necessidades: ['inspirar', 'acalmar'],
      tags: ['floresta', 'pássaros', 'manhã', 'natureza', 'amanhecer', 'despertar', 'mata'],
      momentos: ['manha'], duracao: 180, audio: 'audio/floresta-ao-amanhecer.mp3', icone: 'trees',
      narrador: null, transcricao: null, referencias: [], disponivel: true, classificacao: 'sonora',
      seguranca: {}, versoes: [], ambientes: [], repetir: true,
      creditos: 'Paisagem sonora sintetizada pelo SOMA. Sem gravações de terceiros.'
    },
    {
      id: 'preludio-em-do-maior', titulo: 'Prelúdio em dó maior, em ritmo lento',
      descricao: 'Arranjo livre e lento, inspirado na obra de Johann Sebastian Bach. Uma nota de cada vez.',
      sobre: 'Arranjo feito pelo SOMA a partir dos primeiros compassos do Prelúdio em dó maior, de Bach, tocados bem devagar, com som de cordas dedilhadas.',
      objetivo: 'Um fundo sereno para pensar, ler ou descansar.',
      universo: 'mente', formato: 'sintonias', necessidades: ['inspirar', 'acalmar', 'aprender'],
      tags: ['bach', 'música clássica', 'piano', 'concentração', 'foco', 'leitura', 'estudo'],
      momentos: ['dia'], duracao: 177, audio: 'audio/preludio-em-do-maior.mp3', icone: 'music',
      narrador: null, transcricao: null,
      referencias: ['Johann Sebastian Bach (1685-1750). Prelúdio em dó maior, BWV 846, do Cravo Bem Temperado, livro I. Obra em domínio público.'],
      disponivel: true, classificacao: 'sonora', seguranca: {}, versoes: [], ambientes: [], repetir: true,
      creditos: 'Arranjo e produção: SOMA, por síntese digital.'
    },
    {
      id: 'cachoeira', titulo: 'Cachoeira',
      descricao: 'Água caindo sem parar. Um som uniforme que encobre os ruídos em volta.',
      sobre: 'Som contínuo de queda d’água, com um grave profundo. Por ser uniforme, ajuda a encobrir barulhos do ambiente.',
      objetivo: 'Criar um ambiente sonoro estável.',
      universo: 'planeta', formato: 'sintonias', necessidades: ['acalmar', 'aprender'],
      tags: ['cachoeira', 'água', 'natureza', 'concentração', 'ruído', 'foco'],
      momentos: ['dia'], duracao: 180, audio: 'audio/cachoeira.mp3', icone: 'droplets',
      narrador: null, transcricao: null, referencias: [], disponivel: true, classificacao: 'sonora',
      seguranca: {}, versoes: [], ambientes: [], repetir: true,
      creditos: 'Paisagem sonora sintetizada pelo SOMA.'
    },
    {
      id: 'oceano-ao-entardecer', titulo: 'Oceano ao entardecer',
      descricao: 'Ondas que chegam e recuam devagar, em média uma a cada dez segundos.',
      sobre: 'Ondas longas, com a espuma chegando logo depois. O ritmo lento combina com uma respiração tranquila.',
      objetivo: 'Desacelerar no fim do dia.',
      universo: 'planeta', formato: 'sintonias', necessidades: ['acalmar', 'dormir'],
      tags: ['mar', 'oceano', 'ondas', 'praia', 'natureza', 'tarde', 'relaxar'],
      momentos: ['dia', 'noite'], duracao: 180, audio: 'audio/oceano-ao-entardecer.mp3', icone: 'waves',
      narrador: null, transcricao: null, referencias: [], disponivel: true, classificacao: 'sonora',
      seguranca: {}, versoes: [], ambientes: [], repetir: true,
      creditos: 'Paisagem sonora sintetizada pelo SOMA.'
    },
    {
      id: 'chuva-serena', titulo: 'Chuva serena',
      descricao: 'Chuva constante, com gotas por perto e sem trovões. Para descansar ou adormecer.',
      sobre: 'Chuva contínua, com gotas próximas e chuva ao longe. Use o temporizador para que o som pare sozinho.',
      objetivo: 'Descansar e adormecer.',
      universo: 'planeta', formato: 'sintonias', necessidades: ['dormir', 'acalmar'],
      tags: ['chuva', 'dormir', 'sono', 'insônia', 'noite', 'natureza', 'relaxar'],
      momentos: ['noite'], duracao: 180, audio: 'audio/chuva-serena.mp3', icone: 'cloud-rain',
      narrador: null, transcricao: null, referencias: [], disponivel: true, classificacao: 'sonora',
      seguranca: {}, versoes: [], ambientes: [], repetir: true,
      creditos: 'Paisagem sonora sintetizada pelo SOMA.'
    },
    {
      id: 'ceu-estrelado', titulo: 'Céu estrelado',
      descricao: 'Acordes amplos e lentos, com brilhos de vez em quando. Para desacelerar à noite.',
      sobre: 'Paisagem sonora espacial: acordes que se cruzam devagar e pequenos brilhos, como estrelas aparecendo.',
      objetivo: 'Desligar o dia antes de dormir.',
      universo: 'universo', formato: 'sintonias', necessidades: ['dormir', 'acalmar'],
      tags: ['céu', 'estrelas', 'noite', 'espaço', 'universo', 'dormir', 'sono'],
      momentos: ['noite'], duracao: 180, audio: 'audio/ceu-estrelado.mp3', icone: 'moon-star',
      narrador: null, transcricao: null, referencias: [], disponivel: true, classificacao: 'sonora',
      seguranca: {}, versoes: [], ambientes: [], repetir: true,
      creditos: 'Composição e produção: SOMA, por síntese digital.'
    },

    /* ---------------- em preparação (sem áudio ainda) ---------------- */
    { id: 'marco-aurelio', titulo: 'Marco Aurélio e a arte de manter a calma', descricao: 'O imperador que escrevia para si mesmo sobre serenidade diante das dificuldades.',
      universo: 'pensadores', formato: 'descobertas', necessidades: ['aprender', 'emocoes', 'momentos-dificeis'], areas: ['filosofia'], tags: ['filosofia', 'estoicismo', 'marco aurélio', 'serenidade', 'calma'],
      icone: 'book-open', classificacao: 'filosofia', disponivel: false },
    { id: 'como-a-mente-forma-habitos', titulo: 'Como a mente forma hábitos', descricao: 'Por que repetimos o que já conhecemos, e como um hábito novo se forma.',
      universo: 'mente', formato: 'descobertas', necessidades: ['aprender', 'pensamentos', 'habitos'], areas: ['ciencia', 'mente-corpo'], tags: ['mente', 'hábitos', 'cérebro', 'neurociência', 'conhecer a mente'],
      icone: 'brain', classificacao: 'ciencia', disponivel: false },
    { id: 'o-que-as-emocoes-dizem', titulo: 'O que as emoções querem nos dizer', descricao: 'Uma prática para reconhecer uma emoção no corpo antes de reagir a ela.',
      universo: 'emocoes', formato: 'experiencias', necessidades: ['emocoes', 'raiva'], tags: ['emoções', 'raiva', 'tristeza', 'impulso', 'sentimentos'],
      icone: 'heart', classificacao: 'pratica', disponivel: false },
    { id: 'despertar-com-gratidao', titulo: 'Despertar com gratidão', descricao: 'Cinco minutos para começar a manhã notando o que já é bom.',
      universo: 'emocoes', formato: 'despertar', necessidades: ['inspirar', 'emocoes'], tags: ['gratidão', 'manhã', 'despertar', 'alegria'],
      icone: 'sunrise', classificacao: 'pratica', disponivel: false },
    { id: 'minha-historia-ate-aqui', titulo: 'A minha história até aqui', descricao: 'Revisitar escolhas e aprendizados com um olhar gentil.',
      universo: 'minha-historia', formato: 'experiencias', necessidades: ['emocoes'], tags: ['história de vida', 'memórias', 'autoconhecimento'],
      icone: 'fingerprint', classificacao: 'pratica', disponivel: false },
    { id: 'recomecar-depois-dos-50', titulo: 'Recomeçar depois dos 50', descricao: 'Histórias de pessoas que mudaram de rumo e o que aprenderam.',
      universo: 'ciclos', formato: 'historias', necessidades: ['inspirar'], tags: ['recomeço', 'aposentadoria', 'mudança', 'novos ciclos', 'histórias'],
      icone: 'sunrise', classificacao: 'pratica', disponivel: false },
    { id: 'minha-relacao-com-dinheiro', titulo: 'A minha relação com o dinheiro', descricao: 'Perceber as crenças sobre dinheiro que trazemos da família e da vida.',
      universo: 'prosperidade', formato: 'experiencias', necessidades: ['prosperidade'], tags: ['dinheiro', 'crenças', 'prosperidade', 'abundância', 'riqueza'],
      icone: 'sprout', classificacao: 'pratica', disponivel: false },
    { id: 'organizar-o-dinheiro-do-mes', titulo: 'Organizar o dinheiro do mês, passo a passo', descricao: 'Educação financeira básica: entradas, saídas e reserva. Sem recomendação individual.',
      universo: 'prosperidade', formato: 'descobertas', necessidades: ['prosperidade', 'aprender'], tags: ['dinheiro', 'orçamento', 'finanças', 'organização', 'educação financeira'],
      icone: 'sprout', classificacao: 'ciencia', disponivel: false },
    { id: 'silencio-nas-tradicoes', titulo: 'O silêncio nas grandes tradições', descricao: 'Como diferentes culturas usaram o silêncio para buscar sentido.',
      universo: 'espiritualidade', formato: 'descobertas', necessidades: ['acalmar', 'aprender'], tags: ['espiritualidade', 'silêncio', 'contemplação', 'tradições'],
      icone: 'sparkles', classificacao: 'tradicao', disponivel: false },
    { id: 'viagem-pelo-sistema-solar', titulo: 'Uma viagem pelo Sistema Solar', descricao: 'Do Sol a Netuno, planeta por planeta, como se estivéssemos lá.',
      universo: 'universo', formato: 'viagens', necessidades: ['aprender'], areas: ['astronomia', 'ciencia'], tags: ['astronomia', 'planetas', 'sistema solar', 'universo', 'ciência', 'espaço'],
      icone: 'orbit', classificacao: 'ciencia', disponivel: false },
    { id: 'as-grandes-navegacoes', titulo: 'As grandes navegações', descricao: 'Os navegadores que cruzaram oceanos sem mapas e mudaram o mundo.',
      universo: 'nossa-historia', formato: 'viagens', necessidades: ['aprender'], tags: ['história', 'navegações', 'descobrimentos', 'oceanos'],
      icone: 'landmark', classificacao: 'ciencia', disponivel: false },
    { id: 'os-grandes-rios-do-brasil', titulo: 'Os grandes rios do Brasil', descricao: 'Uma viagem pelo Amazonas, São Francisco e Paraná.',
      universo: 'planeta', formato: 'viagens', necessidades: ['aprender'], tags: ['geografia', 'rios', 'brasil', 'natureza', 'amazonas'],
      icone: 'globe', classificacao: 'ciencia', disponivel: false },
    { id: 'o-que-eu-quero-viver', titulo: 'O que eu quero viver daqui em diante', descricao: 'Uma conversa guiada sobre propósito e próximos passos.',
      universo: 'proximo-capitulo', formato: 'experiencias', necessidades: ['proposito', 'inspirar'], tags: ['propósito', 'sonhos', 'futuro', 'próximo capítulo'],
      icone: 'route', classificacao: 'pratica', disponivel: false }
  ],

  jornadas: [
    {
      id: 'primeiros-passos', nome: 'Primeiros passos no SOMA',
      descricao: 'Cinco experiências sonoras para conhecer o aplicativo e descobrir o que acalma você.',
      objetivo: 'Experimentar os sons do SOMA, um por dia ou no seu ritmo.',
      categoria: 'corpo', icone: 'route', capa: null, disponivel: true,
      experiencias: ['soltar-os-ombros', 'tambor-do-coracao', 'floresta-ao-amanhecer', 'preludio-em-do-maior', 'ceu-estrelado']
    },
    { id: 'sete-manhas', nome: 'Sete manhãs de despertar', descricao: 'Uma experiência curta por manhã para começar o dia com intenção.',
      categoria: 'emocoes', icone: 'sunrise', disponivel: false, planejadas: 7, experiencias: [] },
    { id: 'conversas-com-pensadores', nome: 'Conversas com grandes pensadores', descricao: 'Catorze encontros com ideias de filósofos de diferentes épocas.',
      categoria: 'pensadores', icone: 'book-open', disponivel: false, planejadas: 14, experiencias: [] },
    { id: 'relacao-com-dinheiro', nome: 'Minha relação com o dinheiro', descricao: 'Vinte e uma experiências sobre crenças, organização e escolhas.',
      categoria: 'prosperidade', icone: 'sprout', disponivel: false, planejadas: 21, experiencias: [] }
  ]
};
