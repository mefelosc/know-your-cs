import { env } from "cloudflare:workers";

const ALLOWED_PATH_RE = /^\/videos\/campos\/([a-z0-9-]+(?:\.en)?\.(mp4|vtt))$/;
const CACHE_CONTROL = "public, max-age=31536000, immutable";

const CORS_HEADERS: Record<string, string> = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
	"Access-Control-Allow-Headers": "Range, If-None-Match, If-Range",
	"Access-Control-Expose-Headers": "Content-Length, Content-Range, Accept-Ranges, ETag",
};

function withCors(init?: Record<string, string>): Headers {
	const headers = new Headers(CORS_HEADERS);
	if (init) {
		for (const [k, v] of Object.entries(init)) {
			headers.set(k, v);
		}
	}
	return headers;
}

function contentTypeFor(ext: string): string {
	return ext === "vtt" ? "text/vtt; charset=utf-8" : "video/mp4";
}

function setAssetHeaders(headers: Headers, ext: string, httpEtag: string): void {
	headers.set("Content-Type", contentTypeFor(ext));
	headers.set("Accept-Ranges", "bytes");
	headers.set("ETag", httpEtag);
	headers.set("Cache-Control", CACHE_CONTROL);
}

function stripWeak(tag: string): string {
	const trimmed = tag.trim();
	return trimmed.startsWith("W/") ? trimmed.slice(2).trim() : trimmed;
}

function matchesIfNoneMatch(header: string, httpEtag: string): boolean {
	const target = stripWeak(httpEtag);
	return header
		.split(",")
		.map((part) => part.trim())
		.some((part) => part === "*" || stripWeak(part) === target);
}

function matchesIfRange(header: string, httpEtag: string): boolean {
	const candidate = header.trim();
	if (candidate.startsWith("W/")) {
		return false;
	}
	return candidate === httpEtag;
}

function computeByteRange(range: R2Range, size: number): { start: number; end: number } | null {
	if (size <= 0) {
		return null;
	}
	if ("suffix" in range && range.suffix !== undefined) {
		const suffixLen = Math.min(range.suffix, size);
		if (suffixLen <= 0) {
			return null;
		}
		return { start: size - suffixLen, end: size - 1 };
	}
	const offset = "offset" in range && range.offset !== undefined ? range.offset : 0;
	if (offset < 0 || offset >= size) {
		return null;
	}
	const length = "length" in range && range.length !== undefined ? range.length : size - offset;
	if (length <= 0) {
		return null;
	}
	return { start: offset, end: Math.min(offset + length - 1, size - 1) };
}

function rangeNotSatisfiable(size: number | string): Response {
	return new Response("Range Not Satisfiable", {
		status: 416,
		headers: withCors({
			"Content-Range": `bytes */${size}`,
		}),
	});
}

function isRangeError(err: unknown): boolean {
	if (!(err instanceof Error)) {
		return false;
	}
	return err.message.includes("(10039)") || /range/i.test(err.message);
}

function isR2ObjectBody(obj: R2Object | R2ObjectBody): obj is R2ObjectBody {
	return "body" in obj;
}

function notFound(): Response {
	return new Response("Not Found", {
		status: 404,
		headers: withCors(),
	});
}

function validateSimpleRange(rangeHeader: string, size: number): boolean {
	const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
	if (!match) {
		return true;
	}
	const [, startStr, endStr] = match;
	if (!startStr && !endStr) {
		return false;
	}
	if (size <= 0) {
		return false;
	}
	if (!startStr) {
		const suffix = Number(endStr);
		return Number.isFinite(suffix) && suffix > 0;
	}
	const start = Number(startStr);
	if (!Number.isFinite(start) || start >= size) {
		return false;
	}
	if (endStr) {
		const end = Number(endStr);
		if (!Number.isFinite(end) || end < start) {
			return false;
		}
	}
	return true;
}

