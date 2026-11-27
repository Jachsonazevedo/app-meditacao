/* Trilha do Triunfo - icones e catalogo */
const $=s=>document.querySelector(s);
const IC={
 home:"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
 lupa:"M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
 trilha:"M5 21V4M5 4h12l-2 4 2 4H5",
 mixer:"M6 4v6M6 14v6M12 4v2M12 10v10M18 4v10M18 18v2M4 12h4M10 8h4M16 16h4",
 resp:"M3 9h10a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3M3 19h6",
 play:"M7 4l13 8-13 8z", pause:"M7 4h4v16H7zM14 4h4v16h-4z",
 heart:"M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
 rep:"M4 10V8a2 2 0 0 1 2-2h12l-3-3M20 14v2a2 2 0 0 1-2 2H6l3 3",
 down:"M6 9l6 6 6-6", ok:"M5 12l5 5 9-10", mais:"M12 5v14M5 12h14", volta:"M15 6l-6 6 6 6",
 vol:"M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11", x:"M6 6l12 12M18 6L6 18",
 lua:"M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z",
 sol:"M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5",
 folha:"M5 19c0-9 5-14 15-14 0 10-5 15-14 15zM5 19l8-8",
 onda:"M2 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0",
 lotus:"M12 20c-4 0-7-2-8-6 3 0 6 2 8 6zM12 20c4 0 7-2 8-6-3 0-6 2-8 6zM12 20c-3-3-3-10 0-14 3 4 3 11 0 14z",
 foco:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
 fogo:"M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z",
 raio:"M13 2L5 14h6l-1 8 8-12h-6z",
 estrela:"M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17l-5.4 2.8 1.1-6.1L3.2 9.4l6.1-.8z",
 lamp:"M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",
 gota:"M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z",
 escudo:"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
 nota:"M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
 tambor:"M4 8c0-2 3.6-3 8-3s8 1 8 3-3.6 3-8 3-8-1-8-3zM4 8v8c0 2 3.6 3 8 3s8-1 8-3V8M8 11v7M16 11v7",
 cesta:"M4 10h16l-2 10H6zM8 10l4-6 4 6"
};
const ic=(n,fill)=>`<svg viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${IC[n]}"/></svg>`;

