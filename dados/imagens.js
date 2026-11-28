/* Imagens - registro único de todas as imagens de assunto do app.
   Cada item diz o que a imagem precisa mostrar ('mostrar'), o texto alternativo ('alt') e, quando já existe, o arquivo.
   Imagens novas: coloque o original em assets/images/originais/<id>.png (ou .jpg/.webp) e rode
   "node ferramentas/imagens.js": ele cria as versões WebP (960 e 480 px) e atualiza dados/imagens-disponiveis.js.
   Sem arquivo, o app mostra um cartão provisório com a cor e o ícone do assunto (nunca uma figura inventada).
   Direção de arte e as instruções para gerar cada imagem: docs/IMAGE-MANIFEST.md. */
window.SOMA = window.SOMA || {};
SOMA.IMAGENS = {
  /* ---------------- entrada ---------------- */
  'boas-vindas': { mostrar: 'Homem e mulher entre 55 e 65 anos, com fones de ouvido, sorrindo com curiosidade e alegria, ao ar livre, em luz natural de fim de tarde; ambiente bonito e acolhedor', alt: 'Um homem e uma mulher maduros, com fones de ouvido, sorriem ao ar livre.', formato: '4:5',
    arquivo: 'assets/images/boas-vindas/boas-vindas-casal.webp', largura: 872, altura: 412, provisoria: true, origem: 'recorte do mockup SOMA Cinematic (ChatGPT), sem ampliação',
    altProvisorio: 'Um homem e uma mulher de cabelos grisalhos, com fones de ouvido, sorriem olhando para o alto, com o planeta Terra ao fundo.' },
  'banner-inicio': { mostrar: 'Pessoa de perfil com fones de ouvido, o cérebro iluminado e o planeta Terra ao fundo; luz dourada e azul (banner do universo Conheça-se)', alt: 'Mulher de perfil, com fones, o cérebro iluminado e o planeta Terra ao fundo.', formato: '16:9',
    arquivo: 'assets/images/banners/banner-inicio.webp', largura: 927, altura: 415, provisoria: true, origem: 'recorte do mockup SOMA Cinematic (ChatGPT), sem ampliação' },
  'radio': { mostrar: 'Aparelho de rádio de mesa, bonito e facilmente reconhecível, sobre uma mesa de madeira, com luz quente', alt: 'Um rádio de mesa sobre uma mesa de madeira.' },
  'mundo-interior': { mostrar: 'Pessoa adulta de perfil, com fones de ouvido; dentro da cabeça, o cérebro em representação anatômica educativa e suave; um coração vermelho discreto no peito', alt: 'Mulher de perfil, com fones, o cérebro iluminado.',
    arquivo: 'assets/images/universos/mundo-interior.webp', largura: 655, altura: 415, provisoria: true, origem: 'recorte do mockup SOMA Cinematic (ChatGPT), sem ampliação' },
  'mundo-exterior': { mostrar: 'Planeta Terra visto do espaço, com os continentes nítidos (América do Sul e África visíveis), iluminado pelo sol', alt: 'Coliseu, Torre Eiffel e pirâmides reunidos numa paisagem.',
    arquivo: 'assets/images/universos/mundo-exterior.webp', largura: 345, altura: 142, provisoria: true, origem: 'recorte do mockup SOMA Cinematic (ChatGPT), sem ampliação' },

  /* ---------------- Conheça-se ---------------- */
  'cat-mente': { mostrar: 'Pessoa de perfil com fones de ouvido e o cérebro visível em representação anatômica educativa', alt: 'Cabeça de perfil com o cérebro iluminado.', arquivo: 'assets/images/categorias/mente.webp', largura: 205, altura: 114, provisoria: true, origem: 'recorte do mockup SOMA Cinematic (ChatGPT), sem ampliação' },
  'cat-emocoes': { mostrar: 'Coração vermelho, vibrante e expressivo, fácil de reconhecer', alt: 'Mãos segurando um coração vermelho brilhante.', arquivo: 'assets/images/categorias/emocoes.webp', largura: 205, altura: 114, provisoria: true, origem: 'recorte do mockup SOMA Cinematic (ChatGPT), sem ampliação' },
  'cat-cerebro': { mostrar: 'Modelo anatômico do cérebro humano, colorido por regiões, em fundo limpo', alt: 'Modelo do cérebro humano.' },
  'cat-corpo': { mostrar: 'Corpo humano adulto em representação clara, de pé, em postura tranquila', alt: 'Corpo humano adulto de pé.' },
  'cat-pensamentos': { mostrar: 'Pessoa madura olhando pela janela, pensativa, com luz suave', alt: 'Pessoa pensativa olhando pela janela.' },
  'cat-comportamentos': { mostrar: 'Pessoas adultas em situações do dia a dia, conversando e reagindo', alt: 'Pessoas conversando no dia a dia.' },
  'cat-habitos': { mostrar: 'Trilha bem marcada num gramado, de tanto ser percorrida, com uma pessoa caminhando', alt: 'Pessoa caminhando por uma trilha marcada no gramado.' },
  'cat-valores': { mostrar: 'Bússola antiga na palma de uma mão adulta', alt: 'Uma bússola na palma da mão.' },
  'cat-medos': { mostrar: 'Pessoa diante de uma ponte de madeira sobre um vale, prestes a atravessar', alt: 'Pessoa diante de uma ponte, prestes a atravessar.' },
  'cat-crencas': { mostrar: 'Mãos adultas segurando uma chave antiga', alt: 'Mãos segurando uma chave antiga.' },
  'cat-talentos': { mostrar: 'Mãos maduras fazendo artesanato, tocando violão ou pintando', alt: 'Mãos maduras criando um trabalho manual.' },
  'cat-identidade': { mostrar: 'Álbum de fotografias antigas de família nas mãos de uma pessoa madura', alt: 'Pessoa folheando um álbum de fotos de família.' },
  'cat-relacionamentos': { mostrar: 'Família de várias gerações reunida à mesa, conversando e sorrindo', alt: 'Família reunida à mesa, sorrindo.' },
  'cat-saude': { mostrar: 'Homem e mulher maduros, saudáveis, caminhando ou se alongando ao ar livre', alt: 'Tênis de corrida em movimento ao pôr do sol.', arquivo: 'assets/images/categorias/saude.webp', largura: 205, altura: 114, provisoria: true, origem: 'recorte do mockup SOMA Cinematic (ChatGPT), sem ampliação' },
  'cat-sono': { mostrar: 'Pessoa adulta dormindo tranquila em quarto em penumbra, luz suave', alt: 'Pessoa dormindo tranquila.' },
  'cat-consciencia': { mostrar: 'Pessoa sentada na varanda observando o nascer do sol, em silêncio', alt: 'Pessoa observando o nascer do sol.' },
  'cat-proposito': { mostrar: 'Caminho de terra que segue em direção ao horizonte, com uma pessoa caminhando', alt: 'Pessoa caminhando em direção ao horizonte.' },
  'cat-prosperidade': { mostrar: 'Pomar carregado de frutas, com mãos colhendo', alt: 'Mãos colhendo frutas num pomar.' },
  'cat-desenvolvimento': { mostrar: 'Muda de planta crescendo, em sequência, da semente à árvore', alt: 'Uma planta crescendo.' },

  /* ---------------- Descubra o mundo ---------------- */
  'cat-historia': { mostrar: 'Pirâmides do Egito ao entardecer', alt: 'As pirâmides do Egito.' },
  'cat-geografia': { mostrar: 'Globo terrestre com os continentes visíveis, ou um grande rio visto do alto', alt: 'O planeta Terra visto do espaço.', arquivo: 'assets/images/categorias/mundo.webp', largura: 214, altura: 114, provisoria: true, origem: 'recorte do mockup SOMA Cinematic (ChatGPT), sem ampliação' },
  'cat-paises-culturas': { mostrar: 'Mosaico simples de três paisagens culturais reconhecíveis (por exemplo, templo japonês, mercado africano, cidade histórica brasileira)', alt: 'Paisagens de diferentes países.' },
  'cat-filosofia': { mostrar: 'Estátua clássica de um pensador antigo', alt: 'Estátua de um filósofo antigo.',
    arquivo: 'assets/images/universos/universo-sabios.webp', largura: 640, altura: 360, provisoria: true },
  'cat-matematica': { mostrar: 'Calculadora, lápis e um caderno com contas simples', alt: 'Calculadora e caderno com contas.' },
  'cat-ciencia': { mostrar: 'Microscópio em um laboratório iluminado', alt: 'Um microscópio no laboratório.' },
  'cat-astronomia': { mostrar: 'Planetas e estrelas do sistema solar', alt: 'Galáxia e estrelas no céu.',
    arquivo: 'assets/images/universos/universo-universo.webp', largura: 640, altura: 360, provisoria: true },
  'cat-tecnologia': { mostrar: 'Computador portátil e celular sobre a mesa, com componentes eletrônicos', alt: 'Computador e celular sobre a mesa.' },
  'cat-culinaria': { mostrar: 'Bolo de chocolate apetitoso sobre a mesa da cozinha, com panelas ao fundo', alt: 'Prato colorido de comida, apetitoso.', arquivo: 'assets/images/categorias/culinaria.webp', largura: 205, altura: 114, provisoria: true, origem: 'recorte do mockup SOMA Cinematic (ChatGPT), sem ampliação' },
  'cat-nutricao': { mostrar: 'Prato colorido com frutas, verduras, arroz e feijão', alt: 'Prato com alimentos saudáveis.' },
  'cat-dinheiro': { mostrar: 'Notas e moedas de real sobre uma mesa (sem dados pessoais)', alt: 'Pilhas de moedas douradas.', arquivo: 'assets/images/categorias/dinheiro.webp', largura: 205, altura: 114, provisoria: true, origem: 'recorte do mockup SOMA Cinematic (ChatGPT), sem ampliação' },
  'cat-empreendedorismo': { mostrar: 'Pessoa madura atendendo no balcão do próprio pequeno negócio', alt: 'Pessoa atendendo no próprio negócio.' },
  'cat-agricultura': { mostrar: 'Agricultor em plantação verde, com alimentos colhidos', alt: 'Agricultor na plantação.' },
  'cat-natureza': { mostrar: 'Floresta com rio e luz do sol', alt: 'Lago e montanhas à noite, sob a lua.',
    arquivo: 'assets/images/universos/universo-tranquilidade.webp', largura: 640, altura: 360, provisoria: true },
  'cat-espiritualidade': { mostrar: 'Pessoa em silêncio contemplando uma paisagem ao amanhecer, sem símbolo religioso específico', alt: 'Pessoa em contemplação ao amanhecer.' },
  'cat-sabedorias-ancestrais': { mostrar: 'Mãos idosas ensinando um ofício tradicional a mãos jovens', alt: 'Mãos idosas ensinando um ofício.' },
  'cat-literatura': { mostrar: 'Livros abertos e empilhados sobre uma mesa, com óculos de leitura', alt: 'Livros abertos e óculos sobre a mesa.' },
  'cat-conhecimentos-praticos': { mostrar: 'Mãos usando ferramentas simples em casa', alt: 'Mãos usando ferramentas em casa.' },

  'cat-sons-para-relaxar': { mostrar: 'Paisagem de floresta com riacho ao amanhecer, névoa suave, sensação de calma', alt: 'Floresta com riacho ao amanhecer.' },
  'jornada-primeiros-passos': { mostrar: 'Capa 2:3: pessoa madura com fones, de olhos fechados, sentada à beira de um lago ao amanhecer', alt: 'Pessoa com fones à beira de um lago ao amanhecer.', formato: '2:3' },
  'jornada-nova-descoberta': { mostrar: 'Capa 2:3: retrato de uma pessoa madura olhando para o próprio reflexo na água, luz dourada', alt: 'Pessoa olhando o próprio reflexo na água.', formato: '2:3' },

  /* ---------------- Meu Manual ---------------- */
  'manual-mente': { mostrar: 'Igual a cat-mente, em enquadramento mais próximo', alt: 'Cérebro, representando a mente.', mesmaDe: 'cat-mente' },
  'manual-emocoes': { mostrar: 'Coração vermelho', alt: 'Um coração vermelho.', mesmaDe: 'cat-emocoes' },
  'manual-corpo': { mostrar: 'Corpo humano adulto', alt: 'Corpo humano adulto.', mesmaDe: 'cat-corpo' },
  'manual-pensamentos': { mostrar: 'Pessoa refletindo', alt: 'Pessoa pensativa.', mesmaDe: 'cat-pensamentos' },
  'manual-crencas': { mostrar: 'Pessoa refletindo diante do espelho', alt: 'Pessoa diante do espelho.', mesmaDe: 'cat-crencas' },
  'manual-padroes': { mostrar: 'Ondas do mar se repetindo na areia', alt: 'Ondas se repetindo na areia.' },
  'manual-habitos': { mostrar: 'Trilha marcada no gramado', alt: 'Trilha marcada no gramado.', mesmaDe: 'cat-habitos' },
  'manual-valores': { mostrar: 'Bússola na mão', alt: 'Uma bússola.', mesmaDe: 'cat-valores' },
  'manual-relacoes': { mostrar: 'Duas mãos se segurando com carinho', alt: 'Duas mãos se segurando.' },
  'manual-medos': { mostrar: 'Ponte sobre o vale', alt: 'Uma ponte sobre o vale.', mesmaDe: 'cat-medos' },
  'manual-talentos': { mostrar: 'Mãos criando', alt: 'Mãos criando um trabalho manual.', mesmaDe: 'cat-talentos' },
  'manual-proposito': { mostrar: 'Caminho rumo ao horizonte', alt: 'Caminho rumo ao horizonte.', mesmaDe: 'cat-proposito' },
  'manual-descobertas': { mostrar: 'Caderno aberto com caneta, ao lado de uma xícara, em luz da manhã', alt: 'Caderno aberto e caneta sobre a mesa.' }
};
