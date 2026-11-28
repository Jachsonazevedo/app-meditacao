/* Service worker (funcionamento sem internet).
   Nunca guarda dados pessoais: só os arquivos públicos do app e os áudios que a pessoa pede para baixar.
   - Telas e código: busca primeiro na internet (pega a versão nova); sem internet, usa a cópia guardada.
   - Áudios: NÃO são guardados automaticamente. Só tocam sem internet os que a pessoa baixou
     (botão "Baixar para ouvir sem internet"), servidos daqui com suporte a trechos (Range).
   Ao publicar uma versão nova, troque o número em VERSAO. */
var VERSAO = 'soma-2.5.0-02';
var DOWNLOADS = 'soma-downloads';
var PASTA_AUDIO = new URL('audio/', self.registration ? self.registration.scope : self.location.href).pathname;
var BASE = ['./', 'index.html', 'offline.html', 'css/soma.css?v=2.5.0', 'js/core/aparencia.js?v=2.5.0', 'js/core/marca.js?v=2.5.0', 'js/core/config.js?v=2.5.0', 'dados/textos.pt-BR.js?v=2.5.0', 'js/core/icones.js?v=2.5.0', 'js/core/nucleo.js?v=2.5.0', 'dados/catalogo.js?v=2.5.0', 'dados/imagens.js?v=2.5.0', 'dados/imagens-disponiveis.js?v=2.5.0', 'js/core/armazenamento.js?v=2.5.0', 'js/knowledge/catalogo.js?v=2.5.0', 'js/account/conta.js?v=2.5.0', 'js/method/progresso.js?v=2.5.0', 'js/method/manual.js?v=2.5.0', 'js/audio/midia.js?v=2.5.0', 'js/audio/som.js?v=2.5.0', 'js/audio/player.js?v=2.5.0', 'js/intelligence/recomendacoes.js?v=2.5.0', 'js/intelligence/busca.js?v=2.5.0', 'js/intelligence/ia.js?v=2.5.0', 'js/intelligence/voz.js?v=2.5.0', 'js/intelligence/guia.js?v=2.5.0', 'js/growth/metricas.js?v=2.5.0', 'js/growth/compartilhar.js?v=2.5.0', 'js/experience/ui.js?v=2.5.0', 'js/experience/telas-entrada.js?v=2.5.0', 'js/experience/telas-inicio.js?v=2.5.0', 'js/experience/telas-explorar.js?v=2.5.0', 'js/experience/telas-guia.js?v=2.5.0', 'js/experience/telas-manual.js?v=2.5.0', 'js/experience/telas-perfil.js?v=2.5.0', 'js/audio/player-ui.js?v=2.5.0', 'js/experience/app.js?v=2.5.0',
  'manifest.webmanifest', 'icones/icone-192.png', 'icones/icone-512.png', 'icones/simbolo.svg', 'assets/images/boas-vindas/boas-vindas-casal.webp', 'assets/images/banners/banner-inicio.webp',
  'fontes/atkinson-hyperlegible-next-latin-400-normal.woff2', 'fontes/atkinson-hyperlegible-next-latin-600-normal.woff2', 'fontes/atkinson-hyperlegible-next-latin-700-normal.woff2'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSAO).then(function (c) { return c.addAll(BASE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSAO && k !== DOWNLOADS; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function comTrecho(req, res) {
  var faixa = req.headers.get('range');
  if (!faixa) return res;
  return res.arrayBuffer().then(function (buf) {
    var m = /bytes=(\d*)-(\d*)/.exec(faixa) || [], total = buf.byteLength;
    var ini = m[1] ? parseInt(m[1], 10) : 0, fim = m[2] ? parseInt(m[2], 10) : total - 1;
    if (!m[1] && m[2]) { ini = Math.max(0, total - parseInt(m[2], 10)); fim = total - 1; }
    fim = Math.min(fim, total - 1);
    if (ini > fim || ini >= total) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
    return new Response(buf.slice(ini, fim + 1), { status: 206, headers: {
      'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg', 'Content-Length': String(fim - ini + 1),
      'Content-Range': 'bytes ' + ini + '-' + fim + '/' + total, 'Accept-Ranges': 'bytes' } });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;

  /* só os arquivos de som da pasta audio/ na raiz do site (o código em js/audio/ segue a regra das telas) */
  if (url.pathname.indexOf(PASTA_AUDIO) === 0) {
    /* só responde se o áudio foi baixado; senão, deixa o navegador buscar normalmente */
    e.respondWith(caches.open(DOWNLOADS).then(function (c) { return c.match(url.pathname, { ignoreSearch: true }); })
      .then(function (r) { return r ? comTrecho(req, r) : fetch(req); }));
    return;
  }
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(function (res) {
    if (res && res.status === 200 && res.type === 'basic') { var copia = res.clone(); caches.open(VERSAO).then(function (c) { c.put(req, copia); }); }
    return res;
  }).catch(function () {
    return caches.match(req, { ignoreSearch: false }).then(function (r) {
      if (r) return r;
      if (req.mode === 'navigate') return caches.match('index.html').then(function (i) { return i || caches.match('offline.html'); });
      return caches.match(req, { ignoreSearch: true });
    });
  }));
});
