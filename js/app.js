/* Trilha do Triunfo - telas (desenho v4, 26/11/2026)
   Depende de js/base.js (ícones e catálogo) e js/som.js (motor de som provisório). */
Object.assign(IC,{
 bib:"M4 5h4v14H4zM10 5h4v14h-4zM16.5 6l3.5 1-3 12-3.5-1z",
 user:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-6 8-6s8 2 8 6",
 apaga:"M9 6h11v12H9l-6-6zM13 10l4 4M17 10l-4 4",
 cam:"M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z",
 lapis:"M4 20l1-4L16 5l3 3L8 19zM14 7l3 3",
 lixo:"M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13",
 cadeado:"M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3",
 relogio:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
 info:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.5v.5",
 celular:"M7 3h10v18H7zM11 18h2",
 seta:"M9 6l6 6-6 6",
 menu:"M4 7h16M4 12h16M4 17h10",
 fone:"M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z",
 olhos:"M3 11c2.500 3.500 5.500 3.500 8 0M13 11c2.500 3.500 5.500 3.500 8 0M5 14.500l-1 1.500M9 15.500V17M15 15.500V17M19 14.500l1 1.500",
 /* ícones dos temas: cada desenho conta o que o tema faz */
 sono:"M19 14.500A7.500 7.500 0 0 1 9.500 5a7.500 7.500 0 1 0 9.500 9.500zM15 3h4l-4 4h4M4.500 4v2.400M3.300 5.200h2.400",
 esfria:"M12 2c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 1-5 1-9zM12 19a2.300 2.300 0 0 1-2.300-2.300c0-1.600 2.300-3.900 2.300-3.900s2.300 2.300 2.300 3.900A2.300 2.300 0 0 1 12 19z",
 ombros:"M12 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM4 21v-2.500c0-3.800 3-5.500 8-5.500s8 1.700 8 5.500V21M4.500 4v5M2.800 7.300l1.700 1.700 1.700-1.700M19.500 4v5M17.800 7.300l1.700 1.700 1.700-1.700",
 pulso:"M12 20.500s-8-5-8-11.200A4.500 4.500 0 0 1 12 6.500a4.500 4.500 0 0 1 8 2.800c0 6.200-8 11.200-8 11.200zM6.500 11.500h2.700l1.500-3 2.600 6 1.500-3h2.700",
 elo:"M9.500 8H7a4 4 0 0 0 0 8h2.500M14.500 8H17a4 4 0 0 1 0 8h-2.500M12 3.500V6M12 18v2.500M8.700 4.500l1 1.800M15.300 4.500l-1 1.800",
 firme:"M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5",
 nascer:"M3 19h18M6.500 19a5.500 5.500 0 0 1 11 0M12 6v3.500M4.800 9.800l2.300 2.300M19.200 9.800l-2.300 2.300M2 15h2.200M19.800 15H22M9.500 4.500L12 2l2.500 2.500",
 cabeca:"M8 21v-4H6.500a2 2 0 0 1-2-2v-2.500L3 11.500l1.600-2.700A7.500 7.500 0 1 1 17 15v6M9 8.500c1-1 2 1 3 0s2 1 3 0M9 11.500c1-1 2 1 3 0s2 1 3 0",
 ideia:"M8 21v-4H6.500a2 2 0 0 1-2-2v-2.500L3 11.500l1.600-2.700A7.500 7.500 0 1 1 17 15v6M12 5.800a2.800 2.800 0 0 0-1.500 5.200v1.500h3V11A2.800 2.800 0 0 0 12 5.800zM10.800 14.300h2.400",
 coracoes:"M10 19s-7-4.300-7-9.500A3.800 3.800 0 0 1 10 7.300a3.800 3.800 0 0 1 7 2.200C17 14.700 10 19 10 19zM17.500 4.200c.8-1 2.200-1 3-.2s.8 2.200 0 3L17.500 10l-1.200-1.200",
 sorriso:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8.500 9.500v1M15.500 9.500v1M7.500 14c1.300 2.700 7.700 2.700 9 0",
 receber:"M12 11.500s-4-2.500-4-5.300A2.300 2.300 0 0 1 12 4.800a2.300 2.300 0 0 1 4 1.400c0 2.800-4 5.300-4 5.300zM3 13.500c1.500 4.500 5 7 9 7s7.500-2.500 9-7M3 13.500h3M18 13.500h3",
 broto:"M12 21v-9M12 12c0-4-3-6.500-7.500-6.500C4.500 9.500 7.500 12 12 12zM12 15.500c0-3.300 2.700-5.500 7.500-5.500 0 3.300-3 5.500-7.500 5.500zM6 21h12",
 arvore:"M12 21v-6M12 15a6 6 0 1 1 0-12 6 6 0 0 1 0 12zM9.500 7.500v1M14.300 6.500v1M12 10.500v1M15 11v1M8 21h8",
 maca:"M12 7.500c-3-2-7 0-7 5s3 8.500 5 8.500c1 0 1-.5 2-.5s1 .5 2 .5c2 0 5-3.500 5-8.500s-4-7-7-5zM12 7.500C12 5.500 13 3.500 15 3",
 cume:"M2 20.500l7-12 4 6 2-3 7 9zM9 8.500V3l4.500 1.700L9 6.400",
 energia:"M13 2.500l-7.500 10.500h5l-1 8.500 8-11.500h-5zM3 6.500l1.500 1M2.500 17h2M19.500 18.500l1.500 1M20 5l1.500-1",
 pino:"M12 21.500s-7-6-7-11.500a7 7 0 0 1 14 0c0 5.500-7 11.500-7 11.500zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
 tamborB:"M4 10c0-1.700 3.600-3 8-3s8 1.300 8 3-3.600 3-8 3-8-1.300-8-3zM4 10v7c0 1.700 3.600 3 8 3s8-1.300 8-3v-7M8 12.500V19M16 12.500V19M3 3l6 4.500M21 3l-6 4.500"
});
const ICONE={estresse:'ombros',ansiedade:'pulso',raiva:'esfria',rancor:'elo',medo:'firme',tristeza:'nascer',mente:'cabeca',dormir:'sono',
 amor:'coracoes',alegria:'sorriso',gratidao:'receber',prosperidade:'broto',abundancia:'arvore',saude:'maca',coragem:'cume',motivacao:'energia',
 presenca:'pino',saber:'ideia',tamborc:'tamborB',classicos:'nota'};
Object.keys(ICONE).forEach(k=>{if(TEMAS[k])TEMAS[k].i=ICONE[k]});
JORNADAS.forEach(j=>{j.i={sono:'sono',prosp:'broto',leve:'elo',energia:'energia',calma:'pulso'}[j.id]||j.i});

/* ---------- cores: frias para acalmar e soltar, quentes para vibrar ---------- */
const COR={
 estresse:['#7cc4ff','#1f5f9a'],ansiedade:['#7fd6c2','#17756b'],raiva:['#a9b8ff','#3a3f9a'],rancor:['#b9b3d9','#4a4670'],
 medo:['#9ab0d9','#2f3f78'],tristeza:['#c7a8ff','#5a3f9a'],mente:['#8f9bff','#2b2f77'],dormir:['#7c86d9','#1c1f52'],
 amor:['#ff9fb8','#b0325f'],alegria:['#ffe08a','#d98a2b'],gratidao:['#ffb3a0','#b5486a'],prosperidade:['#f5d976','#a87a1f'],
 abundancia:['#c9e07a','#5f8f2a'],saude:['#a8e6a1','#2f8f5a'],coragem:['#ff9966','#c2401f'],motivacao:['#ffc27a','#d2691e'],
 presenca:['#9fe0c0','#2f8f6a'],saber:['#d9d2ff','#5a55b0'],tamborc:['#e0a070','#7a3b2a'],classicos:['#e3d3ae','#6d5a3a']};
Object.keys(COR).forEach(k=>{if(TEMAS[k])TEMAS[k].c=COR[k]});
const arte=c=>`background:radial-gradient(circle at 22% 18%,${c[0]} 0,transparent 58%),radial-gradient(circle at 92% 96%,${c[0]}88 0,transparent 52%),linear-gradient(155deg,${c[1]},#15172f)`;
const OURO=['#f5d976','#6a4fc0'];

