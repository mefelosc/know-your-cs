# Media verification (Commons + YouTube)

Use when a bilingual page needs images or video. Nothing ships unverified.

## Images (Wikimedia Commons, public-domain-equivalent only)

1. **Search candidates** via the API (`generator=search`, namespace 6) and read `LicenseShortName` for each hit. Accept only `Public domain` or `CC0`. Prefer objects/diagrams over depictions of people; reuse already-verified project images when on-theme.
2. **Take the `thumburl` the API returns, verbatim** (`prop=imageinfo`, `iiprop=url|extmetadata`, `iiurlwidth=960`). Strip tracking query params. Never construct a `NNNpx-` URL by hand — guessed widths 400 on old files, and files smaller than the request return the original instead of a thumbnail.
3. **Record `credit` + `creditUrl`** (the `File:` page URL) alongside every `src`; the renderer must show both.
4. **HTTP 200 every final URL** with a browser User-Agent (`curl -s -o /dev/null -w "%{http_code}" -A "<project>/1.0"`). New binaries are never downloaded into git — hotlink only.

## Videos (YouTube)

- Verify each ID via oEmbed: `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<ID>&format=json` — title + `author_name` must match what the page claims (channel allowlist per locale lives in project memory, e.g. UNIVESP/Curso em Vídeo/Bóson for PT, CS50/MIT OCW/3B1B/freeCodeCamp for EN). Period footage may share one ID across locales.
- Embed via `https://www.youtube-nocookie.com/embed/<ID>` with `title`, lazy loading, and a caption link to the watch URL.

## Batching and rate limits

- Batch independent lookups (up to ~50 titles per Commons `titles=` call; one oEmbed per video, they are cheap).
- On Commons `429`: sleep (10s+), shrink the batch, sleep 2–3s between calls, retry up to 4x. It is transient — the recheck succeeds.
