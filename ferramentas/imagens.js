/* Imagens de assunto: cria as versões WebP e atualiza o app e o manifesto.
   1. Coloque cada original em assets/images/originais/<id>.png (ou .jpg / .jpeg / .webp), com o <id> de dados/imagens.js.
   2. Rode na pasta do app:  node ferramentas/imagens.js
      (usa o ffmpeg; caminho padrão D:/Programas/ffmpeg/bin/ffmpeg.exe, ou a variável FFMPEG)
   Resultado: assets/images/conhecimento/<id>-960.webp e <id>-480.webp, dados/imagens-disponiveis.js e docs/IMAGE-MANIFEST.md.
   Os originais não precisam ser publicados (a pasta originais/ está no .gitignore). */
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process');
const raiz = path.resolve(__dirname, '..');
const FFMPEG = process.env.FFMPEG || 'D:/Programas/ffmpeg/bin/ffmpeg.exe';
const ctx = { window: {} }; ctx.window.SOMA = {};
vm.runInNewContext('var SOMA = window.SOMA;' + fs.readFileSync(path.join(raiz, 'dados/imagens.js'), 'utf8'), ctx);
const IM = ctx.window.SOMA.IMAGENS;
const dirOrig = path.join(raiz, 'assets/images/originais'), dirSaida = path.join(raiz, 'assets/images/conhecimento');
fs.mkdirSync(dirSaida, { recursive: true });

/* largura e altura de um WebP (VP8, VP8L e VP8X) */
function tamanhoWebp(arq) {
  const b = fs.readFileSync(arq), tipo = b.toString('ascii', 12, 16);
  if (tipo === 'VP8X') return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
  if (tipo === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
  if (tipo === 'VP8L') { const n = b.readUInt32LE(21); return { w: 1 + (n & 0x3fff), h: 1 + ((n >> 14) & 0x3fff) }; }
  throw new Error('não é WebP: ' + arq);
}
const disponiveis = {}, criadas = [], erros = [];
const originais = fs.existsSync(dirOrig) ? fs.readdirSync(dirOrig) : [];
Object.keys(IM).forEach(id => {
  const orig = originais.find(f => f.replace(/\.(png|jpe?g|webp)$/i, '') === id);
  const s960 = path.join(dirSaida, id + '-960.webp'), s480 = path.join(dirSaida, id + '-480.webp');
  if (orig) {
    const o = path.join(dirOrig, orig), novo = !fs.existsSync(s960) || fs.statSync(o).mtimeMs > fs.statSync(s960).mtimeMs;
    if (novo) {
      try {
        for (const [w, s] of [[960, s960], [480, s480]]) cp.execFileSync(FFMPEG, ['-y', '-loglevel', 'error', '-i', o, '-vf', 'scale=' + w + ':-2', '-c:v', 'libwebp', '-quality', '82', s]);
        criadas.push(id);
      } catch (e) { erros.push(id + ': ' + e.message.split('\n')[0]); }
    }
  }
  if (fs.existsSync(s960)) {
    const t = tamanhoWebp(s960);
    disponiveis[id] = { arquivo: 'assets/images/conhecimento/' + id + '-960.webp', leve: fs.existsSync(s480) ? 'assets/images/conhecimento/' + id + '-480.webp' : null, largura: t.w, altura: t.h };
  }
});
fs.writeFileSync(path.join(raiz, 'dados/imagens-disponiveis.js'),
  '/* GERADO por "node ferramentas/imagens.js" - não editar à mão.\n   Imagens de assunto já produzidas em assets/images/conhecimento/. Vazio = nenhuma ainda. */\n' +
  'window.SOMA = window.SOMA || {};\nSOMA.IMAGENS_DISPONIVEIS = ' + JSON.stringify(disponiveis, null, 1) + ';\n');

/* manifesto */
const sit = id => disponiveis[id] ? 'Pronta' : IM[id].mesmaDe && disponiveis[IM[id].mesmaDe] ? 'Usa ' + IM[id].mesmaDe : IM[id].arquivo ? 'Provisória' : IM[id].mesmaDe ? 'Usa ' + IM[id].mesmaDe + ' (falta)' : 'Falta';
const ids = Object.keys(IM), faltam = ids.filter(id => /^Falta/.test(sit(id)) || /\(falta\)/.test(sit(id))), prov = ids.filter(id => sit(id) === 'Provisória');
let md = `# Manifesto de imagens\n\nGERADO por \`node ferramentas/imagens.js\` em ${new Date().toISOString().slice(0, 10)}. Não editar à mão: as descrições ficam em \`dados/imagens.js\`.\n\n` +
  `**Situação:** ${ids.length} imagens previstas · ${Object.keys(disponiveis).length} prontas · ${prov.length} provisórias · ${faltam.length} faltando.\n\n` +
  `Enquanto uma imagem falta, o app mostra um cartão provisório com a cor e o ícone do assunto. Isso não substitui a foto: o princípio do produto é que a pessoa reconheça o assunto pela imagem antes de ler o título.\n\n` +
  `## Direção de arte (vale para todas)\n\n` +
  `- Fotografia ou imagem fotorrealista, de qualidade profissional, com UM assunto principal evidente.\n- Cores naturais e vibrantes, luz natural. Nada escuro demais, poluído ou abstrato.\n` +
  `- Sem figurinhas, emojis, desenhos infantis, texto escrito na imagem, logotipos ou marcas.\n- Pessoas adultas e maduras (50+) quando houver pessoas, de diferentes origens, com dignidade.\n` +
  `- Formato 4:3 (por exemplo 1600 x 1200 px) para os assuntos; 4:5 para a imagem da entrada; 16:9 para os dois universos.\n` +
  `- Só imagens próprias, geradas por ferramenta autorizada para uso comercial ou licenciadas; registrar a origem em CREDITOS.md.\n\n` +
  `## Como gerar (por exemplo, no ChatGPT)\n\nPara cada linha abaixo: "Crie uma fotografia realista, formato <formato>, para um aplicativo de conhecimento para adultos: <o que mostrar>. Luz natural, cores vibrantes, um único assunto principal, sem texto, sem logotipo." Salve com o nome do id (por exemplo \`cat-culinaria.png\`) em \`assets/images/originais/\` e rode \`node ferramentas/imagens.js\`.\n\n` +
  `| id | Situação | Formato | O que mostrar | Texto alternativo |\n|---|---|---|---|---|\n` +
  ids.map(id => `| \`${id}\` | ${sit(id)} | ${IM[id].formato || (/^mundo-/.test(id) ? '16:9' : '4:3')} | ${IM[id].mostrar} | ${IM[id].alt} |`).join('\n') + '\n';
fs.writeFileSync(path.join(raiz, 'docs/IMAGE-MANIFEST.md'), md);
console.log('Prontas: ' + Object.keys(disponiveis).length + ' · criadas agora: ' + criadas.length + ' · provisórias: ' + prov.length + ' · faltando: ' + faltam.length + (erros.length ? '\nErros:\n' + erros.join('\n') : ''));
