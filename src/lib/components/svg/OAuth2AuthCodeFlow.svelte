<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'oauth 2.0 · authorization code + pkce',
          app: 'APP / NAVEGADOR',
          appSub: 'SPA ou app móvel',
          auth: 'AUTHORIZATION SERVER',
          authSub: 'login + consentimento',
          api: 'RESOURCE API',
          apiSub: 'dados do usuário',
          pkce: 'PKCE',
          pkceSub: 'code_verifier secreto → challenge = SHA-256(verifier)',
          step1: '1 · GET /authorize?code_challenge=…',
          step2: '2 · redirect ?code=…',
          step3: '3 · POST /token · code + code_verifier',
          step4: '4 · access_token + refresh',
          step5: '5 · GET /api/me · Bearer access_token',
          step6: '6 · 200 OK · dados',
          note1: 'o code passa pelo navegador; o verifier nunca sai do app.',
          note2: 'sem PKCE, SPA/mobile não guarda segredo de cliente com segurança.',
          note3: 'access_token curto; refresh token protegido; escopo mínimo.'
        }
      : {
          title: 'oauth 2.0 · authorization code + pkce',
          app: 'APP / BROWSER',
          appSub: 'SPA or mobile app',
          auth: 'AUTHORIZATION SERVER',
          authSub: 'login + consent',
          api: 'RESOURCE API',
          apiSub: 'user data',
          pkce: 'PKCE',
          pkceSub: 'secret code_verifier → challenge = SHA-256(verifier)',
          step1: '1 · GET /authorize?code_challenge=…',
          step2: '2 · redirect ?code=…',
          step3: '3 · POST /token · code + code_verifier',
          step4: '4 · access_token + refresh',
          step5: '5 · GET /api/me · Bearer access_token',
          step6: '6 · 200 OK · data',
          note1: 'the code travels through the browser; the verifier never leaves the app.',
          note2: 'without PKCE, a SPA/mobile app cannot safely keep a client secret.',
          note3: 'short access_token; protected refresh token; minimal scope.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';
</script>

<svg
  viewBox="0 0 880 560"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Fluxo OAuth 2.0 Authorization Code com PKCE entre app, servidor de autorização e API. O app gera um code_verifier secreto e envia o code_challenge na autorização; o servidor devolve um code pelo navegador; o app troca code mais code_verifier por um access_token em âmbar e então chama a API com Bearer token'
    : 'OAuth 2.0 Authorization Code flow with PKCE between app, authorization server and API. The app generates a secret code_verifier and sends the code_challenge during authorization; the server returns a code through the browser; the app exchanges code plus code_verifier for an amber access_token and then calls the API with a Bearer token'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="oauth-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="oauth-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="856" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">RFC 7636 · S256</text>

  <!-- cabeçalhos -->
  <rect x="40" y="56" width="220" height="46" rx="9" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.3" />
  <text x="150" y="76" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="0.6" fill="currentColor" font-family="monospace">{T.app}</text>
  <text x="150" y="91" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.appSub}</text>

  <rect x="320" y="56" width="240" height="46" rx="9" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.3" />
  <text x="440" y="76" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="0.6" fill="currentColor" font-family="monospace">{T.auth}</text>
  <text x="440" y="91" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.authSub}</text>

  <rect x="620" y="56" width="240" height="46" rx="9" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.3" />
  <text x="740" y="76" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="0.6" fill="currentColor" font-family="monospace">{T.api}</text>
  <text x="740" y="91" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.apiSub}</text>

  <line x1="150" y1="102" x2="150" y2="450" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.3" />
  <line x1="440" y1="102" x2="440" y2="450" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.3" />
  <line x1="740" y1="102" x2="740" y2="450" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.3" />

  <!-- PKCE -->
  <rect x="40" y="118" width="270" height="44" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.06" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3" />
  <text x="54" y="136" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.pkce}</text>
  <text x="54" y="151" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.pkceSub}</text>

  <!-- 1: authorize + challenge -->
  <text x="160" y="182" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.step1}</text>
  <line x1="150" y1="190" x2="432" y2="190" stroke="currentColor" stroke-width="1.4" class={AMBER} marker-end="url(#oauth-amber)" />

  <!-- 2: code via redirect -->
  <text x="432" y="227" text-anchor="end" font-size="7.5" fill="currentColor" opacity="0.7" font-family="monospace">{T.step2}</text>
  <line x1="440" y1="235" x2="158" y2="235" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#oauth-arrow)" />

  <!-- 3: token + verifier -->
  <text x="160" y="277" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.step3}</text>
  <line x1="150" y1="285" x2="432" y2="285" stroke="currentColor" stroke-width="1.4" class={AMBER} marker-end="url(#oauth-amber)" />

  <!-- 4: access token -->
  <text x="432" y="322" text-anchor="end" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.step4}</text>
  <line x1="440" y1="330" x2="158" y2="330" stroke="currentColor" stroke-width="1.4" class={AMBER} marker-end="url(#oauth-amber)" />

  <!-- 5: API call -->
  <text x="160" y="372" font-size="7.5" fill="currentColor" opacity="0.7" font-family="monospace">{T.step5}</text>
  <line x1="150" y1="380" x2="732" y2="380" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#oauth-arrow)" />

  <!-- 6: response -->
  <text x="732" y="417" text-anchor="end" font-size="7.5" fill="currentColor" opacity="0.7" font-family="monospace">{T.step6}</text>
  <line x1="740" y1="425" x2="158" y2="425" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#oauth-arrow)" />

  <!-- notas -->
  <text x="440" y="478" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note1}</text>
  <text x="440" y="496" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note2}</text>
  <text x="440" y="514" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note3}</text>
</svg>
