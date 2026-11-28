# Manifesto de imagens

GERADO por `node ferramentas/imagens.js` em 2026-11-28. Não editar à mão: as descrições ficam em `dados/imagens.js`.

**Situação:** 58 imagens previstas · 0 prontas · 13 provisórias · 45 faltando.

Enquanto uma imagem falta, o app mostra um estado provisório discreto (degradê na cor do assunto, sem desenho). Isso não substitui a foto: o princípio do produto é que a pessoa reconheça o assunto pela imagem antes de ler o título.

## Direção de arte (vale para todas)

- **Fotorrealismo cinematográfico premium** (direção oficial SOMA Cinematic Experience): iluminação dramática, cores vibrantes com saturação controlada, contraste profundo, composição emocional e elementos imediatamente reconhecíveis.
- UM assunto principal evidente: a pessoa reconhece o assunto sem ler. O óbvio precisa ser mostrado (emoções = coração vermelho; dinheiro = dinheiro; culinária = comida apetitosa).
- Sem figurinhas, emojis, desenhos infantis, texto escrito na imagem, logotipos ou marcas.
- Pessoas adultas e maduras (50+) quando houver pessoas, de diferentes origens, com dignidade.
- Proporções: assuntos 4:3; banners e universos 16:9 (no computador o banner usa cerca de 2,4:1, com o assunto à direita); capas de experiências e jornadas 2:3; entrada 4:5 no celular e 16:9 no computador. Mínimo 1600 px no lado maior.
- Só imagens próprias, geradas por ferramenta autorizada para uso comercial ou licenciadas; registrar a origem em CREDITOS.md.

## Como gerar (por exemplo, no ChatGPT)

Para cada linha abaixo: "Crie uma fotografia realista, formato <formato>, para um aplicativo de conhecimento para adultos: <o que mostrar>. Luz natural, cores vibrantes, um único assunto principal, sem texto, sem logotipo." Salve com o nome do id (por exemplo `cat-culinaria.png`) em `assets/images/originais/` e rode `node ferramentas/imagens.js`.

