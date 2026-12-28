/// <reference types="@sveltejs/kit" />
/// <reference no-default-lib="true"/>
/// <reference lib="esnext" />
/// <reference lib="webworker" />

import { base, build, files, version } from '$service-worker';

const sw = self as unknown as ServiceWorkerGlobalScope;
const IS_DEV = build.length === 0;
const SHELL_CACHE = `kyc-shell-${version}`;
const RUNTIME_CACHE = `kyc-runtime-${version}`;
const COVERS_CACHE = 'kyc-covers-v1';
const ROOT_PATH = `${base}/`;
const KATEX_LEGACY_FONT_RE = /\/KaTeX_[^/]+\.(?:ttf|woff)$/i;

// Precacheia o shell imutável em produção; em `vite dev` (`build === []`) não cacheia nada.
// Nunca precacheia `/videos/` (MP4s pesados), `/dados/t/`, `/covers/` (cache progressivo sob demanda),
// arquivos de plataforma (`/_headers`, `/_redirects`) nem fontes legadas KaTeX (.ttf/.woff; mantém .woff2).
const STATIC_ASSETS = IS_DEV
  ? []
  : [
      ...build,
      ...files.filter(
        (f) =>
          !f.endsWith('/_headers') &&
          !f.endsWith('/_redirects') &&
          !f.startsWith(`${base}/dados/t/`) &&
          !f.startsWith(`${base}/covers/`) &&
          !f.startsWith(`${base}/videos/`) &&
          !KATEX_LEGACY_FONT_RE.test(f)
      )
    ];

const PRECACHE_ASSETS = IS_DEV ? [] : Array.from(new Set([ROOT_PATH, ...STATIC_ASSETS]));
const IMMUTABLE_SET = new Set(STATIC_ASSETS);

sw.addEventListener('install', (event) => {
  event.waitUntil(
    (IS_DEV
      ? Promise.resolve()
      : caches.open(SHELL_CACHE).then((cache) => cache.addAll(PRECACHE_ASSETS))
    ).then(() => sw.skipWaiting())
  );
});

sw.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => IS_DEV || (k !== SHELL_CACHE && k !== RUNTIME_CACHE && k !== COVERS_CACHE))
            .map((k) => caches.delete(k))
        )
      )
      .then(() => sw.clients.claim())
  );
});

sw.addEventListener('fetch', (event) => {
  // Nunca interceptar requisições durante `vite dev` (evita servir HMR/módulos antigos).
  if (IS_DEV) return;

  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== sw.location.origin) return;

  // Vídeos e requisições Range (HTTP 206): sempre direto na rede, sem passar pelo cache SW.
  if (url.pathname.startsWith(`${base}/videos/`) || request.headers.has('range')) return;

  // Assets imutáveis do shell (têm hash no nome): cache-first.
  if (request.mode !== 'navigate' && IMMUTABLE_SET.has(url.pathname)) {
    event.respondWith(
      caches.match(request).then((cached) => cached ?? fetch(request))
    );
    return;
  }

  // Dados de bloco e capas: cache-first com revalidação em segundo plano (leitura offline).
  const isDados = url.pathname.startsWith(`${base}/dados/`);
  const isCover = url.pathname.startsWith(`${base}/covers/`);
  if (isDados || isCover) {
    const cacheName = isCover ? COVERS_CACHE : RUNTIME_CACHE;
    const cachePromise = caches.open(cacheName);
    const fetched = fetch(request)
      .then(async (res) => {
        if (res.ok && res.status === 200) {
          const cache = await cachePromise;
          await cache.put(request, res.clone());
        }
        return res;
      })
      .catch(() => undefined);
    event.waitUntil(fetched);
    event.respondWith(
      cachePromise
        .then((cache) => cache.match(request))
        .then(async (cached) => cached ?? (await fetched) ?? Response.error())
    );
    return;
  }

  // Navegação HTML: rede primeiro (sempre pega deploy novo), fallback para cache offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            event.waitUntil(caches.open(RUNTIME_CACHE).then((c) => c.put(request, copy)));
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          const fallback = (await caches.match(ROOT_PATH)) ?? (await caches.match('/'));
          return fallback ?? Response.error();
        })
    );
  }
});