/* ---------- dados guardados no aparelho ---------- */
const K='trilha_v1';
const dia=(off=0)=>{const d=new Date();d.setDate(d.getDate()+off);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let S=null;try{S=JSON.parse(localStorage.getItem(K))}catch(e){}
S=Object.assign({dias:{},favs:[],mixes:[],passo:0,voz:'f',aviso:false,feitoEm:'',nome:'',pin:'',foto:'',trilhas:[],recentes:[]},S||{});
if(S.minha){if(S.minha.length&&!S.trilhas.length)S.trilhas.push({id:'t'+Date.now(),nome:'Minha trilha',itens:S.minha});delete S.minha}
const gravar=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){toast('Sem espaço para guardar neste aparelho')}};
const credita=()=>{S.dias[dia()]=(S.dias[dia()]||0)+1;if(S.dias[dia()]%10===0)gravar()};
const mmss=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
const minutos=m=>m===60?'1 hora':m+' min';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let tT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),2600)}
const Q=new URLSearchParams(location.search);

/* ---------- peças de tela ---------- */
const fig=i=>`<span class="fig">${ic(i)}</span>`;
const avatar=g=>`<span class="avatar ${g?'g':''}">${S.foto?`<img src="${S.foto}" alt="">`:esc((S.nome||'?').trim().charAt(0).toUpperCase())}</span>`;
const em=i=>`<span class="em">${ic(i)}</span>`;
const poster=k=>{const t=TEMAS[k];return `<button class="poster" style="${arte(t.c)}" data-a="tema" data-k="${k}">${em(t.i)}<b>${t.n}</b></button>`};
const quad=p=>{const t=TEMAS[p.tema];return `<button class="quad" style="${arte(t.c)}" data-a="tocar" data-id="${p.id}"><span class="lin">${em(t.i)}<span class="selo">${minutos(p.min)}</span></span><b>${p.t}</b></button>`};
const larga=j=>`<button class="larga" style="${arte(j.c)}" data-a="jornada" data-k="${j.id}"><span class="lin">${em(j.i)}<span class="selo">7 dias</span></span><b>${j.n}</b></button>`;
const bloco=k=>{const t=TEMAS[k];return `<button class="bloco" style="background:linear-gradient(140deg,${t.c[1]},${t.c[0]})" data-a="tema" data-k="${k}"><span>${t.n}</span>${em(t.i)}</button>`};
const escolhas=()=>`<button class="escolha" style="${arte(COR.saber)}" data-a="tocar" data-id="saber-0">${em('ideia')}<span><b>Entender a minha mente</b><span>Uma conversa de 5 minutos. Bom para começar.</span></span>${ic('seta')}</button>
 <button class="escolha" style="${arte(COR.estresse)}" data-a="tocar" data-id="estresse-0">${em('ombros')}<span><b>Sentir a primeira calma</b><span>3 minutos para soltar o corpo e relaxar.</span></span>${ic('seta')}</button>`;
const emTrilha=id=>S.trilhas.some(t=>t.itens.includes(id));
function linha(p,o={}){const t=TEMAS[p.tema],toca=P.faixa&&P.faixa.id===p.id&&P.tocando;
 return `<div class="row ${toca?'tocando':''}">
  ${o.n?`<span class="num">${toca?'♪':o.n}</span>`:`<button class="thumb" style="${arte(t.c)}" data-a="tocar" data-id="${p.id}" ${o.fila?`data-fila="${o.fila}"`:''} aria-label="Ouvir ${p.t}">${ic('play',1)}</button>`}
  <button class="info" data-a="tocar" data-id="${p.id}" ${o.fila?`data-fila="${o.fila}"`:''}>${o.rot?`<span class="mut sm">${o.rot}</span>`:''}<b>${p.t}</b><span class="mut sm">${minutos(p.min)}${o.tema?' · '+t.n:''}</span></button>
  ${o.tirar?`<button class="icb" data-a="tirar" data-id="${p.id}" aria-label="Tirar desta trilha">${ic('x')}</button>`
   :`<button class="icb ${emTrilha(p.id)?'ok':''}" data-a="add" data-id="${p.id}" aria-label="Pôr numa trilha">${ic(emTrilha(p.id)?'ok':'mais')}</button>`}</div>`}

/* ---------- navegação ---------- */
const TABS=[['inicio','Início','home'],['buscar','Buscar','lupa'],['trilhas','Minha trilha','bib'],['perfil','Perfil','user']];
let tela='inicio',aba='inicio',pilha=[],temaAtual='mente',jornAtual='sono',listaAtual='',tempo=0,filtro='tudo';
const amb=c=>$('#app').style.setProperty('--amb',c);
function ir(t){tela=t;if(TABS.some(x=>x[0]===t)){aba=t;pilha=[]}
 document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id==='t-'+t));
 $('#tabs').innerHTML=TABS.map(([k,n,i])=>`<button data-a="aba" data-t="${k}" class="${k===aba?'on':''}">${ic(i)}<span>${n}</span></button>`).join('');
 pinta();$('#t-'+t).scrollTop=0}
function abre(t){pilha.push(tela);ir(t)}
function voltar(){ir(pilha.pop()||aba)}
const TELAS={inicio:rInicio,buscar:rBusca,trilhas:rTrilhas,perfil:rPerfil,tema:rTema,jornada:rJornada,oficial:rOficial,lista:rLista,mixer:rMixer,resp:rResp};
function pinta(){TELAS[tela]()}
const btVolta=()=>`<button class="volta" data-a="voltar" aria-label="Voltar">${ic('volta')}</button>`;

/* ---------- início ---------- */
function agora(){const h=Q.get('hora')!==null?+Q.get('hora'):new Date().getHours();
 return h>=5&&h<12?{oi:'Bom dia',c:'#a8642a'}:h>=12&&h<18?{oi:'Boa tarde',c:'#2a6f9d'}:{oi:'Boa noite',c:'#3a3f9a'}}
