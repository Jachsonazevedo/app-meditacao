/* Lista todos os textos da interface, para tradução.
   Lê as chamadas tx('...') e SOMA.t('...') do código e as chaves de dados/textos.pt-BR.js.
   Uso: node ferramentas/extrair-textos.js  ->  docs/textos-para-traducao.json
   Para traduzir: criar dados/textos.<idioma>.js com SOMA.TRADUCOES['<idioma>'] = { '<texto em português>': '<tradução>' }. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const raiz = path.resolve(__dirname, '..');
function arquivos(d) { return fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? arquivos(path.join(d, e.name)) : /\.js$/.test(e.name) ? [path.join(d, e.name)] : []); }
const textos = new Set();
arquivos(path.join(raiz, 'js')).forEach(f => {
  const s = fs.readFileSync(f, 'utf8'), re = /\b(?:tx|SOMA\.t|T)\(\s*'((?:[^'\\]|\\.)*)'/g; let m;
  while ((m = re.exec(s))) textos.add(m[1].replace(/\\'/g, "'"));
});
const ctx = { window: {} }; ctx.window.SOMA = {}; ctx.SOMA = ctx.window.SOMA;
vm.runInNewContext('var SOMA = window.SOMA;' + fs.readFileSync(path.join(raiz, 'dados/textos.pt-BR.js'), 'utf8'), ctx);
const porChave = ctx.window.SOMA.TEXTOS;
const fontes = [...textos].filter(t => !Object.prototype.hasOwnProperty.call(porChave, t)).sort((a, b) => a.localeCompare(b, 'pt-BR'));
const saida = { idiomaOrigem: 'pt-BR', geradoEm: new Date().toISOString(), porChave, porTexto: Object.fromEntries(fontes.map(t => [t, ''])) };
fs.writeFileSync(path.join(raiz, 'docs/textos-para-traducao.json'), JSON.stringify(saida, null, 1));
console.log('Textos por chave: ' + Object.keys(porChave).length + ' · textos de origem: ' + fontes.length + ' -> docs/textos-para-traducao.json');
