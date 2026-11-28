/* Catálogo - Base de conhecimento (esquema 3). Dados puros, no mesmo formato que uma API devolveria.
   As telas nunca leem este arquivo direto: usam SOMA.servicos.catalogo (js/knowledge/catalogo.js), que confere e completa cada item.
   Estrutura: mundos (Conheça-se / Descubra o mundo) > categorias > experiências; jornadas; Meu Manual; necessidades;
   entidades da base de conhecimento (assuntos, conceitos, princípios, analogias, histórias, fontes, autores, pensadores, relações).
   Todos os campos estão descritos em docs/CONTENT-SCHEMA.md. Imagens: dados/imagens.js. */
window.SOMA = window.SOMA || {};
SOMA.CATALOGO = {
 "esquema": 3,
 "idioma": "pt-BR",
 "mundos": [
  {
   "id": "interior",
   "nome": "Conheça-se",
   "pergunta": "Como eu funciono?",
   "descricao": "Sua mente, suas emoções, seu corpo, suas relações e o seu propósito.",
   "icone": "brain",
   "cor": "#6D6284",
   "imagem": "mundo-interior"
  },
  {
   "id": "exterior",
   "nome": "Descubra o mundo",
   "pergunta": "Como o mundo funciona?",
   "descricao": "História, ciência, natureza, culturas, dinheiro e conhecimentos para a vida.",
   "icone": "globe",
   "cor": "#356D8A",
   "imagem": "mundo-exterior"
  }
 ],
 "categorias": [
  {
   "id": "mente",
   "nome": "Mente",
   "mundo": "interior",
   "descricao": "Como pensamos, aprendemos e prestamos atenção.",
   "icone": "brain",
   "cor": "#6D6284",
   "imagem": "cat-mente",
   "sinonimos": [
    "mente",
    "pensar",
    "atencao",
    "concentracao",
    "memoria",
    "foco",
    "conhecer minha mente",
    "entender minha mente"
   ],
   "pai": null
  },
  {
   "id": "emocoes",
   "nome": "Emoções",
   "mundo": "interior",
   "descricao": "Entender e acolher o que sentimos.",
   "icone": "heart",
   "cor": "#9A3D4E",
   "imagem": "cat-emocoes",
   "sinonimos": [
    "emocao",
    "emocoes",
    "sentimento",
    "sentimentos",
    "tristeza",
    "alegria",
    "raiva",
    "ansiedade",
    "chorar",
    "saudade"
   ],
   "pai": null
  },
  {
   "id": "cerebro",
   "nome": "Cérebro",
   "mundo": "interior",
   "descricao": "Como o cérebro funciona.",
   "icone": "brain",
   "cor": "#5E5A86",
   "imagem": "cat-cerebro",
   "sinonimos": [
    "cerebro",
    "neuronio",
    "neuronios",
    "neurociencia"
   ],
   "pai": null
  },
  {
   "id": "corpo",
   "nome": "Corpo",
   "mundo": "interior",
   "descricao": "Respiração, relaxamento e atenção ao corpo.",
   "icone": "person-standing",
   "cor": "#3F7566",
   "imagem": "cat-corpo",
   "sinonimos": [
    "corpo",
    "respiracao",
    "respirar",
    "relaxar",
    "tensao",
    "ombros",
    "postura"
   ],
   "pai": null
  },
  {
   "id": "pensamentos",
   "nome": "Pensamentos",
   "mundo": "interior",
   "descricao": "De onde vêm os pensamentos e como lidar com eles.",
   "icone": "lightbulb",
   "cor": "#6D6284",
   "imagem": "cat-pensamentos",
   "sinonimos": [
    "pensamento",
    "pensamentos",
    "preocupacao",
    "preocupado",
    "ruminar"
   ],
   "pai": null
  },
  {
   "id": "comportamentos",
   "nome": "Comportamentos",
   "mundo": "interior",
   "descricao": "Por que agimos como agimos.",
   "icone": "footprints",
   "cor": "#6D6284",
   "imagem": "cat-comportamentos",
   "sinonimos": [
    "comportamento",
    "atitude",
    "reacao",
    "reagir"
   ],
   "pai": null
  },
  {
   "id": "habitos",
   "nome": "Hábitos",
   "mundo": "interior",
   "descricao": "Como os hábitos se formam e mudam.",
   "icone": "repeat",
   "cor": "#3F7566",
   "imagem": "cat-habitos",
   "sinonimos": [
    "habito",
    "habitos",
    "rotina",
    "vicio",
    "disciplina",
    "parar de"
   ],
   "pai": null
  },
  {
   "id": "valores",
   "nome": "Valores",
   "mundo": "interior",
   "descricao": "O que é importante para você.",
   "icone": "compass",
   "cor": "#927038",
   "imagem": "cat-valores",
   "sinonimos": [
    "valores",
    "principios",
    "etica"
   ],
   "pai": null
  },
  {
   "id": "medos",
   "nome": "Medos",
   "mundo": "interior",
   "descricao": "Entender o medo e encontrar coragem.",
   "icone": "shield-check",
   "cor": "#356D8A",
   "imagem": "cat-medos",
   "sinonimos": [
    "medo",
    "medos",
    "coragem",
    "inseguranca",
    "panico",
    "fobia"
   ],
   "pai": null
  },
  {
   "id": "crencas",
   "nome": "Crenças",
   "mundo": "interior",
   "descricao": "As ideias que guiam as nossas escolhas.",
   "icone": "key-round",
   "cor": "#927038",
   "imagem": "cat-crencas",
   "sinonimos": [
    "crenca",
    "crencas",
    "acreditar"
   ],
   "pai": null
  },
  {
   "id": "talentos",
   "nome": "Talentos",
   "mundo": "interior",
   "descricao": "Descobrir e usar o que você faz bem.",
   "icone": "star",
   "cor": "#9A6947",
   "imagem": "cat-talentos",
   "sinonimos": [
    "talento",
    "talentos",
    "dom",
    "habilidade",
    "habilidades"
   ],
   "pai": null
  },
  {
   "id": "identidade",
   "nome": "Identidade",
   "mundo": "interior",
   "descricao": "Quem você é e a história que você viveu.",
   "icone": "fingerprint",
   "cor": "#6D6284",
   "imagem": "cat-identidade",
   "sinonimos": [
    "identidade",
    "quem sou",
    "minha historia",
    "memorias",
    "lembrancas"
   ],
   "pai": null
  },
  {
   "id": "relacionamentos",
   "nome": "Relacionamentos",
   "mundo": "interior",
   "descricao": "Família, amizades e convivência.",
   "icone": "users",
   "cor": "#9A3D4E",
   "imagem": "cat-relacionamentos",
   "sinonimos": [
    "relacionamento",
    "relacionamentos",
    "familia",
    "casamento",
    "amizade",
    "amigos",
    "filhos",
    "netos",
    "amor",
    "casal"
   ],
   "pai": null
  },
  {
   "id": "saude",
   "nome": "Saúde",
   "mundo": "interior",
   "descricao": "Cuidar do corpo e da qualidade de vida.",
   "icone": "heart-pulse",
   "cor": "#28634A",
   "imagem": "cat-saude",
   "sinonimos": [
    "saude",
    "exercicio",
    "caminhada",
    "atividade fisica",
    "bem estar",
    "envelhecer"
   ],
   "pai": null
  },
  {
   "id": "sono",
   "nome": "Sono",
   "mundo": "interior",
   "descricao": "Descansar e dormir melhor.",
   "icone": "moon",
   "cor": "#34445D",
   "imagem": "cat-sono",
   "sinonimos": [
    "sono",
    "dormir",
    "insonia",
    "descansar",
    "descanso",
    "cansaco",
    "cansado",
    "noite"
   ],
   "pai": null
  },
  {
   "id": "consciencia",
   "nome": "Consciência",
   "mundo": "interior",
   "descricao": "Perceber a si mesmo e o momento presente.",
   "icone": "sun",
   "cor": "#927038",
   "imagem": "cat-consciencia",
   "sinonimos": [
    "consciencia",
    "presente",
    "atencao plena",
    "silencio"
   ],
   "pai": null
  },
  {
   "id": "proposito",
   "nome": "Propósito",
   "mundo": "interior",
   "descricao": "Sentido, missão e próximos passos.",
   "icone": "route",
   "cor": "#927038",
   "imagem": "cat-proposito",
   "sinonimos": [
    "proposito",
    "sentido",
    "missao",
    "futuro",
    "aposentadoria",
    "sonhos"
   ],
   "pai": null
  },
  {
   "id": "prosperidade",
   "nome": "Prosperidade",
   "mundo": "interior",
   "descricao": "Abundância, gratidão e a relação com o dinheiro.",
   "icone": "sprout",
   "cor": "#7A6A2E",
   "imagem": "cat-prosperidade",
   "sinonimos": [
    "prosperidade",
    "prosperar",
    "abundancia",
    "gratidao"
   ],
   "pai": null
  },
  {
   "id": "desenvolvimento",
   "nome": "Desenvolvimento",
   "mundo": "interior",
   "descricao": "Recomeços, mudanças e novas fases.",
   "icone": "milestone",
   "cor": "#3F7566",
   "imagem": "cat-desenvolvimento",
   "sinonimos": [
    "desenvolvimento",
    "recomeco",
    "recomecar",
    "mudanca",
    "evoluir",
    "crescer"
   ],
   "pai": null
  },
  {
   "id": "historia",
   "nome": "História",
   "mundo": "exterior",
   "descricao": "Povos, impérios e acontecimentos que formaram o mundo.",
   "icone": "landmark",
   "cor": "#9A6947",
   "imagem": "cat-historia",
   "sinonimos": [
    "historia",
    "passado",
    "antigo",
    "piramides",
    "egito",
    "roma",
    "guerra",
    "imperio"
   ],
   "pai": null
  },
  {
   "id": "geografia",
   "nome": "Geografia",
   "mundo": "exterior",
   "descricao": "Rios, montanhas, continentes e paisagens.",
   "icone": "map",
   "cor": "#356D8A",
   "imagem": "cat-geografia",
   "sinonimos": [
    "geografia",
    "rios",
    "rio",
    "montanha",
    "continente",
    "continentes",
    "mapa",
    "clima"
   ],
   "pai": null
  },
  {
   "id": "paises-culturas",
   "nome": "Países e culturas",
   "mundo": "exterior",
   "descricao": "Como vivem os povos do mundo.",
   "icone": "globe",
   "cor": "#356D8A",
   "imagem": "cat-paises-culturas",
   "sinonimos": [
    "pais",
    "paises",
    "cultura",
    "culturas",
    "japao",
    "china",
    "africa",
    "portugal",
    "italia",
    "india",
    "viagem",
    "viajar",
    "conhecer o mundo"
   ],
   "pai": null
  },
  {
   "id": "filosofia",
   "nome": "Filosofia",
   "mundo": "exterior",
   "descricao": "Ideias que atravessaram os séculos.",
   "icone": "book-open",
   "cor": "#78634F",
   "imagem": "cat-filosofia",
   "sinonimos": [
    "filosofia",
    "filosofo",
    "filosofos",
    "pensador",
    "pensadores",
    "seneca",
    "socrates",
    "platao",
    "estoicismo",
    "marco aurelio"
   ],
   "pai": null
  },
  {
   "id": "matematica",
   "nome": "Matemática",
   "mundo": "exterior",
   "descricao": "Números e contas do dia a dia, sem medo.",
   "icone": "calculator",
   "cor": "#5E5A86",
   "imagem": "cat-matematica",
   "sinonimos": [
    "matematica",
    "conta",
    "contas",
    "numero",
    "numeros",
    "somar",
    "porcentagem",
    "tabuada"
   ],
   "pai": null
  },
  {
   "id": "ciencia",
   "nome": "Ciência",
   "mundo": "exterior",
   "descricao": "Como a ciência descobre o funcionamento das coisas.",
   "icone": "microscope",
   "cor": "#356D8A",
   "imagem": "cat-ciencia",
   "sinonimos": [
    "ciencia",
    "cientista",
    "descoberta",
    "fisica",
    "quimica",
    "biologia"
   ],
   "pai": null
  },
  {
   "id": "astronomia",
   "nome": "Astronomia",
   "mundo": "exterior",
   "descricao": "Estrelas, planetas e o universo.",
   "icone": "orbit",
   "cor": "#34445D",
   "imagem": "cat-astronomia",
   "sinonimos": [
    "astronomia",
    "estrela",
    "estrelas",
    "planeta",
    "planetas",
    "lua",
    "sol",
    "espaco",
    "universo",
    "ceu"
   ],
   "pai": null
  },
  {
   "id": "tecnologia",
   "nome": "Tecnologia",
   "mundo": "exterior",
   "descricao": "Celular, internet e as máquinas do nosso tempo.",
   "icone": "laptop",
   "cor": "#465A5E",
   "imagem": "cat-tecnologia",
   "sinonimos": [
    "tecnologia",
    "celular",
    "computador",
    "internet",
    "whatsapp",
    "aplicativo",
    "golpe"
   ],
   "pai": null
  },
  {
   "id": "culinaria",
   "nome": "Culinária",
   "mundo": "exterior",
   "descricao": "Receitas, sabores e o prazer de cozinhar.",
   "icone": "utensils",
   "cor": "#9A5A2E",
   "imagem": "cat-culinaria",
   "sinonimos": [
    "culinaria",
    "receita",
    "receitas",
    "cozinhar",
    "cozinha",
    "bolo",
    "chocolate",
    "comida",
    "doce",
    "pao"
   ],
   "pai": null
  },
  {
   "id": "nutricao",
   "nome": "Nutrição",
   "mundo": "exterior",
   "descricao": "O que comemos e como isso nos afeta.",
   "icone": "apple",
   "cor": "#28634A",
   "imagem": "cat-nutricao",
   "sinonimos": [
    "nutricao",
    "alimentacao",
    "comer",
    "dieta",
    "vitamina",
    "vitaminas",
    "alimentos"
   ],
   "pai": null
  },
  {
   "id": "dinheiro",
   "nome": "Dinheiro",
   "mundo": "exterior",
   "descricao": "Educação financeira para a vida real.",
   "icone": "coins",
   "cor": "#7A6A2E",
   "imagem": "cat-dinheiro",
   "sinonimos": [
    "dinheiro",
    "financas",
    "educacao financeira",
    "poupar",
    "economizar",
    "divida",
    "dividas",
    "orcamento",
    "investir",
    "salario",
    "aprender sobre dinheiro"
   ],
   "pai": null
  },
  {
   "id": "empreendedorismo",
   "nome": "Empreendedorismo",
   "mundo": "exterior",
   "descricao": "Criar, cuidar e fazer crescer um negócio.",
   "icone": "briefcase",
   "cor": "#9A6947",
   "imagem": "cat-empreendedorismo",
   "sinonimos": [
    "empreendedorismo",
    "empreender",
    "negocio",
    "empresa",
    "vender",
    "vendas",
    "loja"
   ],
   "pai": null
  },
  {
   "id": "agricultura",
   "nome": "Agricultura",
   "mundo": "exterior",
   "descricao": "Plantar, colher e cuidar da terra.",
   "icone": "wheat",
   "cor": "#7A6A2E",
   "imagem": "cat-agricultura",
   "sinonimos": [
    "agricultura",
    "plantar",
    "plantio",
    "roca",
    "horta",
    "lavoura",
    "sertao",
    "colheita",
    "semente"
   ],
   "pai": null
  },
  {
   "id": "natureza",
   "nome": "Natureza",
   "mundo": "exterior",
   "descricao": "Florestas, rios, animais e os sons da Terra.",
   "icone": "trees",
   "cor": "#3F7566",
   "imagem": "cat-natureza",
   "sinonimos": [
    "natureza",
    "floresta",
    "mar",
    "oceano",
    "chuva",
    "animais",
    "passaros",
    "cachoeira",
    "agua",
    "mata"
   ],
   "pai": null
  },
  {
   "id": "espiritualidade",
   "nome": "Espiritualidade",
   "mundo": "exterior",
   "descricao": "Silêncio, sentido e as grandes tradições.",
   "icone": "sparkles",
   "cor": "#6D5A8E",
   "imagem": "cat-espiritualidade",
   "sinonimos": [
    "espiritualidade",
    "fe",
    "oracao",
    "religiao",
    "tradicoes",
    "silencio"
   ],
   "pai": null
  },
  {
   "id": "sabedorias-ancestrais",
   "nome": "Sabedorias ancestrais",
   "mundo": "exterior",
   "descricao": "O que os povos antigos sabiam e ainda ensinam.",
   "icone": "scroll",
   "cor": "#78634F",
   "imagem": "cat-sabedorias-ancestrais",
   "sinonimos": [
    "ancestral",
    "ancestrais",
    "indigena",
    "indigenas",
    "tradicao",
    "ditados",
    "sabedoria popular"
   ],
   "pai": null
  },
  {
   "id": "literatura",
   "nome": "Literatura",
   "mundo": "exterior",
   "descricao": "Livros, poesia e grandes histórias.",
   "icone": "feather",
   "cor": "#78634F",
   "imagem": "cat-literatura",
   "sinonimos": [
    "literatura",
    "livro",
    "livros",
    "poesia",
    "poema",
    "romance",
    "escritor",
    "cordel"
   ],
   "pai": null
  },
  {
   "id": "conhecimentos-praticos",
   "nome": "Para o dia a dia",
   "mundo": "exterior",
   "descricao": "Conhecimentos práticos para resolver a vida.",
   "icone": "wrench",
   "cor": "#465A5E",
   "imagem": "cat-conhecimentos-praticos",
   "sinonimos": [
    "pratico",
    "praticos",
    "dia a dia",
    "consertar",
    "documentos",
    "direitos"
   ],
   "pai": null
  },
  {
   "id": "sons-para-relaxar",
   "nome": "Sons para relaxar",
   "mundo": null,
   "colecao": true,
   "descricao": "Paisagens sonoras e músicas criadas pelo SOMA para descansar e acalmar. Não são aulas.",
   "icone": "audio-lines",
   "cor": "#1F4E5F",
   "imagem": "cat-sons-para-relaxar",
   "sinonimos": [
    "relaxar",
    "relaxamento",
    "sons",
    "som",
    "sons da natureza",
    "chuva",
    "mar",
    "floresta",
    "cachoeira",
    "musica",
    "acalmar",
    "calma",
    "tranquilidade"
   ],
   "pai": null
  }
 ],
 "paginaInicial": [
  {
   "tipo": "categoria",
   "id": "mente"
  },
  {
   "tipo": "categoria",
   "id": "emocoes"
  },
  {
   "tipo": "categoria",
   "id": "dinheiro"
  },
  {
   "tipo": "categoria",
   "id": "saude"
  },
  {
   "tipo": "categoria",
   "id": "culinaria"
  },
  {
   "tipo": "mundo",
   "id": "exterior",
   "nome": "O mundo",
   "imagem": "mundo-exterior"
  }
 ],
 "aliases": {
  "universo": {
   "mente": "mente",
   "emocoes": "emocoes",
   "minha-historia": "identidade",
   "ciclos": "desenvolvimento",
   "prosperidade": "prosperidade",
   "corpo": "corpo",
   "espiritualidade": "espiritualidade",
   "universo": "astronomia",
   "nossa-historia": "historia",
   "planeta": "natureza",
   "pensadores": "filosofia",
   "proximo-capitulo": "proposito"
  },
  "area": {
   "filosofia": "filosofia",
   "historia": "historia",
   "geografia": "geografia",
   "ciencia": "ciencia",
   "astronomia": "astronomia",
   "mente-corpo": "mente",
   "espiritualidade": "espiritualidade",
   "longevidade": "desenvolvimento",
   "prosperidade": "prosperidade"
  }
 },
 "manual": [
  {
   "id": "mente",
   "nome": "Minha mente",
   "icone": "brain",
   "imagem": "manual-mente"
  },
  {
   "id": "emocoes",
   "nome": "Minhas emoções",
   "icone": "heart",
   "imagem": "manual-emocoes"
  },
  {
   "id": "corpo",
   "nome": "Meu corpo",
   "icone": "person-standing",
   "imagem": "manual-corpo"
  },
  {
   "id": "pensamentos",
   "nome": "Meus pensamentos",
   "icone": "lightbulb",
   "imagem": "manual-pensamentos"
  },
  {
   "id": "padroes",
   "nome": "Meus padrões",
   "icone": "repeat",
   "imagem": "manual-padroes"
  },
  {
   "id": "habitos",
   "nome": "Meus hábitos",
   "icone": "footprints",
   "imagem": "manual-habitos"
  },
  {
   "id": "valores",
   "nome": "Meus valores",
   "icone": "compass",
   "imagem": "manual-valores"
  },
  {
   "id": "crencas",
   "nome": "Minhas crenças",
   "icone": "key-round",
   "imagem": "manual-crencas"
  },
  {
   "id": "medos",
   "nome": "Meus medos",
   "icone": "shield-check",
   "imagem": "manual-medos"
  },
  {
   "id": "talentos",
   "nome": "Meus talentos",
   "icone": "star",
   "imagem": "manual-talentos"
  },
  {
   "id": "relacoes",
   "nome": "Minhas relações",
   "icone": "users",
   "imagem": "manual-relacoes"
  },
  {
   "id": "proposito",
   "nome": "Meu propósito",
   "icone": "route",
   "imagem": "manual-proposito"
  },
  {
   "id": "descobertas",
   "nome": "Minhas descobertas",
   "icone": "lightbulb",
   "imagem": "manual-descobertas"
  }
 ],
 "necessidades": [
  {
   "id": "acalmar",
   "nome": "Encontrar tranquilidade",
   "icone": "leaf",
   "cor": "#48796C"
  },
  {
   "id": "medo",
   "nome": "Lidar com o medo",
   "icone": "shield-check",
   "cor": "#356D8A"
  },
  {
   "id": "raiva",
   "nome": "Lidar com a raiva",
   "icone": "flame",
   "cor": "#9A5968"
  },
  {
   "id": "momentos-dificeis",
   "nome": "Superar momentos difíceis",
   "icone": "mountain",
   "cor": "#6D6284"
  },
  {
   "id": "pensamentos",
   "nome": "Compreender meus pensamentos",
   "icone": "brain",
   "cor": "#6D6284"
  },
  {
   "id": "emocoes",
   "nome": "Cuidar das minhas emoções",
   "icone": "heart",
   "cor": "#9A5968"
  },
  {
   "id": "confianca",
   "nome": "Desenvolver confiança",
   "icone": "smile",
   "cor": "#9A6947"
  },
  {
   "id": "proposito",
   "nome": "Encontrar propósito",
   "icone": "compass",
   "cor": "#927038"
  },
  {
   "id": "aprender",
   "nome": "Aprender coisas novas",
   "icone": "lightbulb",
   "cor": "#356D8A"
  },
  {
   "id": "habitos",
   "nome": "Melhorar hábitos",
   "icone": "footprints",
   "cor": "#48796C"
  },
  {
   "id": "prosperidade",
   "nome": "Cultivar prosperidade",
   "icone": "sprout",
   "cor": "#927038"
  },
  {
   "id": "inspirar",
   "nome": "Começar bem o dia",
   "icone": "sunrise",
   "cor": "#9A6947"
  },
  {
   "id": "dormir",
   "nome": "Descansar melhor",
   "icone": "moon",
   "cor": "#34445D"
  }
 ],
 "intencoes": [
  {
   "id": "paz",
   "frase": "Quero ter mais paz",
   "necessidade": "acalmar"
  },
  {
   "id": "mente",
   "frase": "Quero entender minha mente",
   "necessidade": "pensamentos"
  },
  {
   "id": "emocoes",
   "frase": "Quero lidar com minhas emoções",
   "necessidade": "emocoes"
  },
  {
   "id": "prosperar",
   "frase": "Quero prosperar",
   "necessidade": "prosperidade"
  },
  {
   "id": "proposito",
   "frase": "Quero encontrar meu propósito",
   "necessidade": "proposito"
  },
  {
   "id": "dormir",
   "frase": "Quero dormir melhor",
   "necessidade": "dormir"
  },
  {
   "id": "aprender",
   "frase": "Quero aprender algo novo",
   "necessidade": "aprender"
  },
  {
   "id": "comecar-o-dia",
   "frase": "Quero começar bem o dia",
   "necessidade": "inspirar"
  }
 ],
 "pilares": [
  {
   "id": "autoconhecimento",
   "nome": "Autoconhecimento",
   "explicacao": "Conheça melhor a si mesmo.",
   "icone": "eye"
  },
  {
   "id": "autodescoberta",
   "nome": "Autodescoberta",
   "explicacao": "Descubra novas possibilidades.",
   "icone": "compass"
  },
  {
   "id": "autodesenvolvimento",
   "nome": "Autodesenvolvimento",
   "explicacao": "Aprenda e desenvolva suas habilidades.",
   "icone": "sprout"
  },
  {
   "id": "autotransformacao",
   "nome": "Autotransformação",
   "explicacao": "Leve suas descobertas para a vida.",
   "icone": "sunrise"
  }
 ],
 "formatos": {
  "despertar": {
   "nome": "Despertar",
   "descricao": "Experiências para a manhã"
  },
  "desconectar": {
   "nome": "Desconectar",
   "descricao": "Experiências para a noite"
  },
  "descobertas": {
   "nome": "Descobertas",
   "descricao": "Aprender e conhecer"
  },
  "experiencias": {
   "nome": "Experiências",
   "descricao": "Práticas de autoconhecimento"
  },
  "jornadas": {
   "nome": "Jornadas",
   "descricao": "Sequências organizadas"
  },
  "viagens": {
   "nome": "Viagens",
   "descricao": "Aprendizagem imersiva"
  },
  "sintonias": {
   "nome": "Sintonias",
   "descricao": "Músicas e paisagens sonoras"
  },
  "historias": {
   "nome": "Histórias",
   "descricao": "Narrativas que inspiram"
  },
  "gota": {
   "nome": "Gota de conhecimento",
   "descricao": "Uma ideia em poucos minutos"
  },
  "historia": {
   "nome": "História",
   "descricao": "Uma narrativa que ensina"
  },
  "aula": {
   "nome": "Aula",
   "descricao": "Um assunto explicado passo a passo"
  },
  "conversa": {
   "nome": "Conversa",
   "descricao": "Duas ou mais vozes conversando"
  },
  "imersiva": {
   "nome": "Experiência imersiva",
   "descricao": "Som e narração para sentir o assunto"
  },
  "pratica": {
   "nome": "Prática",
   "descricao": "Algo para fazer enquanto ouve"
  },
  "receita": {
   "nome": "Receita guiada",
   "descricao": "Passo a passo na cozinha"
  },
  "reflexao": {
   "nome": "Reflexão",
   "descricao": "Perguntas para pensar"
  },
  "radio": {
   "nome": "Programação de rádio",
   "descricao": "Sequência contínua"
  }
 },
 "classificacoes": {
  "ciencia": "Ciência e conhecimento",
  "filosofia": "Filosofia",
  "pratica": "Prática de desenvolvimento",
  "tradicao": "Tradição cultural ou espiritual",
  "hipotese": "Exploração de hipóteses e perspectivas",
  "sonora": "Música e paisagem sonora"
 },
 "estadosEditoriais": [
  "rascunho",
  "em-pesquisa",
  "em-producao",
  "em-revisao",
  "aprovado",
  "publicado",
  "arquivado"
 ],
 "niveis": [
  {
   "id": 1,
   "nome": "Primeiro contato"
  },
  {
   "id": 2,
   "nome": "Aprofundar"
  },
  {
   "id": 3,
   "nome": "Avançado"
  }
 ],
 "duracoesSugeridas": [
  5,
  10,
  15,
  20,
  30,
  60
 ],
 "assuntos": [],
 "conceitos": [],
 "principios": [],
 "analogias": [],
 "historias": [],
 "fontes": [],
 "autores": [],
 "pensadores": [],
 "relacoes": [],
 "capasPadrao": {
  "jornada": "assets/images/capas/capa-jornada.webp",
  "audio": "assets/images/capas/capa-audio.webp"
 },
 "experiencias": [
  {
   "id": "soltar-os-ombros",
   "titulo": "Soltar os ombros",
   "descricao": "Tambor que desacelera aos poucos e água corrente. Respire junto com o ritmo.",
   "sobre": "Composição original do SOMA. O tambor começa rápido, a 84 batidas por minuto, e desacelera até 54. A harmonia sai do tom menor e termina no maior, com uma flauta. Esta é a versão só com música; a versão narrada está em preparação.",
   "objetivo": "Desacelerar o corpo junto com a música.",
   "categoria": "sons-para-relaxar",
   "categorias": [],
   "formato": "sintonias",
   "necessidades": [
    "acalmar",
    "emocoes"
   ],
   "tags": [
    "estresse",
    "ombros",
    "tensão",
    "respirar",
    "tambor",
    "água",
    "calma",
    "relaxar",
    "preocupação",
    "ansiedade"
   ],
   "momentos": [
    "dia"
   ],
   "duracao": 167,
   "audio": "audio/soltar-os-ombros-musica.mp3",
   "icone": "person-standing",
   "narrador": null,
   "transcricao": null,
   "referencias": [],
   "disponivel": true,
   "classificacao": "sonora",
   "seguranca": {
    "ambienteTranquilo": true,
    "fones": true
   },
   "versoes": [],
   "ambientes": [],
   "repetir": false,
   "creditos": "Composição e produção: SOMA, por síntese digital. Sem gravações de terceiros.",
   "estado": "publicado"
  },
  {
   "id": "tambor-do-coracao",
   "titulo": "Tambor do coração",
   "descricao": "Percussão suave, a 60 batidas por minuto, sobre um som grave e contínuo.",
   "sobre": "Um tambor grave que bate como um coração em repouso: uma batida forte e outra mais leve logo depois. A faixa emenda o fim no começo, para você ouvir pelo tempo que quiser.",
   "objetivo": "Respirar no ritmo do tambor.",
   "categoria": "sons-para-relaxar",
   "categorias": [],
   "formato": "sintonias",
   "necessidades": [
    "acalmar"
   ],
   "tags": [
    "tambor",
    "coração",
    "ritmo",
    "percussão",
    "respirar",
    "calma",
    "xamânico"
   ],
   "momentos": [
    "dia",
    "noite"
   ],
   "duracao": 180,
   "audio": "audio/tambor-do-coracao.mp3",
   "icone": "drum",
   "narrador": null,
   "transcricao": null,
   "referencias": [],
   "disponivel": true,
   "classificacao": "sonora",
   "seguranca": {
    "fones": true
   },
   "versoes": [],
   "ambientes": [],
   "repetir": true,
   "creditos": "Composição e produção: SOMA, por síntese digital.",
   "estado": "publicado"
  },
  {
   "id": "floresta-ao-amanhecer",
   "titulo": "Floresta ao amanhecer",
   "descricao": "Brisa nas folhas e pássaros despertando. Para começar o dia com leveza.",
   "sobre": "Paisagem sonora criada pelo SOMA: vento suave entre as árvores e cantos de pássaros vindos de lugares diferentes. Repete sem emenda, pelo tempo que você quiser.",
   "objetivo": "Começar o dia com calma.",
   "categoria": "sons-para-relaxar",
   "categorias": [],
   "formato": "sintonias",
   "necessidades": [
    "inspirar",
    "acalmar"
   ],
   "tags": [
    "floresta",
    "pássaros",
    "manhã",
    "natureza",
    "amanhecer",
    "despertar",
    "mata"
   ],
   "momentos": [
    "manha"
   ],
   "duracao": 180,
   "audio": "audio/floresta-ao-amanhecer.mp3",
   "icone": "trees",
   "narrador": null,
   "transcricao": null,
   "referencias": [],
   "disponivel": true,
   "classificacao": "sonora",
   "seguranca": {},
   "versoes": [],
   "ambientes": [],
   "repetir": true,
   "creditos": "Paisagem sonora sintetizada pelo SOMA. Sem gravações de terceiros.",
   "estado": "publicado"
  },
  {
   "id": "preludio-em-do-maior",
   "titulo": "Prelúdio em dó maior, em ritmo lento",
   "descricao": "Arranjo livre e lento, inspirado na obra de Johann Sebastian Bach. Uma nota de cada vez.",
   "sobre": "Arranjo feito pelo SOMA a partir dos primeiros compassos do Prelúdio em dó maior, de Bach, tocados bem devagar, com som de cordas dedilhadas.",
   "objetivo": "Um fundo sereno para pensar, ler ou descansar.",
   "categoria": "sons-para-relaxar",
   "categorias": [],
   "formato": "sintonias",
   "necessidades": [
    "inspirar",
    "acalmar",
    "aprender"
   ],
   "tags": [
    "bach",
    "música clássica",
    "piano",
    "concentração",
    "foco",
    "leitura",
    "estudo"
   ],
   "momentos": [
    "dia"
   ],
   "duracao": 177,
   "audio": "audio/preludio-em-do-maior.mp3",
   "icone": "music",
   "narrador": null,
   "transcricao": null,
   "referencias": [
    "Johann Sebastian Bach (1685-1750). Prelúdio em dó maior, BWV 846, do Cravo Bem Temperado, livro I. Obra em domínio público."
   ],
   "disponivel": true,
   "classificacao": "sonora",
   "seguranca": {},
   "versoes": [],
   "ambientes": [],
   "repetir": true,
   "creditos": "Arranjo e produção: SOMA, por síntese digital.",
   "estado": "publicado"
  },
  {
   "id": "cachoeira",
   "titulo": "Cachoeira",
   "descricao": "Água caindo sem parar. Um som uniforme que encobre os ruídos em volta.",
   "sobre": "Som contínuo de queda d’água, com um grave profundo. Por ser uniforme, ajuda a encobrir barulhos do ambiente.",
   "objetivo": "Criar um ambiente sonoro estável.",
   "categoria": "sons-para-relaxar",
   "categorias": [],
   "formato": "sintonias",
   "necessidades": [
    "acalmar",
    "aprender"
   ],
   "tags": [
    "cachoeira",
    "água",
    "natureza",
    "concentração",
    "ruído",
    "foco"
   ],
   "momentos": [
    "dia"
   ],
   "duracao": 180,
   "audio": "audio/cachoeira.mp3",
   "icone": "droplets",
   "narrador": null,
   "transcricao": null,
   "referencias": [],
   "disponivel": true,
   "classificacao": "sonora",
   "seguranca": {},
   "versoes": [],
   "ambientes": [],
   "repetir": true,
   "creditos": "Paisagem sonora sintetizada pelo SOMA.",
   "estado": "publicado"
  },
  {
   "id": "oceano-ao-entardecer",
   "titulo": "Oceano ao entardecer",
   "descricao": "Ondas que chegam e recuam devagar, em média uma a cada dez segundos.",
   "sobre": "Ondas longas, com a espuma chegando logo depois. O ritmo lento combina com uma respiração tranquila.",
   "objetivo": "Desacelerar no fim do dia.",
   "categoria": "sons-para-relaxar",
   "categorias": [],
   "formato": "sintonias",
   "necessidades": [
    "acalmar",
    "dormir"
   ],
   "tags": [
    "mar",
    "oceano",
    "ondas",
    "praia",
    "natureza",
    "tarde",
    "relaxar"
   ],
   "momentos": [
    "dia",
    "noite"
   ],
   "duracao": 180,
   "audio": "audio/oceano-ao-entardecer.mp3",
   "icone": "waves",
   "narrador": null,
   "transcricao": null,
   "referencias": [],
   "disponivel": true,
   "classificacao": "sonora",
   "seguranca": {},
   "versoes": [],
   "ambientes": [],
   "repetir": true,
   "creditos": "Paisagem sonora sintetizada pelo SOMA.",
   "estado": "publicado"
  },
  {
   "id": "chuva-serena",
   "titulo": "Chuva serena",
   "descricao": "Chuva constante, com gotas por perto e sem trovões. Para descansar ou adormecer.",
   "sobre": "Chuva contínua, com gotas próximas e chuva ao longe. Use o temporizador para que o som pare sozinho.",
   "objetivo": "Descansar e adormecer.",
   "categoria": "sons-para-relaxar",
   "categorias": [],
   "formato": "sintonias",
   "necessidades": [
    "dormir",
    "acalmar"
   ],
   "tags": [
    "chuva",
    "dormir",
    "sono",
    "insônia",
    "noite",
    "natureza",
    "relaxar"
   ],
   "momentos": [
    "noite"
   ],
   "duracao": 180,
   "audio": "audio/chuva-serena.mp3",
   "icone": "cloud-rain",
   "narrador": null,
   "transcricao": null,
   "referencias": [],
   "disponivel": true,
   "classificacao": "sonora",
   "seguranca": {},
   "versoes": [],
   "ambientes": [],
   "repetir": true,
   "creditos": "Paisagem sonora sintetizada pelo SOMA.",
   "estado": "publicado"
  },
  {
   "id": "ceu-estrelado",
   "titulo": "Céu estrelado",
   "descricao": "Acordes amplos e lentos, com brilhos de vez em quando. Para desacelerar à noite.",
   "sobre": "Paisagem sonora espacial: acordes que se cruzam devagar e pequenos brilhos, como estrelas aparecendo.",
   "objetivo": "Desligar o dia antes de dormir.",
   "categoria": "sons-para-relaxar",
   "categorias": [],
   "formato": "sintonias",
   "necessidades": [
    "dormir",
    "acalmar"
   ],
   "tags": [
    "céu",
    "estrelas",
    "noite",
    "espaço",
    "universo",
    "dormir",
    "sono"
   ],
   "momentos": [
    "noite"
   ],
   "duracao": 180,
   "audio": "audio/ceu-estrelado.mp3",
   "icone": "moon-star",
   "narrador": null,
   "transcricao": null,
   "referencias": [],
   "disponivel": true,
   "classificacao": "sonora",
   "seguranca": {},
   "versoes": [],
   "ambientes": [],
   "repetir": true,
   "creditos": "Composição e produção: SOMA, por síntese digital.",
   "estado": "publicado"
  },
  {
   "id": "marco-aurelio",
   "titulo": "Marco Aurélio e a arte de manter a calma",
   "descricao": "O imperador que escrevia para si mesmo sobre serenidade diante das dificuldades.",
   "categoria": "filosofia",
   "categorias": [
    "emocoes"
   ],
   "formato": "descobertas",
   "necessidades": [
    "aprender",
    "emocoes",
    "momentos-dificeis"
   ],
   "tags": [
    "filosofia",
    "estoicismo",
    "marco aurélio",
    "serenidade",
    "calma"
   ],
   "icone": "book-open",
   "classificacao": "filosofia",
   "disponivel": false,
   "estado": "em-producao"
  },
  {
   "id": "como-a-mente-forma-habitos",
   "titulo": "Como a mente forma hábitos",
   "descricao": "Por que repetimos o que já conhecemos, e como um hábito novo se forma.",
   "categoria": "habitos",
   "categorias": [
    "cerebro",
    "ciencia"
   ],
   "formato": "descobertas",
   "necessidades": [
    "aprender",
    "pensamentos",
    "habitos"
   ],
   "tags": [
    "mente",
    "hábitos",
    "cérebro",
    "neurociência",
    "conhecer a mente"
   ],
   "icone": "brain",
   "classificacao": "ciencia",
   "disponivel": false,
   "estado": "em-producao"
  },
  {
   "id": "o-que-as-emocoes-dizem",
   "titulo": "O que as emoções querem nos dizer",
   "descricao": "Uma prática para reconhecer uma emoção no corpo antes de reagir a ela.",
   "categoria": "emocoes",
   "categorias": [],
   "formato": "experiencias",
   "necessidades": [
    "emocoes",
    "raiva"
   ],
   "tags": [
    "emoções",
    "raiva",
    "tristeza",
    "impulso",
    "sentimentos"
   ],
   "icone": "heart",
   "classificacao": "pratica",
   "disponivel": false,
   "estado": "em-producao"
  },
  {
   "id": "despertar-com-gratidao",
   "titulo": "Despertar com gratidão",
   "descricao": "Cinco minutos para começar a manhã notando o que já é bom.",
   "categoria": "emocoes",
   "categorias": [],
   "formato": "despertar",
   "necessidades": [
    "inspirar",
    "emocoes"
   ],
   "tags": [
    "gratidão",
    "manhã",
    "despertar",
    "alegria"
   ],
   "icone": "sunrise",
   "classificacao": "pratica",
   "disponivel": false,
   "estado": "em-producao"
  },
  {
   "id": "minha-historia-ate-aqui",
   "titulo": "A minha história até aqui",
   "descricao": "Revisitar escolhas e aprendizados com um olhar gentil.",
   "categoria": "identidade",
   "categorias": [],
   "formato": "experiencias",
   "necessidades": [
    "emocoes"
   ],
   "tags": [
    "história de vida",
    "memórias",
    "autoconhecimento"
   ],
   "icone": "fingerprint",
   "classificacao": "pratica",
   "disponivel": false,
   "estado": "em-producao"
  },
  {
   "id": "recomecar-depois-dos-50",
   "titulo": "Recomeçar depois dos 50",
   "descricao": "Histórias de pessoas que mudaram de rumo e o que aprenderam.",
   "categoria": "desenvolvimento",
   "categorias": [],
   "formato": "historias",
   "necessidades": [
    "inspirar"
   ],
   "tags": [
    "recomeço",
    "aposentadoria",
    "mudança",
    "novos ciclos",
    "histórias"
   ],
   "icone": "sunrise",
   "classificacao": "pratica",
   "disponivel": false,
   "estado": "em-producao"
  },
  {
   "id": "minha-relacao-com-dinheiro",
   "titulo": "A minha relação com o dinheiro",
   "descricao": "Perceber as crenças sobre dinheiro que trazemos da família e da vida.",
   "categoria": "prosperidade",
   "categorias": [
    "dinheiro",
    "crencas"
   ],
   "formato": "experiencias",
   "necessidades": [
    "prosperidade"
   ],
   "tags": [
    "dinheiro",
    "crenças",
    "prosperidade",
    "abundância",
    "riqueza"
   ],
   "icone": "sprout",
   "classificacao": "pratica",
   "disponivel": false,
   "estado": "em-producao"
  },
  {
   "id": "organizar-o-dinheiro-do-mes",
   "titulo": "Organizar o dinheiro do mês, passo a passo",
   "descricao": "Educação financeira básica: entradas, saídas e reserva. Sem recomendação individual.",
   "categoria": "dinheiro",
   "categorias": [],
   "formato": "descobertas",
   "necessidades": [
    "prosperidade",
    "aprender"
   ],
   "tags": [
    "dinheiro",
    "orçamento",
    "finanças",
    "organização",
    "educação financeira"
   ],
   "icone": "sprout",
   "classificacao": "ciencia",
   "disponivel": false,
   "estado": "em-producao"
  },
  {
   "id": "silencio-nas-tradicoes",
   "titulo": "O silêncio nas grandes tradições",
   "descricao": "Como diferentes culturas usaram o silêncio para buscar sentido.",
   "categoria": "espiritualidade",
   "categorias": [
    "sabedorias-ancestrais"
   ],
   "formato": "descobertas",
   "necessidades": [
    "acalmar",
    "aprender"
   ],
   "tags": [
    "espiritualidade",
    "silêncio",
    "contemplação",
    "tradições"
   ],
   "icone": "sparkles",
   "classificacao": "tradicao",
   "disponivel": false,
   "estado": "em-producao"
  },
  {
   "id": "viagem-pelo-sistema-solar",
   "titulo": "Uma viagem pelo Sistema Solar",
   "descricao": "Do Sol a Netuno, planeta por planeta, como se estivéssemos lá.",
   "categoria": "astronomia",
   "categorias": [
    "ciencia"
   ],
   "formato": "viagens",
   "necessidades": [
    "aprender"
   ],
   "tags": [
    "astronomia",
    "planetas",
    "sistema solar",
    "universo",
    "ciência",
    "espaço"
   ],
   "icone": "orbit",
   "classificacao": "ciencia",
   "disponivel": false,
   "estado": "em-producao"
  },
  {
   "id": "as-grandes-navegacoes",
   "titulo": "As grandes navegações",
   "descricao": "Os navegadores que cruzaram oceanos sem mapas e mudaram o mundo.",
   "categoria": "historia",
   "categorias": [
    "geografia"
   ],
   "formato": "viagens",
   "necessidades": [
    "aprender"
   ],
   "tags": [
    "história",
    "navegações",
    "descobrimentos",
    "oceanos"
   ],
   "icone": "landmark",
   "classificacao": "ciencia",
   "disponivel": false,
   "estado": "em-producao"
  },
  {
   "id": "os-grandes-rios-do-brasil",
   "titulo": "Os grandes rios do Brasil",
   "descricao": "Uma viagem pelo Amazonas, São Francisco e Paraná.",
   "categoria": "geografia",
   "categorias": [
    "natureza"
   ],
   "formato": "viagens",
   "necessidades": [
    "aprender"
   ],
   "tags": [
    "geografia",
    "rios",
    "brasil",
    "natureza",
    "amazonas"
   ],
   "icone": "globe",
   "classificacao": "ciencia",
   "disponivel": false,
   "estado": "em-producao"
  },
  {
   "id": "o-que-eu-quero-viver",
   "titulo": "O que eu quero viver daqui em diante",
   "descricao": "Uma conversa guiada sobre propósito e próximos passos.",
   "categoria": "proposito",
   "categorias": [
    "desenvolvimento"
   ],
   "formato": "experiencias",
   "necessidades": [
    "proposito",
    "inspirar"
   ],
   "tags": [
    "propósito",
    "sonhos",
    "futuro",
    "próximo capítulo"
   ],
   "icone": "route",
   "classificacao": "pratica",
   "disponivel": false,
   "estado": "em-producao"
  }
 ],
 "jornadas": [
  {
   "id": "primeiros-passos",
  "imagem": "jornada-primeiros-passos",
   "nome": "Primeiros passos no SOMA",
   "descricao": "Cinco sons para relaxar, um por dia ou no seu ritmo. É uma jornada de relaxamento, não de aprendizagem.",
   "objetivo": "Experimentar os sons do SOMA, um por dia ou no seu ritmo.",
   "categoria": "sons-para-relaxar",
   "icone": "route",
   "capa": null,
   "disponivel": true,
   "experiencias": [
    "soltar-os-ombros",
    "tambor-do-coracao",
    "floresta-ao-amanhecer",
    "preludio-em-do-maior",
    "ceu-estrelado"
   ],
   "tipo": "relaxamento"
  },
  {
   "id": "sete-manhas",
   "nome": "Sete manhãs de despertar",
   "descricao": "Uma experiência curta por manhã para começar o dia com intenção.",
   "categoria": "emocoes",
   "icone": "sunrise",
   "disponivel": false,
   "planejadas": 7,
   "experiencias": [],
   "tipo": "aprendizagem"
  },
  {
   "id": "conversas-com-pensadores",
   "nome": "Conversas com grandes pensadores",
   "descricao": "Catorze encontros com ideias de filósofos de diferentes épocas.",
   "categoria": "filosofia",
   "icone": "book-open",
   "disponivel": false,
   "planejadas": 14,
   "experiencias": [],
   "tipo": "aprendizagem"
  },
  {
   "id": "relacao-com-dinheiro",
   "nome": "Minha relação com o dinheiro",
   "descricao": "Vinte e uma experiências sobre crenças, organização e escolhas.",
   "categoria": "prosperidade",
   "icone": "sprout",
   "disponivel": false,
   "planejadas": 21,
   "experiencias": [],
   "tipo": "aprendizagem"
  },
  {
   "id": "primeira-semana",
  "imagem": "jornada-nova-descoberta",
   "nome": "Uma nova descoberta: você",
   "descricao": "A primeira jornada gratuita de autoconhecimento, em sete dias. Em preparação.",
   "objetivo": "Começar a aprender pelo som, no seu ritmo.",
   "categoria": "desenvolvimento",
   "icone": "sunrise",
   "capa": null,
   "disponivel": false,
   "acesso": "gratuito",
   "entrada": true,
   "duracaoDias": 7,
   "planejadas": 7,
   "experiencias": [],
   "etapas": [],
   "tipo": "aprendizagem"
  }
 ]
};