function passoHoje(){const d=Math.min(S.passo,27),e=Math.floor(d/7),tema=ETAPAS[e].t[d%3];return{d,e,p:PRAT[tema+'-1']}}
function rInicio(){const a=agora(),h=passoHoje(),t=TEMAS[h.p.tema];amb(a.c);
 const cab=`<div class="topo"><button class="redondo" data-a="gaveta" aria-label="Abrir o menu">${ic('menu')}</button><div style="flex:1"><span class="mut sm">${a.oi}</span><b>${esc(S.nome||'Boas-vindas')}</b></div><button data-a="aba" data-t="perfil" aria-label="Meu perfil">${avatar()}</button></div>
 <div class="chips">${[['tudo','Tudo'],['s','Soltar'],['v','Vibrar'],['e','Entender'],['som','Só sons'],['resp','Respirar']].map(([k,n])=>`<button class="chip ${filtro===k?'on':''}" data-a="filtro" data-k="${k}">${n}</button>`).join('')}</div>`;
 if(filtro==='s'||filtro==='v'){$('#t-inicio').innerHTML=cab+`<h2>${filtro==='s'?'Soltar<small>Para baixar o que está demais.</small>':'Vibrar<small>Para aumentar o que faz bem.</small>'}</h2><div class="grid">${grupo(filtro).map(poster).join('')}</div>`;return}
 if(filtro==='e'){$('#t-inicio').innerHTML=cab+`<h2>Entender<small>A mente e o corpo, em palavras simples.</small></h2>${TEMAS.saber.p.map((_,i)=>linha(PRAT['saber-'+i],{n:i+1})).join('')}`;return}
 const rec=S.recentes.map(id=>PRAT[id]).filter(Boolean);
 const top=['prosperidade','ansiedade','dormir','estresse','abundancia','amor'];
 $('#t-inicio').innerHTML=cab+`
 ${rec.length?'':`<h2>Comece por aqui<small>Escolha a sua primeira experiência. É só ouvir.</small></h2>${escolhas()}<h2>Depois, siga a sua jornada<small>Um passo por dia na Trilha do Triunfo.</small></h2>`}
 <div class="bill" style="${arte(t.c)};${rec.length?'':'margin-top:0'}">${fig(t.i)}
  <span class="eyebrow">${S.feitoEm===dia()?'Hoje está feito · próximo passo':'Seu passo de hoje'} · etapa ${h.e+1}, dia ${h.d%7+1}</span>
  <h3 class="serif">${h.p.t}</h3><span style="opacity:.9">${minutos(h.p.min)} · ${t.n}</span>
  <div class="ln"><button class="go" data-a="tocar" data-id="${h.p.id}">${ic('play',1)} Começar</button><button class="redondo" data-a="add" data-id="${h.p.id}" aria-label="Pôr numa trilha">${ic('mais')}</button></div></div>
 <h2>Como você está agora?</h2><div class="shelf">${ESTADOS.map(([n,k])=>`<button class="chip" data-a="tema" data-k="${k}">${n}</button>`).join('')}</div>
 ${rec.length?`<h2>Continuar ouvindo</h2><div class="shelf">${rec.map(quad).join('')}</div>`:''}
 <h2>Mude de estado em 2 minutos<small>Para quando não dá tempo de mais nada.</small></h2><div class="shelf">${['mente-0','ansiedade-0','raiva-0','motivacao-0','gratidao-0','presenca-0','amor-0','coragem-0'].map(id=>quad(PRAT[id])).join('')}</div>
 <h2>Os mais procurados</h2><div class="shelf">${top.map((k,i)=>`<div class="topn"><i>${i+1}</i>${poster(k)}</div>`).join('')}</div>
 <h2>Soltar<small>Aliviar o que pesa: estresse, raiva, rancor, insônia.</small></h2><div class="shelf">${grupo('s').map(poster).join('')}</div>
 <h2>Vibrar<small>Buscar o que faz bem: amor, alegria, prosperidade.</small></h2><div class="shelf">${grupo('v').map(poster).join('')}</div>
 <h2>Jornadas de 7 dias<small>Um passo por dia, com começo, meio e fim.</small></h2><div class="shelf">${JORNADAS.map(larga).join('')}</div>
 <h2>Som que muda o corpo<small>Sem falar muito. Só ouvir e respirar.</small></h2><div class="grid">${poster('tamborc')}${poster('classicos')}</div>
 <h2>Entenda a sua mente<small>Conversas curtas, em palavras simples.</small></h2><div class="shelf">${TEMAS.saber.p.map((_,i)=>quad(PRAT['saber-'+i])).join('')}</div>
 <p class="note">Guia de bem-estar e autoconhecimento.<br>Não substitui médico nem psicólogo.<br><button class="link" data-a="avisoAbrir">Avisos importantes</button></p>`}

/* ---------- buscar ---------- */
const CH={dormir:'sono insonia noite',ansiedade:'preocupacao nervoso calma panico',estresse:'tensao cansaco calma trabalho',tristeza:'triste desanimo depressao',prosperidade:'dinheiro riqueza sucesso',abundancia:'riqueza fartura',raiva:'irritacao nervoso briga',rancor:'perdao perdoar ressentimento',mente:'relaxar pensamentos calma',amor:'carinho autoestima',coragem:'autoestima seguranca',motivacao:'animo manha',saber:'cerebro pensamento aula',medo:'inseguranca',presenca:'atencao plena meditacao',tamborc:'coracao batida',classicos:'musica classica piano'};
const semAcento=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
function rBusca(){amb('#2b2f55');const q=semAcento($('#busca').value.trim());
 if(q){const l=Object.values(PRAT).filter(p=>semAcento(p.t+' '+TEMAS[p.tema].n+' '+TEMAS[p.tema].f+' '+(CH[p.tema]||'')).includes(q)).slice(0,30);
  $('#buscaCorpo').innerHTML=`<h2>${l.length?l.length+(l.length===1?' resultado':' resultados'):'Nada encontrado'}</h2>${l.length?l.map(p=>linha(p,{tema:1})).join(''):'<p class="mut">Tente outra palavra, como "calma", "sono" ou "amor".</p>'}`;return}
 $('#buscaCorpo').innerHTML=`<h2>Momentos do dia</h2><div class="shelf">${MOMENTOS.map(([n,k])=>`<button class="chip" data-a="tema" data-k="${k}">${n}</button>`).join('')}</div>
 <h2>Navegar por tudo</h2><div class="grid">${Object.keys(TEMAS).map(bloco).join('')}</div>
 <h2>Jornadas de 7 dias</h2><div class="shelf">${JORNADAS.map(larga).join('')}</div>
 <h2>Ferramentas</h2><div class="grid"><button class="bloco" style="background:linear-gradient(140deg,#17756b,#7fd6c2)" data-a="abre" data-t="resp">Respirar agora${fig('resp')}</button><button class="bloco" style="background:linear-gradient(140deg,#3a3f9a,#b9a8ff)" data-a="abre" data-t="mixer">Só sons, sem voz${fig('mixer')}</button></div>`}

/* ---------- página de tema e de jornada ---------- */
function cabeca(c,i,titulo,sub,idPlay,fila){return `${btVolta()}<div class="capaG" style="${arte(c)}">${ic(i)}</div><h1>${titulo}</h1><p class="mut" style="margin:6px 0 0">${sub}</p>`}
function rTema(){const t=TEMAS[temaAtual],todas=t.p.map((_,i)=>PRAT[temaAtual+'-'+i]);amb(t.c[1]);
 const fx=[[0,'Todas'],[2,'Até 5 min'],[7,'Até 10 min'],[15,'15 a 20 min'],[25,'25 min ou mais']];
 const cabe=p=>tempo===0||(tempo===2&&p.min<=5)||(tempo===7&&p.min>5&&p.min<=10)||(tempo===15&&p.min>10&&p.min<=20)||(tempo===25&&p.min>20);
 const l=todas.filter(cabe);
 $('#t-tema').innerHTML=cabeca(t.c,t.i,t.n,t.f)+`
 <div class="acoes"><span class="mut sm">${todas.length} práticas · de ${todas[0].min} a ${minutos(todas[todas.length-1].min)}</span><span class="sp"></span>
  <button class="playG" data-a="tocar" data-id="${(l[0]||todas[0]).id}" data-fila="tema:${temaAtual}" aria-label="Ouvir">${ic('play',1)}</button></div>
 <div class="chips" style="margin-bottom:8px">${fx.map(([v,n])=>`<button class="chip ${tempo===v?'on':''}" data-a="tempo" data-v="${v}">${n}</button>`).join('')}</div>
 ${l.length?l.map((p,i)=>linha(p,{n:i+1})).join(''):'<p class="mut">Não há prática com esse tempo aqui. Toque em "Todas".</p>'}
 ${temaAtual==='classicos'?'<p class="note">Obras em domínio público, em arranjos próprios.</p>':''}`}
function rJornada(){const j=JORNADAS.find(x=>x.id===jornAtual);amb(j.c[1]);
 $('#t-jornada').innerHTML=cabeca(j.c,j.i,j.n,'Uma prática por dia. Faça no seu horário.')+`
 <div class="acoes"><span class="mut sm">7 dias</span><span class="sp"></span><button class="playG" data-a="tocar" data-id="${diaJornada(j,0).id}" aria-label="Começar o dia 1">${ic('play',1)}</button></div>
 ${[0,1,2,3,4,5,6].map(d=>linha(diaJornada(j,d),{rot:'Dia '+(d+1),tema:1})).join('')}`}