export default {
	async fetch(request: Request): Promise<Response> {
		if (request.method === "OPTIONS") {
			return new Response(null, {
				status: 204,
				headers: withCors({
					"Access-Control-Max-Age": "86400",
				}),
			});
		}

		if (request.method !== "GET" && request.method !== "HEAD") {
			return new Response("Method Not Allowed", {
				status: 405,
				headers: withCors({
					Allow: "GET, HEAD, OPTIONS",
				}),
			});
		}

		const url = new URL(request.url);
		if (/%2e|%2f|\\|\.\./i.test(url.pathname)) {
			return notFound();
		}

		const match = ALLOWED_PATH_RE.exec(url.pathname);
		if (!match) {
			return notFound();
		}

		const filename = match[1];
		const ext = match[2];
		const key = `videos/campos/${filename}`;

		if (request.method === "HEAD") {
			const headObj = await env.VIDEOS.head(key);
			if (!headObj) {
				return notFound();
			}
			const headers = withCors();
			setAssetHeaders(headers, ext, headObj.httpEtag);
			headers.set("Content-Length", String(headObj.size));
			return new Response(null, { status: 200, headers });
		}

		const rangeHeader = request.headers.get("range");
		const ifNoneMatch = request.headers.get("if-none-match");
		const ifRange = request.headers.get("if-range");

		if (rangeHeader) {
			let useRange = true;
			if (ifRange) {
				const headObj = await env.VIDEOS.head(key);
				if (!headObj) {
					return notFound();
				}
				if (!matchesIfRange(ifRange, headObj.httpEtag)) {
					useRange = false;
				} else if (!validateSimpleRange(rangeHeader, headObj.size)) {
					return rangeNotSatisfiable(headObj.size);
				}
			}

			if (useRange) {
				let object: R2ObjectBody | null;
				try {
					object = await env.VIDEOS.get(key, { range: request.headers });
				} catch (error) {
					if (isRangeError(error)) {
						const headObj = await env.VIDEOS.head(key);
						if (!headObj) {
							return notFound();
						}
						return rangeNotSatisfiable(headObj.size);
					}
					throw error;
				}

				if (!object) {
					return notFound();
				}

				if (!validateSimpleRange(rangeHeader, object.size)) {
					await object.body.cancel();
					return rangeNotSatisfiable(object.size);
				}

				const headers = withCors();
				setAssetHeaders(headers, ext, object.httpEtag);

				if (object.range) {
					const bounds = computeByteRange(object.range, object.size);
					if (!bounds) {
						return rangeNotSatisfiable(object.size);
					}
					headers.set("Content-Range", `bytes ${bounds.start}-${bounds.end}/${object.size}`);
					headers.set("Content-Length", String(bounds.end - bounds.start + 1));
					return new Response(object.body, { status: 206, headers });
				}

				headers.set("Content-Length", String(object.size));
				return new Response(object.body, { status: 200, headers });
			}
		}

		if (ifNoneMatch) {
			const result = await env.VIDEOS.get(key, { onlyIf: request.headers });
			if (!result) {
				return notFound();
			}
			if (!isR2ObjectBody(result) || matchesIfNoneMatch(ifNoneMatch, result.httpEtag)) {
				const headers = withCors({
					ETag: result.httpEtag,
					"Cache-Control": CACHE_CONTROL,
				});
				return new Response(null, { status: 304, headers });
			}
			const headers = withCors();
			setAssetHeaders(headers, ext, result.httpEtag);
			headers.set("Content-Length", String(result.size));
			return new Response(result.body, { status: 200, headers });
		}

		const object = await env.VIDEOS.get(key);
		if (!object) {
			return notFound();
		}

		const headers = withCors();
		setAssetHeaders(headers, ext, object.httpEtag);
		headers.set("Content-Length", String(object.size));
		return new Response(object.body, { status: 200, headers });
	},
} satisfies ExportedHandler;