/* ---------- o catálogo ---------- */
const TEMAS={
 /* SOLTAR */
 estresse:{g:'s',n:'Soltar o estresse',f:'Para tirar dos ombros o peso do dia.',i:'gota',c:['#8fd3ff','#2a6f9d'],som:'chuva',
  p:[[3,'Soltar os ombros','audio/soltar-os-ombros-musica.mp3'],[7,'Tirar o peso do dia'],[15,'Corpo solto, mente leve'],[25,'Banho de calma']]},
 ansiedade:{g:'s',n:'Acalmar a ansiedade',f:'Para quando o coração acelera e a preocupação não para.',i:'resp',c:['#7fd6c2','#1f7f73'],som:'mar',
  p:[[2,'Respire e desacelere'],[7,'Voltar para o agora'],[15,'Coração tranquilo'],[25,'Porto seguro']]},
 raiva:{g:'s',n:'Esfriar a raiva',f:'Para esfriar a cabeça antes de falar ou decidir.',i:'fogo',c:['#ffb199','#b5493a'],som:'tambor',
  p:[[2,'Esfriar a cabeça'],[7,'Deixar a raiva passar'],[15,'Do fogo à calma'],[25,'Paz depois da tempestade']]},
 rancor:{g:'s',n:'Soltar o rancor e a mágoa',f:'Para deixar ir o que pesa há muito tempo.',i:'folha',c:['#c8b6a6','#6b5a7a'],som:'padB',
  p:[[2,'Abrir a mão'],[7,'Soltar o que pesa'],[15,'Deixar ir'],[25,'Fazer as pazes por dentro']]},
 medo:{g:'s',n:'Atravessar o medo',f:'Para sentir o chão firme debaixo dos pés.',i:'escudo',c:['#9aa7d9','#39407f'],som:'padA',
  p:[[2,'Chão firme'],[7,'Estou seguro agora'],[15,'Um passo de cada vez'],[25,'Coragem tranquila']]},
 tristeza:{g:'s',n:'Levantar o ânimo',f:'Para os dias pesados, com carinho e sem pressa.',i:'sol',c:['#ffd3a1','#b56a4a'],som:'padC',
  p:[[2,'Um respiro de luz'],[7,'Dias pesados também passam'],[15,'Aquecer o coração'],[25,'Voltar a sorrir']]},
 mente:{g:'s',n:'Esvaziar a mente',f:'Para quando a cabeça está cheia e não desliga.',i:'onda',c:['#8f9bff','#2b2f77'],som:'padB',
  p:[[2,'Pausa de 2 minutos'],[7,'Esvaziar a cabeça'],[15,'Descanso profundo'],[25,'Mente em águas calmas']]},
 dormir:{g:'s',n:'Dormir melhor',f:'Para ouvir já deitado, com a luz apagada.',i:'lua',c:['#7c86d9','#23265e'],som:'padB',
  p:[[7,'Desligar o dia'],[15,'Corpo pesado, sono leve'],[30,'Chuva para adormecer'],[60,'Noite inteira de calma']]},
 /* VIBRAR */
 amor:{g:'v',n:'Vibrar no amor',f:'Para aquecer o coração, começando por você.',i:'heart',c:['#ffb3c7','#b8456b'],som:'padC',
  p:[[2,'Um sorriso por dentro'],[7,'Carinho por mim'],[15,'Coração aberto'],[25,'Amor que transborda']]},
 alegria:{g:'v',n:'Vibrar na alegria',f:'Para acender a leveza e a vontade de viver.',i:'sol',c:['#ffe08a','#d98a2b'],som:'bach',
  p:[[2,'Acender a alegria'],[7,'Leveza'],[15,'Alegria de viver'],[25,'Festa por dentro']]},
 gratidao:{g:'v',n:'Vibrar na gratidão',f:'Para lembrar do que já é bom na sua vida.',i:'lotus',c:['#f4a6d7','#7d3aa0'],som:'padA',
  p:[[2,'Três coisas boas'],[7,'Obrigado pelo dia'],[15,'Coração agradecido'],[25,'Gratidão pela minha história']]},
 prosperidade:{g:'v',n:'Vibrar na prosperidade',f:'Para treinar a mente a enxergar caminhos e oportunidades.',i:'estrela',c:['#f1e08a','#a8842a'],som:'padC',
  p:[[2,'Eu mereço coisas boas'],[7,'Portas abertas'],[15,'Mente próspera'],[25,'O caminho se abre']]},
 abundancia:{g:'v',n:'Vibrar na abundância',f:'Para notar o quanto já existe à sua volta.',i:'cesta',c:['#b8e986','#4f8f3a'],som:'floresta',
  p:[[2,'Já tenho muito'],[7,'Mesa farta'],[15,'Rio que não seca'],[25,'Abundância na minha vida']]},
 saude:{g:'v',n:'Saúde e vitalidade',f:'Para cuidar de você com atenção e carinho.',i:'folha',c:['#a8e6a1','#3b8f6a'],som:'floresta',
  p:[[2,'Respirar com vontade'],[7,'Cuidar de mim'],[15,'Corpo forte, mente calma'],[25,'Vitalidade']]},
 coragem:{g:'v',n:'Confiança e coragem',f:'Para entrar no dia de peito aberto.',i:'trilha',c:['#ffb37a','#c2552d'],som:'tambor',
  p:[[2,'Peito aberto'],[7,'Eu dou conta'],[15,'Força tranquila'],[25,'O dia do meu triunfo']]},
 motivacao:{g:'v',n:'Energia e disposição',f:'Para acordar o corpo e começar bem.',i:'raio',c:['#f3d9b1','#c9813f'],som:'tambor',
  p:[[2,'Acordar o corpo'],[7,'Energia para o dia'],[15,'Corpo aceso'],[25,'Pronto para o dia']]},
 presenca:{g:'v',n:'Presença',f:'Para viver o dia de hoje, com o corpo e a mente no mesmo lugar.',i:'foco',c:['#9fe0d0','#2f8f8a'],som:'padA',
  p:[[2,'Um minuto aqui'],[7,'Os cinco sentidos'],[15,'Corpo presente'],[25,'Só este momento']]},
 /* ENTENDER */
 saber:{g:'e',n:'Entenda a sua mente',f:'Conversas curtas, em palavras simples. Cada uma termina com uma prática.',i:'lamp',c:['#c9c2ff','#4a4fa3'],som:'padA',
  p:[[5,'A mente é como um rio'],[5,'O piloto automático'],[6,'Por que a preocupação volta'],[6,'O corpo fala primeiro'],[7,'Trocar o disco'],[7,'Onde vai a atenção, cresce']]},
 /* COLEÇÕES */
 tamborc:{g:'c',n:'Tambor e respiração',f:'Respire no som do tambor. Uma batida por segundo, como um coração calmo.',i:'tambor',c:['#e0a070','#7a3b2a'],som:'tambor',
  p:[[3,'Respire no som do tambor'],[7,'Tambor do coração'],[15,'Batida que acalma'],[25,'Tambor e água']]},
 classicos:{g:'c',n:'Clássicos que acalmam',f:'Obras de mestres, em arranjos lentos feitos para descansar.',i:'nota',c:['#d9c7a3','#6d5a3a'],som:'bach',
  p:[[5,'Bach · Prelúdio em dó maior'],[6,'Bach · Ária na corda sol'],[7,'Beethoven · Sonata ao Luar'],[8,'Pachelbel · Cânone'],[6,'Satie · Gymnopédie nº 1'],[5,'Debussy · Clair de Lune']]}
};
const PRAT={};Object.entries(TEMAS).forEach(([k,t])=>t.p.forEach(([min,n,arq],i)=>PRAT[k+'-'+i]={id:k+'-'+i,tema:k,t:n,min,arquivo:arq||null}));
const grupo=g=>Object.keys(TEMAS).filter(k=>TEMAS[k].g===g);
const ESTADOS=[['Agitado','mente'],['Preocupado','ansiedade'],['Estressado','estresse'],['Com raiva','raiva'],['Triste','tristeza'],['Com medo','medo'],['Sem sono','dormir'],['Sem ânimo','motivacao'],['Estou bem','gratidao']];
const MOMENTOS=[['Ao acordar','motivacao'],['Pausa no trabalho','estresse'],['Fim de tarde','presenca'],['Antes de dormir','dormir']];
const JORNADAS=[
 {id:'sono',n:'7 noites para dormir melhor',i:'lua',c:['#7c86d9','#23265e'],t:['dormir','mente','estresse']},
 {id:'prosp',n:'7 dias de prosperidade',i:'estrela',c:['#f1e08a','#a8842a'],t:['prosperidade','abundancia','gratidao']},
 {id:'leve',n:'7 dias para soltar o rancor',i:'folha',c:['#c8b6a6','#6b5a7a'],t:['rancor','raiva','amor']},
 {id:'energia',n:'7 manhãs de energia',i:'raio',c:['#f3d9b1','#c9813f'],t:['motivacao','coragem','alegria']},
 {id:'calma',n:'7 dias de coração calmo',i:'resp',c:['#7fd6c2','#1f7f73'],t:['ansiedade','presenca','medo']}];