/* ---------- minha trilha (biblioteca) ---------- */
function numeros(){const tot=Math.round(Object.values(S.dias).reduce((a,b)=>a+b,0)/60);let seq=0,o=(S.dias[dia()]||0)>=60?0:-1;while((S.dias[dia(o)]||0)>=60){seq++;o--}return{tot,seq}}
function cartaoLista(a,dados,capa,nome,sub){return `<button class="row" style="width:100%" data-a="${a}" ${dados}>${capa}<span class="info"><b>${nome}</b><span class="mut sm">${sub}</span></span><span class="icb">${ic('seta')}</span></button>`}
function rTrilhas(){amb('#4a3f8a');const p=Math.min(S.passo,28);
 $('#t-trilhas').innerHTML=`<div class="acoes" style="margin-top:0"><h1>Minha trilha</h1><span class="sp"></span><button class="redondo" data-a="novaTrilha" aria-label="Criar uma trilha">${ic('mais')}</button></div>
 <button class="bill" style="${arte(OURO)};min-height:210px;width:100%;text-align:left;margin-top:14px" data-a="abre" data-t="oficial">${fig('trilha')}
  <span class="eyebrow">Caminho guiado · 28 dias</span><h3 class="serif">Trilha do Triunfo</h3>
  <span style="opacity:.92">${p===0?'Comece pelo primeiro passo':p>=28?'Concluída. Parabéns!':p+' de 28 passos'}</span><div class="barra" style="width:100%"><i style="width:${p/28*100}%"></i></div></button>
 <h2>As trilhas que eu criei</h2>
 ${S.trilhas.length?S.trilhas.map(t=>cartaoLista('lista',`data-k="${t.id}"`,`<span class="thumb" style="${arte(['#c9b8ff','#3a3f9a'])}">${ic('bib')}</span>`,esc(t.nome),t.itens.length+(t.itens.length===1?' prática':' práticas'))).join(''):'<p class="mut" style="margin-top:0">Monte a sua sequência: escolha as práticas de que mais gosta e ouça na ordem que quiser.</p>'}
 <button class="btn ghost cheio" data-a="novaTrilha" style="margin-top:10px">${ic('mais')} Criar uma trilha</button>
 <h2>Guardadas</h2>
 ${cartaoLista('lista','data-k="favs"',`<span class="thumb" style="${arte(['#ff9fb8','#b0325f'])}">${ic('heart',1)}</span>`,'Favoritas',S.favs.length+(S.favs.length===1?' prática':' práticas'))}`}
function rOficial(){amb('#6a4fc0');const h=passoHoje(),fim=S.passo>=28;
 $('#t-oficial').innerHTML=cabeca(OURO,'trilha','Trilha do Triunfo','Um passo por dia, em quatro etapas. Sem pressa.')+`<div style="height:18px"></div>
 ${ETAPAS.map((e,i)=>{const ini=i*7,feitos=Math.max(0,Math.min(7,S.passo-ini)),atual=h.e===i&&!fim,fech=S.passo<ini;
  return `<div class="box etapa ${fech?'fechada':''}"><div class="cab"><h3>${i+1}. ${e.n}</h3><span class="mut sm">${feitos===7?'concluída':fech?'ainda fechada':feitos+' de 7 dias'}</span></div>
   <div class="mut sm">${e.d}</div><div class="dots">${[0,1,2,3,4,5,6].map(d=>`<i class="${d<feitos?'f':(atual&&d===feitos?'h':'')}"></i>`).join('')}</div>
   ${atual?`<div style="margin-top:14px"><div class="sm mut">${S.feitoEm===dia()?'Hoje está feito. Próximo passo':'Passo de hoje'}</div><b>${h.p.t}</b> <span class="mut sm">· ${minutos(h.p.min)}</span>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn" data-a="tocar" data-id="${h.p.id}">${ic('play',1)} Começar</button><button class="btn ghost" data-a="feito">Marcar como feito</button></div></div>`:''}</div>`}).join('')}`}
function rLista(){const fav=listaAtual==='favs',t=fav?{nome:'Favoritas',itens:S.favs}:S.trilhas.find(x=>x.id===listaAtual);
 if(!t){voltar();return}amb(fav?'#b0325f':'#3a3f9a');const its=t.itens.map(id=>PRAT[id]).filter(Boolean),min=its.reduce((a,p)=>a+p.min,0);
 $('#t-lista').innerHTML=cabeca(fav?['#ff9fb8','#b0325f']:['#c9b8ff','#3a3f9a'],fav?'heart':'bib',esc(t.nome),its.length?its.length+(its.length===1?' prática':' práticas')+' · '+min+' min ao todo':'Ainda vazia')+`
 <div class="acoes">${fav?'':`<button class="icb" data-a="renomear" aria-label="Mudar o nome">${ic('lapis')}</button><button class="icb" data-a="apagarTrilha" aria-label="Apagar a trilha">${ic('lixo')}</button>`}<span class="sp"></span>
  ${its.length?`<button class="playG" data-a="tocar" data-id="${its[0].id}" data-fila="lista:${listaAtual}" aria-label="Ouvir a trilha">${ic('play',1)}</button>`:''}</div>
 ${its.length?its.map(p=>linha(p,{tema:1,tirar:!fav,fila:'lista:'+listaAtual})).join(''):`<p class="mut">${fav?'Toque no coração, na tela da prática, para guardá-la aqui.':'Toque no + ao lado de qualquer prática para colocá-la aqui.'}</p><button class="btn cheio" data-a="aba" data-t="buscar">Escolher práticas</button>`}`}

/* ---------- perfil ---------- */
function rPerfil(){amb('#3a3f9a');const n=numeros();
 const it=(a,i,txt,ex='')=>`<button class="item" data-a="${a}" ${ex}>${ic(i)}<span>${txt}</span>${ic('seta')}</button>`;
 $('#t-perfil').innerHTML=`<div style="text-align:center;padding-top:10px"><button data-a="foto" aria-label="Trocar a foto" style="position:relative">${avatar(1)}<span class="redondo" style="position:absolute;right:-6px;bottom:-4px;width:40px;height:40px;background:#fff;color:#12132a">${ic('cam')}</span></button>
  <h1 style="margin-top:14px">${esc(S.nome||'Seu nome')}</h1><button class="link" data-a="mudaNome">Mudar o nome</button></div>
 <div class="stats"><div class="stat"><b>${n.tot}</b><span>minutos</span></div><div class="stat"><b>${n.seq}</b><span>${n.seq===1?'dia seguido':'dias seguidos'}</span></div><div class="stat"><b>${Math.min(S.passo,28)}</b><span>de 28 passos</span></div></div>
 <h2>Preferências</h2>
 <div class="plabel" style="margin-top:0">Quem guia você</div>
 <div class="wrapchips">${[['f','Voz feminina'],['m','Voz masculina'],['0','Só a música']].map(([k,t])=>`<button class="chip ${S.voz===k?'on':''}" data-a="voz" data-k="${k}">${t}</button>`).join('')}</div>
 <div style="margin-top:16px">${it('mudaSenha','cadeado',S.pin?'Trocar a senha de 4 números':'Criar uma senha de 4 números')}${S.pin?it('tiraSenha','x','Tirar a senha'):''}
 ${it('abre','resp','Respirar agora','data-t="resp"')}${it('abre','mixer','Só sons, sem voz','data-t="mixer"')}
 ${it('instalar','celular','Instalar no celular')}${it('avisoAbrir','info','Avisos importantes')}</div>
 <p class="note">Trilha do Triunfo · versão 1<br>Seu nome, sua foto e seu progresso ficam guardados só neste aparelho.</p>`}

/* ---------- menu lateral ---------- */
function rGaveta(){const h=passoHoje();
 const it=(a,dados,i,c,txt,sub)=>`<button class="gitem" data-a="${a}" ${dados}><span class="em" style="${c?arte(c):''}">${ic(i)}</span><span><b>${txt}</b>${sub?`<small>${sub}</small>`:''}</span></button>`;
 const tema=k=>it('tema',`data-k="${k}"`,TEMAS[k].i,TEMAS[k].c,TEMAS[k].n);
 $('#gavCorpo').innerHTML=`<button class="topo" data-a="aba" data-t="perfil" style="width:100%;text-align:left;margin-bottom:14px">${avatar()}<span style="flex:1"><b>${esc(S.nome||'Boas-vindas')}</b><span class="mut sm">Ver o meu perfil</span></span></button>
 ${it('comece','','seta',OURO,'Comece por aqui','A sua primeira experiência')}
 ${it('tocar',`data-id="${h.p.id}"`,'trilha',OURO,'Meu passo de hoje',h.p.t+' · '+minutos(h.p.min))}
 ${it('abre','data-t="oficial"','bib',OURO,'Trilha do Triunfo','O caminho guiado de 28 dias')}
 <div class="plabel">Soltar · aliviar o que pesa</div>${grupo('s').map(tema).join('')}
 <div class="plabel">Vibrar · buscar o que faz bem</div>${grupo('v').map(tema).join('')}
 <div class="plabel">Entender</div>${tema('saber')}
 <div class="plabel">Ferramentas</div>${it('abre','data-t="resp"','resp',COR.ansiedade,'Respirar agora')}${it('abre','data-t="mixer"','mixer',COR.mente,'Só sons, sem voz')}${it('avisoAbrir','','info',null,'Avisos importantes')}`;
 $('#gaveta').classList.add('on');$('#gavCorpo').scrollTop=0}
