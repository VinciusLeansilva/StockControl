/*
 * Service Worker do StockControl (HTML + CSS + JS puros).
 * Faz cache de todas as páginas e recursos estáticos para funcionar offline como PWA.
 */
const VERSAO = 'stockcontrol-html-v1';

const ARQUIVOS_FIXOS = [
    'index.html',
    'login.html',
    'esqueci-senha.html',
    'produtos.html',
    'produto.html',
    'local.html',
    'vendas.html',
    'separacao.html',
    'pedido.html',
    'expedicao.html',
    'configuracoes.html',
    'usuarios.html',
    'usuario_form.html',
    'categorias.html',
    'categoria_nova.html',
    'historico.html',
    'suporte.html',
    'offline.html',
    'assets/css/style.css',
    'assets/js/dados.js',
    'assets/js/app.js',
    'assets/img/logo.png',
    'assets/icons/icon-192.png',
    'assets/icons/icon-512.png'
];

self.addEventListener('install', (evento) => {
    evento.waitUntil(caches.open(VERSAO).then((cache) => cache.addAll(ARQUIVOS_FIXOS)));
    self.skipWaiting();
});

self.addEventListener('activate', (evento) => {
    evento.waitUntil(
        caches.keys().then((nomes) =>
            Promise.all(nomes.filter((n) => n !== VERSAO).map((n) => caches.delete(n)))
        )
    );
    self.clients.claim();
});

self.addEventListener('fetch', (evento) => {
    const req = evento.request;
    if (req.method !== 'GET') return;

    evento.respondWith(
        caches.match(req, { ignoreSearch: true }).then((resp) => {
            return resp || fetch(req).catch(() => caches.match('offline.html'));
        })
    );
});
