/* Trilha do Triunfo - motor de som provisorio */
/* ---------- sons de teste gerados pelo próprio aparelho ---------- */
let AC=null,bufs={};
function ac(){if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}
function ruido(tipo){const c=ac();if(bufs[tipo])return bufs[tipo];const n=c.sampleRate*4,b=c.createBuffer(2,n,c.sampleRate);
 for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);let l=0,b0=0,b1=0,b2=0;
  for(let i=0;i<n;i++){const w=Math.random()*2-1;
   if(tipo==='branco')d[i]=w*.5;
   else if(tipo==='marrom'){l=(l+.02*w)/1.02;d[i]=l*3.5}
   else{b0=.99765*b0+w*.099046;b1=.963*b1+w*.2965164;b2=.57*b2+w*1.0526913;d[i]=(b0+b1+b2+w*.1848)*.12}}}
 return bufs[tipo]=b}
function batida(dest,forca){const c=ac(),t=c.currentTime,o=c.createOscillator(),e=c.createGain();
 o.frequency.setValueAtTime(95,t);o.frequency.exponentialRampToValueAtTime(48,t+.18);
 e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(forca,t+.012);e.gain.exponentialRampToValueAtTime(.001,t+.6);
 o.connect(e);e.connect(dest);o.start(t);o.stop(t+.65)}
/* Prelúdio em dó maior de J. S. Bach (BWV 846), obra em domínio público, tocado bem devagar */
const BACH=[[60,64,67,72,76],[60,62,69,74,77],[59,62,67,74,77],[60,64,67,72,76],[60,64,69,76,81],[60,62,66,69,74],[59,62,67,74,79],[59,60,64,67,72]];
function criarSom(tipo){
 const c=ac(),out=c.createGain(),vivos=[];let morto=false;out.gain.value=0;
 const src=t=>{const s=c.createBufferSource();s.buffer=ruido(t);s.loop=true;s.start();vivos.push(s);return s};
 const filt=(ty,f,q)=>{const x=c.createBiquadFilter();x.type=ty;x.frequency.value=f;if(q)x.Q.value=q;return x};
 const g=v=>{const x=c.createGain();x.gain.value=v;return x};
 const osc=f=>{const o=c.createOscillator();o.frequency.value=f;o.start();vivos.push(o);return o};
 const liga=(...n)=>{for(let i=0;i<n.length-1;i++)n[i].connect(n[i+1])};
 const pad=(fs,vol)=>{const lp=filt('lowpass',900);fs.forEach((f,i)=>{const gg=g(vol),lg=g(vol*.6);liga(osc(.05+.03*i),lg);lg.connect(gg.gain);osc(f).connect(gg);osc(f*1.003).connect(gg);gg.connect(lp)});lp.connect(out)};
 const passaros=()=>{const pio=()=>{if(morto)return;const t=c.currentTime,o=c.createOscillator(),e=g(0),f=2200+Math.random()*1800;
   o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.35,t+.09);o.frequency.exponentialRampToValueAtTime(f*.9,t+.2);
   e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(.1,t+.03);e.gain.linearRampToValueAtTime(0,t+.22);liga(o,e,out);o.start(t);o.stop(t+.25)};
  const laco=()=>{if(morto)return;const n=1+Math.floor(Math.random()*3);for(let i=0;i<n;i++)setTimeout(pio,i*260);setTimeout(laco,1200+Math.random()*3500)};laco()};
 const tambor=()=>{const bate=()=>{if(morto)return;batida(out,.55);setTimeout(bate,1000)};bate()};
 const bach=()=>{let k=0;const lp=filt('lowpass',1800);lp.connect(out);
  const toca=()=>{if(morto)return;const comp=BACH[Math.floor(k/16)%BACH.length],m=comp[[0,1,2,3,4,2,3,4][k%8]],t=c.currentTime,o=c.createOscillator(),e=g(0);
   o.type='triangle';o.frequency.value=440*Math.pow(2,(m-69)/12);
   e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(k%8===0?.2:.13,t+.015);e.gain.exponentialRampToValueAtTime(.001,t+1.8);
   liga(o,e,lp);o.start(t);o.stop(t+1.9);k++;setTimeout(toca,420)};toca()};
 switch(tipo){
  case 'chuva':liga(src('rosa'),filt('highpass',500),g(.7),out);break;
  case 'cachoeira':liga(src('branco'),filt('lowpass',1800),g(.3),out);break;
  case 'mar':{const gg=g(.5),lg=g(.4);liga(src('marrom'),filt('lowpass',700),gg,out);liga(osc(.11),lg);lg.connect(gg.gain);pad([146.83,220],.03);break}
  case 'floresta':liga(src('rosa'),filt('bandpass',2400,.5),g(.12),out);passaros();break;
  case 'passaros':passaros();break;
  case 'tambor':tambor();pad([110,164.81],.04);break;
  case 'bach':bach();pad([130.81],.03);break;
  case 'padA':pad([220,277.18,329.63,440],.05);break;
  case 'padB':pad([110,164.81,220,261.63],.06);break;
  case 'padC':pad([146.83,220,293.66,369.99],.05);break;
 }
 out.connect(c.destination);
 return{out,vol(v){out.gain.setTargetAtTime(v,c.currentTime,.2)},
  parar(){morto=true;out.gain.setTargetAtTime(0,c.currentTime,.2);setTimeout(()=>{vivos.forEach(s=>{try{s.stop()}catch(e){}});try{out.disconnect()}catch(e){}},1200)}}}

