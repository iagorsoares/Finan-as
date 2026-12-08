// Service worker do app Finanças: deixa o app abrir rápido e funcionar sem internet.
// Ao mudar algum arquivo do app, aumente a versão abaixo (v1 -> v2) para os celulares pegarem a nova versão.
const VERSAO = 'financas-v1';
const ARQUIVOS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n !== VERSAO).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Só cuida dos arquivos do próprio app. Firebase, Google e fontes passam direto.
  if (url.origin !== self.location.origin) return;

  // Página: tenta a rede primeiro (pega atualizações), e usa a cópia salva se estiver offline.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((r) => { const copia = r.clone(); caches.open(VERSAO).then((c) => c.put('./index.html', copia)); return r; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Demais arquivos: usa a cópia salva e atualiza em segundo plano.
  e.respondWith(
    caches.match(req).then((salvo) => {
      const rede = fetch(req).then((r) => { if (r.ok) { const copia = r.clone(); caches.open(VERSAO).then((c) => c.put(req, copia)); } return r; }).catch(() => salvo);
      return salvo || rede;
    })
  );
});