const diaJornada=(j,d)=>PRAT[j.t[d%3]+'-'+[0,1,1,1,2,2,2][d]];
const ETAPAS=[
 {n:'Acalmar',d:'Respirar e soltar o corpo.',t:['mente','estresse','presenca']},
 {n:'Perceber',d:'Notar pensamentos e emoções sem brigar com eles.',t:['presenca','saber','ansiedade']},
 {n:'Renovar',d:'Soltar o que pesa e ensaiar o novo.',t:['rancor','coragem','prosperidade']},
 {n:'Elevar',d:'Gratidão, alegria e amor sentidos no corpo.',t:['gratidao','amor','alegria']}];
const SONS_MIX=[['chuva','Chuva'],['mar','Mar'],['cachoeira','Cachoeira'],['floresta','Floresta'],['passaros','Pássaros'],['tambor','Tambor'],['padA','Piano suave'],['bach','Bach lento']];
const RESP={
 leve:{n:'Leve (4 e 8)',d:'Puxe o ar em 4 tempos e solte devagar em 8, como quem sopra uma vela sem apagar.',f:[['Puxe o ar',4,1],['Solte devagar',8,.55]]},
 coer:{n:'Igual (5 e 5)',d:'Puxe o ar em 5 tempos e solte em 5, sem parar. Ritmo calmo, como o vaivém do mar.',f:[['Puxe o ar',5,1],['Solte o ar',5,.55]]},
 quad:{n:'Quadrada',d:'Quatro tempos iguais: puxe, segure, solte, segure. Ajuda a recuperar a concentração.',f:[['Puxe o ar',4,1],['Segure',4,1],['Solte o ar',4,.55],['Segure',4,.55]]}
};