const fechaGaveta=()=>$('#gaveta').classList.remove('on');

/* ---------- folha (caixa que sobe de baixo) ---------- */
function folha(html){$('#folhaCorpo').innerHTML=html;$('#folha').classList.add('on');const i=$('#folhaCorpo input');if(i)setTimeout(()=>i.focus(),80)}
const fechaFolha=()=>$('#folha').classList.remove('on');
let addId=null;
function folhaAdd(id){addId=id;const p=PRAT[id];
 folha(`<h3>Pôr numa trilha</h3><p class="mut" style="margin:0 0 12px">${p.t}</p>
 ${S.trilhas.map(t=>{const tem=t.itens.includes(id);return `<button class="item" data-a="addEm" data-k="${t.id}">${ic(tem?'ok':'bib')}<span>${esc(t.nome)}</span><span class="mut sm">${tem?'já está · tirar':t.itens.length+' práticas'}</span></button>`}).join('')}
 <div style="display:flex;gap:8px;margin-top:16px"><input type="text" id="novaNome" placeholder="${S.trilhas.length?'Nome de uma nova trilha':'Dê um nome à sua trilha'}" maxlength="30"><button class="btn" data-a="criaEAdd">Criar</button></div>
 <button class="btn ghost cheio" data-a="fechaFolha" style="margin-top:12px">Fechar</button>`)}
function folhaNome(titulo,valor,acao,botao){folha(`<h3>${titulo}</h3><input type="text" id="txtNome" value="${esc(valor)}" maxlength="30" style="margin:12px 0"><button class="btn cheio" data-a="${acao}">${botao}</button><button class="btn ghost cheio" data-a="fechaFolha" style="margin-top:10px">Cancelar</button>`)}
function folhaSimNao(titulo,texto,acao,botao){folha(`<h3>${titulo}</h3><p class="mut">${texto}</p><button class="btn cheio" data-a="${acao}">${botao}</button><button class="btn ghost cheio" data-a="fechaFolha" style="margin-top:10px">Cancelar</button>`)}

/* ---------- entrada: boas-vindas, nome e senha de 4 números ---------- */
const PT={passo:'',buf:'',primeiro:'',erro:''};
async function embaralha(p){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('trilha-do-triunfo:'+p));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
 catch(e){let h=7;for(const c of 'tt:'+p)h=(h*31+c.charCodeAt(0))|0;return 'x'+h}}
