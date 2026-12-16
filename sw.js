/* Service worker do miniguia: guarda o site no aparelho para funcionar sem internet.
   Ao mudar a lista de arquivos abaixo (ou quiser forçar atualização), aumente VERSAO. */
const VERSAO = 'miniguia-v4';
const ARQUIVOS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'fonts/archivo-latin.woff2',
  'fonts/archivo-latin-ext.woff2',
  'fonts/archivo-vietnamese.woff2',
  'img/favicon.svg',
  'img/apple-touch-icon.png',
  'img/icon-192.png',
  'img/icon-512.png',
  'img/logos-realizacao.png',
  'img/logo-projeto.png'
];

self.addEventListener('install', e => {
  // O PDF é gerado na publicação; se ainda não existir (ex.: no computador de quem edita), segue sem ele.
  e.waitUntil(caches.open(VERSAO)
    .then(c => c.addAll(ARQUIVOS).then(() => c.add('miniguia.pdf').catch(() => {})))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(nomes => Promise.all(nomes.filter(n => n !== VERSAO).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  // Página: tenta a rede primeiro (para pegar textos novos) e usa a cópia guardada se estiver sem internet.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(r => { const copia = r.clone(); caches.open(VERSAO).then(c => c.put('./', copia)); return r; })
        .catch(() => caches.match('./'))
    );
    return;
  }

  // Fontes, ícones e imagens: usa a cópia guardada e atualiza em segundo plano.
  e.respondWith(
    caches.match(req).then(guardado => {
      const rede = fetch(req)
        .then(r => { if (r.ok) { const copia = r.clone(); caches.open(VERSAO).then(c => c.put(req, copia)); } return r; })
        .catch(() => guardado);
      return guardado || rede;
    })
  );
});
