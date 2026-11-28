/* Aplica a marca de js/core/marca.js nos arquivos que o navegador lê antes do JavaScript:
   index.html (bloco entre "marca:inicio" e "marca:fim"), manifest.webmanifest (instalação) e offline.html.
   Uso (na pasta do app):  node ferramentas/aplicar-marca.js
   Depois: subir a versão (?v= e VERSAO do sw.js) e publicar. Procedimento completo: docs/BRAND-CONFIG.md */
const fs = require('fs'), path = require('path'), vm = require('vm');
const raiz = path.resolve(__dirname, '..');
const ctx = { window: {} }; ctx.window.SOMA = {};
vm.runInNewContext('var SOMA = window.SOMA;' + fs.readFileSync(path.join(raiz, 'js/core/marca.js'), 'utf8'), ctx);
const M = ctx.window.SOMA.MARCA;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const abs = p => M.enderecoPublico.replace(/\/?$/, '/') + p;

/* index.html */
const arqIndex = path.join(raiz, 'index.html');
let html = fs.readFileSync(arqIndex, 'utf8');
const ini = html.indexOf('<!-- marca:inicio'), fimTag = '<!-- marca:fim -->', fim = html.indexOf(fimTag);
if (ini < 0 || fim < 0) throw new Error('index.html sem os marcadores marca:inicio / marca:fim');
const linhaIni = html.slice(ini, html.indexOf('-->', ini) + 3);
const bloco = [linhaIni,
  `<meta name="theme-color" content="${esc(M.cores.barraEscuro)}">`,
  `<meta name="description" content="${esc(M.descricao)}">`,
  `<meta name="apple-mobile-web-app-title" content="${esc(M.pwa.nomeCurto)}">`,
  `<meta property="og:type" content="website">`,
  `<meta property="og:site_name" content="${esc(M.nomeExibicao)}">`,
  `<meta property="og:title" content="${esc(M.nomeExibicao + ' · ' + M.slogan)}">`,
  `<meta property="og:description" content="${esc(M.descricao)}">`,
  `<meta property="og:image" content="${esc(abs(M.imagemCompartilhamento))}">`,
  `<meta property="og:url" content="${esc(M.dominio ? 'https://' + M.dominio + '/' : M.enderecoPublico)}">`,
  `<link rel="icon" href="${esc(M.favicon)}" type="image/svg+xml">`,
  `<link rel="icon" href="${esc(M.icones.i192)}" type="image/png" sizes="192x192">`,
  `<link rel="apple-touch-icon" href="${esc(M.icones.i180)}">`,
  `<title>${esc(M.nomeExibicao + ' · ' + M.slogan)}</title>`].join('\n') + '\n';
html = html.slice(0, ini) + bloco + html.slice(fim);
fs.writeFileSync(arqIndex, html);

/* manifest.webmanifest */
const manifesto = {
  name: M.pwa.nome, short_name: M.pwa.nomeCurto, description: M.pwa.descricao, lang: 'pt-BR',
  start_url: './#/inicio', scope: './', display: 'standalone', orientation: 'any',
  background_color: M.cores.fundoInstalacao, theme_color: M.cores.barraEscuro, categories: ['education', 'books', 'lifestyle'],
  icons: [
    { src: M.icones.i192, sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: M.icones.i512, sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: M.icones.mascara, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    { src: M.favicon, sizes: 'any', type: 'image/svg+xml', purpose: 'any' }
  ]
};
fs.writeFileSync(path.join(raiz, 'manifest.webmanifest'), JSON.stringify(manifesto, null, 2) + '\n');

/* offline.html */
const arqOff = path.join(raiz, 'offline.html');
let off = fs.readFileSync(arqOff, 'utf8');
off = off.replace(/<title>[^<]*<\/title>/, `<title>Sem conexão · ${esc(M.nomeExibicao)}</title>`).replace(/<meta name="theme-color" content="[^"]*">/, `<meta name="theme-color" content="${esc(M.cores.barraEscuro)}">`);
fs.writeFileSync(arqOff, off);

console.log('Marca aplicada: ' + M.nomeExibicao + (M.provisoria ? ' (PROVISÓRIA)' : '') + '\n- index.html\n- manifest.webmanifest\n- offline.html\nLembre de subir a versão (?v= e VERSAO do sw.js) antes de publicar.');
