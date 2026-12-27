/// <reference types="@sveltejs/kit" />
/// <reference no-default-lib="true"/>
/// <reference lib="esnext" />
/// <reference lib="webworker" />

import { build, files, version } from '$service-worker';

const sw = self as unknown as ServiceWorkerGlobalScope;
const IS_DEV = build.length === 0;
const SHELL_CACHE = `kyc-shell-${version}`;
const RUNTIME_CACHE = `kyc-runtime-${version}`;

// Precacheia o shell imutável em produção; em `vite dev` (`build === []`) não cacheia nada.
// Nunca precacheia `/videos/` (MP4s pesados) nem `/dados/t/` ou `/covers/` (cache progressivo sob demanda).
const PRECACHE_ASSETS = IS_DEV
  ? []
  : [
      ...build,
      ...files.filter(
        (f) => !f.startsWith('/dados/t/') && !f.startsWith('/covers/') && !f.startsWith('/videos/')
      )
    ];
const IMMUTABLE_SET = new Set(PRECACHE_ASSETS);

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
            .filter((k) => IS_DEV || (k !== SHELL_CACHE && k !== RUNTIME_CACHE))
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
  if (url.pathname.startsWith('/videos/') || request.headers.has('range')) return;

  // Assets imutáveis do shell (têm hash no nome): cache-first.
  if (IMMUTABLE_SET.has(url.pathname)) {
    event.respondWith(
      caches.match(request).then((cached) => cached ?? fetch(request))
    );
    return;
  }

  // Dados de bloco e capas: cache-first com revalidação em segundo plano (leitura offline).
  if (url.pathname.startsWith('/dados/') || url.pathname.startsWith('/covers/')) {
    event.respondWith(
      caches.open(RUNTIME_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        const fetched = fetch(request)
          .then((res) => {
            if (res.ok) cache.put(request, res.clone());
            return res;
          })
          .catch(() => cached);
        return cached ?? (await fetched) ?? Response.error();
      })
    );
    return;
  }

  // Navegação HTML: rede primeiro (sempre pega deploy novo), fallback para cache offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(RUNTIME_CACHE).then((c) => c.put(request, copy));
          }
          return res;
        })
        .catch(() =>
          caches
            .match(request)
            .then((cached) => cached ?? caches.match('/index.html'))
            .then((fb) => fb ?? Response.error())
        )
    );
  }
});