function rPorta(){const el=$('#porta');if(!PT.passo){el.classList.remove('on');el.innerHTML='';return}el.classList.add('on');
 const pontos=`<div class="dots4">${[0,1,2,3].map(i=>`<i class="${i<PT.buf.length?'on':''}"></i>`).join('')}</div><div class="erro">${PT.erro}</div>`;
 const teclas=`<div class="keypad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-a="tecla" data-n="${n}">${n}</button>`).join('')}<span></span><button data-a="tecla" data-n="0">0</button><button data-a="apaga" aria-label="Apagar">${ic('apaga')}</button></div>`;
 const nome=esc(S.nome);
 el.innerHTML={
  boas:`<div class="logo"></div><div class="eyebrow">Trilha do Triunfo</div>
   <h1 class="serif">Conheça a sua mente.<br>Mude o seu dia.</h1>
   <p>Conversas guiadas com música para você sair do estresse e viver com mais calma, clareza e alegria. <b style="color:#fff">Você só precisa ouvir.</b></p>
   <button class="btn cheio" data-a="portaIr" data-p="nome">Começar grátis ${ic('seta')}</button>
   <div class="desce">${ic('down')}</div>
   <h2 class="serif">O que você vai aprender na jornada</h2>
   <div class="ganhos">${[['cabeca','Acalmar a mente em poucos minutos'],['esfria','Dominar o primeiro impulso, antes de reagir'],['elo','Soltar o estresse, a raiva e o rancor'],['sono','Desligar o dia e dormir melhor'],['coracoes','Vibrar no amor e na alegria'],['broto','Vibrar na prosperidade e na abundância'],['ideia','Conhecer a sua mente e o seu corpo'],['nascer','Conectar-se com a sua superinteligência: a clareza que aparece quando a mente se acalma']].map(([i,t])=>`<div>${em(i)}<span>${t}</span></div>`).join('')}</div>
   <h2 class="serif">Como funciona</h2>
   <div class="passos"><div>${em('fone')}<b>1. Coloque o fone</b><span>Sentado ou deitado, num lugar tranquilo.</span></div>
    <div>${em('pino')}<b>2. Escolha</b><span>Diga como você está e o que quer sentir.</span></div>
    <div>${em('olhos')}<b>3. Só ouça</b><span>A voz e a música guiam você. De 2 a 25 minutos.</span></div></div>
   <button class="btn cheio" data-a="portaIr" data-p="nome" style="margin-top:26px">Criar o meu acesso grátis</button>
   <p class="sm" style="margin:12px 0 0">Só o seu primeiro nome e uma senha de 4 números.</p>
   <p class="sm" style="margin:22px 0 0;opacity:.8">Guia de bem-estar e autoconhecimento. Cada pessoa tem o seu ritmo. Não substitui médico nem psicólogo.</p>`,
  nome:`<h1 class="serif" style="font-size:30px">Como podemos chamar você?</h1><p>É só o primeiro nome.</p><input type="text" id="nomeIn" maxlength="24" placeholder="Seu nome" value="${nome}" style="text-align:center;font-size:22px;margin-bottom:8px"><div class="erro">${PT.erro}</div><button class="btn cheio" data-a="portaNome">Continuar</button>`,
  pin1:`<h1 class="serif" style="font-size:28px">${nome}, crie uma senha de 4 números</h1><p>Ela abre o app neste celular.</p>${pontos}${teclas}<button class="link" data-a="portaPula" style="margin-top:18px">${PT.troca?'Cancelar':'Pular por enquanto'}</button>`,
  pin2:`<h1 class="serif" style="font-size:28px">Digite de novo para confirmar</h1><p>Os mesmos 4 números.</p>${pontos}${teclas}<button class="link" data-a="portaIr" data-p="pin1" style="margin-top:18px">Voltar</button>`,
  trava:`${avatar(1)}<h1 class="serif" style="font-size:30px;margin-top:18px">Olá, ${nome}</h1><p>Digite a sua senha de 4 números.</p>${pontos}${teclas}<button class="link" data-a="esqueci" style="margin-top:18px">Esqueci a senha</button>`
 }[PT.passo];
 el.classList.toggle('longa',PT.passo==='boas');el.scrollTop=0;
 if(PT.passo==='nome')setTimeout(()=>{const i=$('#nomeIn');if(i)i.focus()},80)}
function portaIr(p){PT.passo=p;PT.buf='';PT.erro='';rPorta()}
function portaFim(){PT.passo='';PT.troca=false;rPorta();if(!S.aviso&&Q.get('aviso')!=='0')$('#aviso').classList.add('on');pinta()}
async function tecla(n){if(PT.buf.length>=4)return;PT.buf+=n;PT.erro='';rPorta();if(PT.buf.length<4)return;
 await new Promise(r=>setTimeout(r,160));const b=PT.buf;
 if(PT.passo==='pin1'){PT.primeiro=b;portaIr('pin2')}
 else if(PT.passo==='pin2'){if(b===PT.primeiro){S.pin=await embaralha(b);gravar();toast('Senha criada');portaFim()}else{PT.passo='pin1';PT.buf='';PT.erro='Os números não foram iguais. Tente de novo.';rPorta()}}
 else if(PT.passo==='trava'){if(await embaralha(b)===S.pin)portaFim();else{PT.buf='';PT.erro='Senha diferente. Tente de novo.';rPorta()}}}

/* ---------- player ---------- */
const P={faixa:null,som:null,tocando:false,seg:0,timer:0,tmin:0,rep:false,vol:.9,fila:[],relogio:false};
const TIMERS=[5,10,15,30,60];
function criarArquivo(url,desde){const a=new Audio(url);a.preload='auto';
 if(desde>0)a.addEventListener('loadedmetadata',()=>{try{a.currentTime=desde}catch(e){}},{once:true});
 a.onended=fimDaFaixa;a.onerror=()=>toast('Não consegui tocar esta faixa');a.play().catch(()=>{});
 return{gravada:true,vol(v){a.volume=Math.max(0,Math.min(1,v))},parar(){a.onended=a.onerror=null;a.pause();a.removeAttribute('src');a.load()},
  pausar(){a.pause()},retomar(){a.play().catch(()=>{})},pos:()=>a.currentTime,dur:()=>isFinite(a.duration)?a.duration:0,
  irPara(s){try{a.currentTime=Math.max(0,Math.min(s,(a.duration||s)-.3))}catch(e){}},voltar(){a.currentTime=0;a.play().catch(()=>{})}}}
const temVozes=f=>f.arquivo&&typeof f.arquivo==='object';
const urlDe=f=>temVozes(f)?(f.arquivo[S.voz]||f.arquivo[0]):f.arquivo;
const fonte=(f,desde)=>f.arquivo?criarArquivo(urlDe(f),desde):criarSom(TEMAS[f.tema].som);
const totalSeg=()=>P.som&&P.som.gravada&&P.som.dur()?Math.round(P.som.dur()):P.faixa.min*60;
function filaDe(ref,id){if(!ref)return[id];const[tipo,k]=ref.split(':');
 const l=tipo==='tema'?TEMAS[k].p.map((_,i)=>k+'-'+i):k==='favs'?S.favs:(S.trilhas.find(t=>t.id===k)||{itens:[]}).itens;
 const i=l.indexOf(id);return i<0?[id]:l.slice(i)}
function tocar(id,ref){const f=PRAT[id];if(!f)return;mixParar();respParar();if(P.som)P.som.parar();
 P.faixa=f;P.seg=0;P.fila=filaDe(ref,id);P.som=fonte(f);P.som.vol(P.vol);P.tocando=true;
 S.recentes=[id,...S.recentes.filter(x=>x!==id)].slice(0,8);gravar();
 $('#player').classList.add('on');$('#player').scrollTop=0;pPinta();pinta()}
function pausa(){if(!P.faixa)return;
 if(P.tocando){if(P.som.pausar)P.som.pausar();else{P.som.parar();P.som=null}P.tocando=false}
 else{mixParar();respParar();if(P.som&&P.som.retomar)P.som.retomar();else{P.som=fonte(P.faixa);P.som.vol(P.vol)}P.tocando=true}pPinta();pinta()}
function pararPlayer(){if(P.tocando)pausa()}
function concluiu(id){if(id===passoHoje().p.id&&S.feitoEm!==dia()&&S.passo<28){S.passo++;S.feitoEm=dia();gravar();toast(S.passo>=28?'Trilha concluída. Parabéns!':'Passo de hoje concluído.')}}
function fimDaFaixa(){if(!P.faixa)return;const id=P.faixa.id;
 if(P.rep){P.seg=0;if(P.som&&P.som.voltar)P.som.voltar();return}
 concluiu(id);const prox=P.fila[P.fila.indexOf(id)+1];
 if(prox){const resto=P.fila;tocar(prox);P.fila=resto;return}
 if(P.som)P.som.parar();P.som=null;P.tocando=false;P.seg=0;pPinta();pinta()}
function trocaVoz(){if(!P.faixa||!temVozes(P.faixa)||!P.som||!P.som.gravada)return;
 const pos=P.som.pos(),tocava=P.tocando;P.som.parar();P.som=fonte(P.faixa,pos);P.som.vol(P.vol);if(!tocava)P.som.pausar()}
function pula(s){if(!P.faixa)return;const alvo=Math.max(0,Math.min(totalSeg()-1,P.seg+s));P.seg=alvo;if(P.som&&P.som.irPara)P.som.irPara(alvo);pTempo()}
function pPinta(){const f=P.faixa;if(!f)return;const t=TEMAS[f.tema],fav=S.favs.includes(f.id);
 $('#pAmb').style.background=`linear-gradient(180deg,${t.c[1]},transparent)`;
 $('#pCat').textContent=t.g==='s'?'Soltar':t.g==='v'?'Vibrar':t.g==='e'?'Entender':'Som';
 $('#pCapa').style.cssText=arte(t.c);$('#pCapa').innerHTML=ic(t.i);$('#pCapa').classList.toggle('parado',!P.tocando);
 $('#pTit').textContent=f.t;$('#pSub').textContent=t.n;
 $('#pNota').innerHTML=temVozes(f)?'As vozes ainda são provisórias, de computador.<br>As definitivas serão gravadas.':f.arquivo?'Música original da Trilha do Triunfo.<br>Por enquanto só a música; a voz guiada está em produção.':'Som provisório. A voz guiada e a música definitiva estão em produção.';
 $('#pPlay').innerHTML=ic(P.tocando?'pause':'play',1);
 $('#pFav').innerHTML=ic('heart',fav);$('#pFav').className='icb'+(fav?' on':'');$('#pAdd').innerHTML=ic(emTrilha(f.id)?'ok':'mais');$('#pAdd').dataset.id=f.id;
 $('#pRep').innerHTML=ic('rep');$('#pRep').style.color=P.rep?'var(--ok)':'#fff';$('#pRep').style.opacity=P.rep?1:.6;
 $('#pRel').innerHTML=ic('relogio');$('#pRel').style.color=P.tmin?'var(--ok)':'#fff';$('#pRel').style.opacity=P.tmin||P.relogio?1:.6;
 $('#pTimerArea').style.display=P.relogio||P.tmin?'block':'none';
 $('#pVoz').innerHTML=[['f','Voz feminina'],['m','Voz masculina'],['0','Só a música']].map(([k,n])=>`<button class="chip ${S.voz===k?'on':''}" data-a="voz" data-k="${k}">${n}</button>`).join('');
 const outro=P.tmin&&!TIMERS.includes(P.tmin);
 $('#pTimers').innerHTML=TIMERS.map(m=>`<button class="chip ${P.tmin===m?'on':''}" data-a="timer" data-m="${m}">${m} min</button>`).join('')+
   `<button class="chip ${outro?'on':''}" data-a="outro">${outro?P.tmin+' min':'Outro'}</button>`+(P.tmin?`<button class="chip" data-a="timer" data-m="0">Não desligar</button>`:'');
 $('#app').classList.add('comMini');const m=$('#mini');m.classList.add('on');
 m.innerHTML=`<button class="thumb" style="${arte(t.c)}" data-a="abrirPlayer" aria-label="Abrir">${ic(t.i)}</button>
  <button class="info" data-a="abrirPlayer" style="flex:1;min-width:0;text-align:left"><b style="display:block;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${f.t}</b><span class="mut sm" id="miniT">${t.n}</span></button>
  <button class="icb" data-a="pausa" style="color:#fff" aria-label="Tocar ou pausar">${ic(P.tocando?'pause':'play',1)}</button><div id="miniBar"><i></i></div>`;pTempo()}
function pTempo(){if(!P.faixa)return;const tot=totalSeg(),sk=$('#pSeek');
 sk.max=tot;if(!sk.matches(':active'))sk.value=P.seg;
 $('#pAgora').textContent=mmss(P.seg);$('#pTotal').textContent=P.timer>0?'desliga em '+mmss(P.timer):mmss(tot);
 const b=document.querySelector('#miniBar i');if(b)b.style.width=Math.min(100,P.seg/tot*100)+'%'}
function setTimer(m){P.tmin=m||0;P.timer=P.tmin*60;P.relogio=false;$('#outroBox').classList.remove('on');pPinta();if(m)toast('Desliga sozinho em '+m+' min')}

/* ---------- só sons (mixer) ---------- */
const M={sel:{},sons:{},tocando:false};
const nomeSom=k=>(SONS_MIX.find(x=>x[0]===k)||[0,k])[1];
function mixParar(){if(!M.tocando)return;Object.values(M.sons).forEach(s=>s.parar());M.sons={};M.tocando=false;if(tela==='mixer')rMixer()}
function mixTocar(){if(!Object.keys(M.sel).length){toast('Escolha pelo menos um som');return}pararPlayer();respParar();
 Object.entries(M.sel).forEach(([k,v])=>{M.sons[k]=criarSom(k);M.sons[k].vol(v)});M.tocando=true;rMixer()}
function rMixer(){amb('#3a3f9a');const ks=Object.keys(M.sel);
 $('#t-mixer').innerHTML=`${btVolta()}<h1>Só sons, sem voz</h1>
 <p class="mut" style="margin:6px 0 16px">Escolha até 3 sons e ajuste o volume de cada um.</p>
 <div class="wrapchips">${SONS_MIX.map(([k,n])=>`<button class="chip ${M.sel[k]!=null?'on':''}" data-a="mixSel" data-k="${k}">${n}</button>`).join('')}</div>
 <div class="box" style="margin-top:18px">${ks.length?ks.map(k=>`<div class="slot"><div class="top"><b>${nomeSom(k)}</b><span class="mut sm" id="mv-${k}">${Math.round(M.sel[k]*100)}%</span></div>
   <input type="range" min="0" max="100" value="${Math.round(M.sel[k]*100)}" data-mix="${k}" aria-label="Volume de ${nomeSom(k)}"></div>`).join(''):'<p class="mut" style="margin:0 0 8px">Toque nos sons acima para começar.</p>'}
  <div style="text-align:center;margin-top:8px"><button class="btn" data-a="mixPlay">${ic(M.tocando?'pause':'play',1)} ${M.tocando?'Pausar':'Ouvir'}</button></div></div>
 <h2>Guardar esta mistura</h2>
 <div style="display:flex;gap:8px"><input type="text" id="mixNome" placeholder="Dê um nome" maxlength="30"><button class="btn ghost" data-a="mixSalvar">Guardar</button></div>
 <h2>Minhas misturas</h2>
 ${S.mixes.length?S.mixes.map((m,i)=>`<div class="row"><button class="thumb" style="${arte(['#c9b8ff','#17756b'])}" data-a="mixCarregar" data-i="${i}">${ic('play',1)}</button>
  <button class="info" data-a="mixCarregar" data-i="${i}"><b>${esc(m.nome)}</b><span class="mut sm">${Object.keys(m.sons).map(nomeSom).join(' + ')}</span></button>
  <button class="icb" data-a="mixApagar" data-i="${i}" aria-label="Apagar">${ic('x')}</button></div>`).join(''):'<p class="mut">Nenhuma mistura guardada ainda.</p>'}`}

/* ---------- respiração ---------- */
let respTipo='leve',respMin=3;const R={on:false,i:0,rest:0,total:0,voz:false,vib:false,tambor:true};
function rResp(){amb('#17756b');document.querySelector('#t-resp .volta').innerHTML=ic('volta');
 $('#respTipos').innerHTML=Object.entries(RESP).map(([k,v])=>`<button class="chip ${k===respTipo?'on':''}" data-a="respTipo" data-k="${k}">${v.n}</button>`).join('');
 $('#respDesc').textContent=RESP[respTipo].d;
 $('#respDur').innerHTML=[1,3,5,10].map(m=>`<button class="chip ${m===respMin?'on':''}" data-a="respMin" data-m="${m}">${m} min</button>`).join('');
 document.querySelectorAll('.sw').forEach(b=>b.classList.toggle('on',R[b.dataset.k]));
 $('#respBtn').textContent=R.on?'Parar':'Começar'}
function respFase(){const[n,s,e]=RESP[respTipo].f[R.i];R.rest=s;const b=$('#bola');b.style.transitionDuration=s+'s';b.style.transform=`scale(${e})`;
 $('#faseNome').textContent=n;$('#faseSeg').textContent=s;
 if(R.tambor)batida(ac().destination,.6);
 if(R.vib&&navigator.vibrate)navigator.vibrate(n==='Puxe o ar'?90:[40,70,40]);
 if(R.voz&&window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(n);u.lang='pt-BR';u.rate=.85;u.volume=.9;speechSynthesis.speak(u)}}
function respComecar(){pararPlayer();mixParar();R.on=true;R.i=0;R.total=respMin*60;respFase();rResp()}
function respParar(fim){if(!R.on)return;R.on=false;const b=$('#bola');b.style.transitionDuration='1s';b.style.transform='scale(.55)';
 $('#faseNome').textContent=fim?'Muito bem':'Pronto?';$('#faseSeg').textContent=fim?'você concluiu':'toque em Começar';gravar();if(tela==='resp')rResp()}

/* ---------- relógio geral ---------- */
setInterval(()=>{
 if(P.tocando){P.seg=P.som&&P.som.gravada?Math.floor(P.som.pos()):P.seg+1;credita();
  if(P.timer>0){P.timer--;if(P.timer===0){P.tmin=0;pausa();toast('Desliguei. Bom descanso.')}}
  else if(!(P.som&&P.som.gravada)&&P.seg>=P.faixa.min*60)fimDaFaixa();
  pTempo()}
 if(M.tocando)credita();
 if(R.on){credita();R.total--;R.rest--;if(R.total<=0){respParar(true);return}
  if(R.rest<=0){R.i=(R.i+1)%RESP[respTipo].f.length;respFase()}else{$('#faseSeg').textContent=R.rest;if(R.tambor)batida(ac().destination,.28)}}
},1000);

/* ---------- toques ---------- */
let convite=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();convite=e});
const novoId=()=>'t'+Date.now().toString(36)+Math.floor(Math.random()*999);
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(!b){if(ev.target.id==='folha')fechaFolha();if(ev.target.id==='gaveta')fechaGaveta();return}const d=b.dataset;
 if(b.closest('#gaveta'))fechaGaveta();
 switch(d.a){
  case 'gaveta':rGaveta();break;
  case 'comece':folha(`<h3>Por onde você quer começar?</h3><p class="mut" style="margin:0 0 14px">Escolha a sua primeira experiência. É só ouvir.</p>${escolhas()}<button class="btn ghost cheio" data-a="fechaFolha" style="margin-top:6px">Agora não</button>`);break;
  case 'aba':filtro='tudo';if(d.t==='buscar')$('#busca').value='';ir(d.t);break;
  case 'abre':abre(d.t);break;
  case 'voltar':voltar();break;
  case 'filtro':if(d.k==='som'){abre('mixer');break}if(d.k==='resp'){abre('resp');break}filtro=d.k;rInicio();break;
  case 'tema':temaAtual=d.k;tempo=0;abre('tema');break;
  case 'jornada':jornAtual=d.k;abre('jornada');break;
  case 'lista':listaAtual=d.k;abre('lista');break;
  case 'tempo':tempo=+d.v;rTema();break;
  case 'tocar':fechaFolha();tocar(d.id,d.fila);break;
  case 'feito':S.passo=Math.min(28,S.passo+1);S.feitoEm=dia();gravar();pinta();toast(S.passo>=28?'Trilha concluída. Parabéns!':'Passo concluído. Até amanhã.');break;
  /* trilhas criadas pela pessoa */
  case 'add':folhaAdd(d.id||(P.faixa&&P.faixa.id));break;
  case 'addEm':{const t=S.trilhas.find(x=>x.id===d.k),i=t.itens.indexOf(addId);if(i<0){t.itens.push(addId);toast('Entrou em '+t.nome)}else{t.itens.splice(i,1);toast('Saiu de '+t.nome)}gravar();fechaFolha();pinta();pPinta();break}
  case 'criaEAdd':{const n=$('#novaNome').value.trim();if(!n){toast('Dê um nome à trilha');break}S.trilhas.push({id:novoId(),nome:n,itens:[addId]});gravar();fechaFolha();toast('Trilha criada');pinta();pPinta();break}
  case 'novaTrilha':folhaNome('Criar uma trilha','','criaTrilha','Criar');break;
  case 'criaTrilha':{const n=$('#txtNome').value.trim();if(!n){toast('Dê um nome à trilha');break}const t={id:novoId(),nome:n,itens:[]};S.trilhas.push(t);gravar();fechaFolha();listaAtual=t.id;abre('lista');break}
  case 'renomear':folhaNome('Mudar o nome',S.trilhas.find(x=>x.id===listaAtual).nome,'renomeia','Guardar');break;
  case 'renomeia':{const n=$('#txtNome').value.trim();if(!n)break;S.trilhas.find(x=>x.id===listaAtual).nome=n;gravar();fechaFolha();pinta();break}
  case 'apagarTrilha':folhaSimNao('Apagar esta trilha?','As práticas continuam no app. Só a sua lista é apagada.','apagaTrilha','Apagar');break;
  case 'apagaTrilha':S.trilhas=S.trilhas.filter(x=>x.id!==listaAtual);gravar();fechaFolha();voltar();break;
  case 'tirar':{const t=S.trilhas.find(x=>x.id===listaAtual);t.itens=t.itens.filter(x=>x!==d.id);gravar();pinta();break}
  case 'fechaFolha':fechaFolha();break;
  /* perfil */
  case 'foto':$('#fotoIn').click();break;
  case 'mudaNome':folhaNome('Como podemos chamar você?',S.nome,'guardaNome','Guardar');break;
  case 'guardaNome':{const n=$('#txtNome').value.trim();if(!n)break;S.nome=n;gravar();fechaFolha();pinta();break}
  case 'mudaSenha':PT.troca=true;portaIr('pin1');break;
  case 'tiraSenha':folhaSimNao('Tirar a senha?','O app vai abrir direto, sem pedir os 4 números.','semSenha','Tirar a senha');break;
  case 'semSenha':S.pin='';gravar();fechaFolha();pinta();toast('Senha retirada');break;
  case 'instalar':if(convite){convite.prompt();convite=null}else toast(/iphone|ipad/i.test(navigator.userAgent)?'No Safari: toque em Compartilhar e depois em "Adicionar à Tela de Início"':'No menu do navegador, toque em "Adicionar à tela inicial" ou "Instalar app"');break;
  case 'avisoOk':S.aviso=true;gravar();$('#aviso').classList.remove('on');break;
  case 'avisoAbrir':$('#aviso').classList.add('on');break;
  /* entrada */
  case 'portaIr':portaIr(d.p);break;
  case 'portaNome':{const n=$('#nomeIn').value.trim();if(!n){PT.erro='Escreva o seu nome para continuar.';rPorta();break}S.nome=n;gravar();portaIr('pin1');break}
  case 'portaPula':portaFim();break;
  case 'tecla':tecla(d.n);break;
  case 'apaga':PT.buf=PT.buf.slice(0,-1);rPorta();break;
  case 'esqueci':folhaSimNao('Esqueceu a senha?','Você pode apagar a senha e criar outra. Seu nome, sua foto e seu progresso continuam guardados neste aparelho.','zeraSenha','Apagar a senha e criar outra');break;
  case 'zeraSenha':S.pin='';gravar();fechaFolha();PT.troca=false;portaIr('pin1');break;
  /* player */
  case 'favAtual':{const id=P.faixa.id,i=S.favs.indexOf(id);if(i<0){S.favs.push(id);toast('Guardada nas favoritas')}else S.favs.splice(i,1);gravar();pPinta();pinta();break}
  case 'voz':if(S.voz!==d.k){S.voz=d.k;gravar();trocaVoz()}pPinta();if(tela==='perfil')rPerfil();break;
  case 'pausa':pausa();break;
  case 'pula':pula(+d.s);break;
  case 'rep':P.rep=!P.rep;pPinta();toast(P.rep?'Vai repetir ao terminar':'Não vai repetir');break;
  case 'relogio':P.relogio=!P.relogio;pPinta();if(P.relogio)setTimeout(()=>$('#player').scrollTo({top:9999,behavior:'smooth'}),60);break;
  case 'fecharPlayer':$('#player').classList.remove('on');break;
  case 'abrirPlayer':$('#player').classList.add('on');break;
  case 'timer':setTimer(+d.m);break;
  case 'outro':$('#outroBox').classList.toggle('on');$('#outroMin').focus();break;
  case 'outroOk':{const v=parseInt($('#outroMin').value,10);if(v>0&&v<=600)setTimer(v);else toast('Digite de 1 a 600 minutos');break}
  /* só sons e respiração */
  case 'mixSel':{const k=d.k;if(M.sel[k]!=null){delete M.sel[k];if(M.sons[k]){M.sons[k].parar();delete M.sons[k]}if(!Object.keys(M.sel).length)M.tocando=false}
    else if(Object.keys(M.sel).length>=3){toast('No máximo 3 sons');break}
    else{M.sel[k]=.6;if(M.tocando){M.sons[k]=criarSom(k);M.sons[k].vol(.6)}}rMixer();break}
  case 'mixPlay':M.tocando?mixParar():mixTocar();break;
  case 'mixSalvar':{const n=$('#mixNome').value.trim();if(!Object.keys(M.sel).length){toast('Escolha os sons primeiro');break}if(!n){toast('Dê um nome à mistura');break}
    S.mixes.push({nome:n,sons:{...M.sel}});gravar();rMixer();toast('Mistura guardada');break}
  case 'mixCarregar':mixParar();M.sel={...S.mixes[+d.i].sons};mixTocar();break;
  case 'mixApagar':S.mixes.splice(+d.i,1);gravar();rMixer();break;
  case 'respTipo':if(R.on)respParar();respTipo=d.k;rResp();break;
  case 'respMin':respMin=+d.m;if(R.on)R.total=respMin*60;rResp();break;
  case 'sw':R[d.k]=!R[d.k];rResp();if(d.k==='vib'&&R.vib&&!navigator.vibrate)toast('Este aparelho não vibra');break;
  case 'resp':R.on?respParar():respComecar();break;
 }});
document.addEventListener('input',ev=>{const t=ev.target;
 if(t.id==='busca')rBusca();
 if(t.id==='pSeek'&&P.faixa){P.seg=+t.value;if(P.som&&P.som.irPara)P.som.irPara(P.seg);pTempo()}
 if(t.dataset.mix){const k=t.dataset.mix,v=t.value/100;M.sel[k]=v;if(M.sons[k])M.sons[k].vol(v);$('#mv-'+k).textContent=t.value+'%'}});
document.addEventListener('keydown',ev=>{if(ev.key!=='Enter')return;const m={nomeIn:'portaNome',txtNome:null,novaNome:'criaEAdd'}[ev.target.id];
 const bt=ev.target.id==='txtNome'?document.querySelector('#folhaCorpo .btn'):m&&document.querySelector(`[data-a=${m}]`);if(bt)bt.click()});
/* foto do perfil: reduz e guarda só neste aparelho */
$('#fotoIn').addEventListener('change',ev=>{const f=ev.target.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),n=240,l=Math.min(im.width,im.height);c.width=c.height=n;
   c.getContext('2d').drawImage(im,(im.width-l)/2,(im.height-l)/2,l,l,0,0,n,n);S.foto=c.toDataURL('image/jpeg',.82);gravar();pinta();toast('Foto atualizada')};
  im.onerror=()=>toast('Não consegui abrir esta imagem');im.src=r.result};r.readAsDataURL(f);ev.target.value=''});

/* ---------- abertura ---------- */
document.querySelector('[data-a=fecharPlayer]').innerHTML=ic('down');
{const t=Q.get('tela');if(Q.get('tema')&&TEMAS[Q.get('tema')])temaAtual=Q.get('tema');
 if(Q.get('jornada')&&JORNADAS.some(j=>j.id===Q.get('jornada')))jornAtual=Q.get('jornada');
 if(Q.get('lista'))listaAtual=Q.get('lista');
 if(t&&TELAS[t]&&!TABS.some(x=>x[0]===t)){tela='inicio';ir('inicio');abre(t)}else ir(TELAS[t]?t:'inicio');
 if(Q.get('porta'))portaIr(Q.get('porta'));
 else if(!S.nome)portaIr('boas');else if(S.pin)portaIr('trava');
 else if(!S.aviso&&Q.get('aviso')!=='0')$('#aviso').classList.add('on')}
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