| id | Situação | Formato | O que mostrar | Texto alternativo |
|---|---|---|---|---|
| `boas-vindas` | Provisória | 4:5 | Homem e mulher entre 55 e 65 anos, com fones de ouvido, sorrindo com curiosidade e alegria, ao ar livre, em luz natural de fim de tarde; ambiente bonito e acolhedor | Um homem e uma mulher maduros, com fones de ouvido, sorriem ao ar livre. |
| `banner-inicio` | Provisória | 16:9 | Pessoa de perfil com fones de ouvido, o cérebro iluminado e o planeta Terra ao fundo; luz dourada e azul (banner do universo Conheça-se) | Mulher de perfil, com fones, o cérebro iluminado e o planeta Terra ao fundo. |
| `radio` | Falta | 4:3 | Aparelho de rádio de mesa, bonito e facilmente reconhecível, sobre uma mesa de madeira, com luz quente | Um rádio de mesa sobre uma mesa de madeira. |
| `mundo-interior` | Provisória | 16:9 | Pessoa adulta de perfil, com fones de ouvido; dentro da cabeça, o cérebro em representação anatômica educativa e suave; um coração vermelho discreto no peito | Mulher de perfil, com fones, o cérebro iluminado. |
| `mundo-exterior` | Provisória | 16:9 | Planeta Terra visto do espaço, com os continentes nítidos (América do Sul e África visíveis), iluminado pelo sol | Coliseu, Torre Eiffel e pirâmides reunidos numa paisagem. |
| `cat-mente` | Provisória | 4:3 | Pessoa de perfil com fones de ouvido e o cérebro visível em representação anatômica educativa | Cabeça de perfil com o cérebro iluminado. |
| `cat-emocoes` | Provisória | 4:3 | Coração vermelho, vibrante e expressivo, fácil de reconhecer | Mãos segurando um coração vermelho brilhante. |
| `cat-cerebro` | Falta | 4:3 | Modelo anatômico do cérebro humano, colorido por regiões, em fundo limpo | Modelo do cérebro humano. |
| `cat-corpo` | Falta | 4:3 | Corpo humano adulto em representação clara, de pé, em postura tranquila | Corpo humano adulto de pé. |
| `cat-pensamentos` | Falta | 4:3 | Pessoa madura olhando pela janela, pensativa, com luz suave | Pessoa pensativa olhando pela janela. |
| `cat-comportamentos` | Falta | 4:3 | Pessoas adultas em situações do dia a dia, conversando e reagindo | Pessoas conversando no dia a dia. |
| `cat-habitos` | Falta | 4:3 | Trilha bem marcada num gramado, de tanto ser percorrida, com uma pessoa caminhando | Pessoa caminhando por uma trilha marcada no gramado. |
| `cat-valores` | Falta | 4:3 | Bússola antiga na palma de uma mão adulta | Uma bússola na palma da mão. |
| `cat-medos` | Falta | 4:3 | Pessoa diante de uma ponte de madeira sobre um vale, prestes a atravessar | Pessoa diante de uma ponte, prestes a atravessar. |
| `cat-crencas` | Falta | 4:3 | Mãos adultas segurando uma chave antiga | Mãos segurando uma chave antiga. |
| `cat-talentos` | Falta | 4:3 | Mãos maduras fazendo artesanato, tocando violão ou pintando | Mãos maduras criando um trabalho manual. |
| `cat-identidade` | Falta | 4:3 | Álbum de fotografias antigas de família nas mãos de uma pessoa madura | Pessoa folheando um álbum de fotos de família. |
| `cat-relacionamentos` | Falta | 4:3 | Família de várias gerações reunida à mesa, conversando e sorrindo | Família reunida à mesa, sorrindo. |
| `cat-saude` | Provisória | 4:3 | Homem e mulher maduros, saudáveis, caminhando ou se alongando ao ar livre | Tênis de corrida em movimento ao pôr do sol. |
| `cat-sono` | Falta | 4:3 | Pessoa adulta dormindo tranquila em quarto em penumbra, luz suave | Pessoa dormindo tranquila. |
| `cat-consciencia` | Falta | 4:3 | Pessoa sentada na varanda observando o nascer do sol, em silêncio | Pessoa observando o nascer do sol. |
| `cat-proposito` | Falta | 4:3 | Caminho de terra que segue em direção ao horizonte, com uma pessoa caminhando | Pessoa caminhando em direção ao horizonte. |
| `cat-prosperidade` | Falta | 4:3 | Pomar carregado de frutas, com mãos colhendo | Mãos colhendo frutas num pomar. |
| `cat-desenvolvimento` | Falta | 4:3 | Muda de planta crescendo, em sequência, da semente à árvore | Uma planta crescendo. |
| `cat-historia` | Falta | 4:3 | Pirâmides do Egito ao entardecer | As pirâmides do Egito. |
| `cat-geografia` | Provisória | 4:3 | Globo terrestre com os continentes visíveis, ou um grande rio visto do alto | O planeta Terra visto do espaço. |
| `cat-paises-culturas` | Falta | 4:3 | Mosaico simples de três paisagens culturais reconhecíveis (por exemplo, templo japonês, mercado africano, cidade histórica brasileira) | Paisagens de diferentes países. |
| `cat-filosofia` | Provisória | 4:3 | Estátua clássica de um pensador antigo | Estátua de um filósofo antigo. |
| `cat-matematica` | Falta | 4:3 | Calculadora, lápis e um caderno com contas simples | Calculadora e caderno com contas. |
| `cat-ciencia` | Falta | 4:3 | Microscópio em um laboratório iluminado | Um microscópio no laboratório. |
| `cat-astronomia` | Provisória | 4:3 | Planetas e estrelas do sistema solar | Galáxia e estrelas no céu. |
| `cat-tecnologia` | Falta | 4:3 | Computador portátil e celular sobre a mesa, com componentes eletrônicos | Computador e celular sobre a mesa. |
| `cat-culinaria` | Provisória | 4:3 | Bolo de chocolate apetitoso sobre a mesa da cozinha, com panelas ao fundo | Prato colorido de comida, apetitoso. |
| `cat-nutricao` | Falta | 4:3 | Prato colorido com frutas, verduras, arroz e feijão | Prato com alimentos saudáveis. |
| `cat-dinheiro` | Provisória | 4:3 | Notas e moedas de real sobre uma mesa (sem dados pessoais) | Pilhas de moedas douradas. |
| `cat-empreendedorismo` | Falta | 4:3 | Pessoa madura atendendo no balcão do próprio pequeno negócio | Pessoa atendendo no próprio negócio. |
| `cat-agricultura` | Falta | 4:3 | Agricultor em plantação verde, com alimentos colhidos | Agricultor na plantação. |
| `cat-natureza` | Provisória | 4:3 | Floresta com rio e luz do sol | Lago e montanhas à noite, sob a lua. |
| `cat-espiritualidade` | Falta | 4:3 | Pessoa em silêncio contemplando uma paisagem ao amanhecer, sem símbolo religioso específico | Pessoa em contemplação ao amanhecer. |
| `cat-sabedorias-ancestrais` | Falta | 4:3 | Mãos idosas ensinando um ofício tradicional a mãos jovens | Mãos idosas ensinando um ofício. |
| `cat-literatura` | Falta | 4:3 | Livros abertos e empilhados sobre uma mesa, com óculos de leitura | Livros abertos e óculos sobre a mesa. |
| `cat-conhecimentos-praticos` | Falta | 4:3 | Mãos usando ferramentas simples em casa | Mãos usando ferramentas em casa. |
| `cat-sons-para-relaxar` | Falta | 4:3 | Paisagem de floresta com riacho ao amanhecer, névoa suave, sensação de calma | Floresta com riacho ao amanhecer. |
| `jornada-primeiros-passos` | Falta | 2:3 | Capa 2:3: pessoa madura com fones, de olhos fechados, sentada à beira de um lago ao amanhecer | Pessoa com fones à beira de um lago ao amanhecer. |
| `jornada-nova-descoberta` | Falta | 2:3 | Capa 2:3: retrato de uma pessoa madura olhando para o próprio reflexo na água, luz dourada | Pessoa olhando o próprio reflexo na água. |
| `manual-mente` | Usa cat-mente (falta) | 4:3 | Igual a cat-mente, em enquadramento mais próximo | Cérebro, representando a mente. |
| `manual-emocoes` | Usa cat-emocoes (falta) | 4:3 | Coração vermelho | Um coração vermelho. |
| `manual-corpo` | Usa cat-corpo (falta) | 4:3 | Corpo humano adulto | Corpo humano adulto. |
| `manual-pensamentos` | Usa cat-pensamentos (falta) | 4:3 | Pessoa refletindo | Pessoa pensativa. |
| `manual-crencas` | Usa cat-crencas (falta) | 4:3 | Pessoa refletindo diante do espelho | Pessoa diante do espelho. |
| `manual-padroes` | Falta | 4:3 | Ondas do mar se repetindo na areia | Ondas se repetindo na areia. |
| `manual-habitos` | Usa cat-habitos (falta) | 4:3 | Trilha marcada no gramado | Trilha marcada no gramado. |
| `manual-valores` | Usa cat-valores (falta) | 4:3 | Bússola na mão | Uma bússola. |
| `manual-relacoes` | Falta | 4:3 | Duas mãos se segurando com carinho | Duas mãos se segurando. |
| `manual-medos` | Usa cat-medos (falta) | 4:3 | Ponte sobre o vale | Uma ponte sobre o vale. |
| `manual-talentos` | Usa cat-talentos (falta) | 4:3 | Mãos criando | Mãos criando um trabalho manual. |
| `manual-proposito` | Usa cat-proposito (falta) | 4:3 | Caminho rumo ao horizonte | Caminho rumo ao horizonte. |
| `manual-descobertas` | Falta | 4:3 | Caderno aberto com caneta, ao lado de uma xícara, em luz da manhã | Caderno aberto e caneta sobre a mesa. |
