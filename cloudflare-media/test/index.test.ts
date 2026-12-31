import { env, exports } from "cloudflare:workers";
import { beforeAll, describe, expect, it } from "vite-plus/test";

const SAMPLE_MP4 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ01";
const SAMPLE_VTT = "WEBVTT\n\n00:00.000 --> 00:02.000\nOlá mundo\n";

async function readBytesAsText(res: Response): Promise<string> {
	return new TextDecoder().decode(await res.arrayBuffer());
}

describe("know-your-cs-media Worker", () => {
	beforeAll(async () => {
		await env.VIDEOS.put("videos/campos/aprender-a-aprender.mp4", SAMPLE_MP4, {
			httpMetadata: { contentType: "video/mp4" },
		});
		await env.VIDEOS.put("videos/campos/aprender-a-aprender.vtt", SAMPLE_VTT, {
			httpMetadata: { contentType: "text/vtt; charset=utf-8" },
		});
	});

	it("returns 404 for invalid paths, traversal attempts, and missing objects", async () => {
		const invalidPaths = [
			"/",
			"/videos/other/foo.mp4",
			"/videos/campos/foo.txt",
			"/videos/campos/UPPER.mp4",
			"/videos/campos/../aprender-a-aprender.mp4",
			"/videos/campos/%2e%2e/aprender-a-aprender.mp4",
			"/videos/campos/nao-existe.mp4",
		];
		for (const p of invalidPaths) {
			const res = await exports.default.fetch(`https://media.example.com${p}`);
			expect(res.status, p).toBe(404);
			expect(res.headers.get("access-control-allow-origin"), p).toBe("*");
		}
	});

	it("returns 405 for unsupported HTTP methods", async () => {
		const res = await exports.default.fetch(
			"https://media.example.com/videos/campos/aprender-a-aprender.mp4",
			{ method: "POST" },
		);
		expect(res.status).toBe(405);
		expect(res.headers.get("allow")).toBe("GET, HEAD, OPTIONS");
		expect(res.headers.get("access-control-allow-origin")).toBe("*");
	});

	it("handles OPTIONS preflight with CORS headers", async () => {
		const res = await exports.default.fetch(
			"https://media.example.com/videos/campos/aprender-a-aprender.mp4",
			{ method: "OPTIONS" },
		);
		expect(res.status).toBe(204);
		expect(res.headers.get("access-control-allow-origin")).toBe("*");
		expect(res.headers.get("access-control-allow-methods")).toContain("GET");
		expect(res.headers.get("access-control-allow-headers")).toContain("Range");
		expect(res.headers.get("access-control-expose-headers")).toContain("Content-Range");
	});

	it("serves HEAD metadata without body", async () => {
		const res = await exports.default.fetch(
			"https://media.example.com/videos/campos/aprender-a-aprender.mp4",
			{ method: "HEAD" },
		);
		expect(res.status).toBe(200);
		expect(res.headers.get("content-type")).toBe("video/mp4");
		expect(res.headers.get("content-length")).toBe(String(SAMPLE_MP4.length));
		expect(res.headers.get("accept-ranges")).toBe("bytes");
		expect(res.headers.get("cache-control")).toBe("public, max-age=31536000, immutable");
		expect(res.headers.get("etag")).toBeTruthy();
		expect(await readBytesAsText(res)).toBe("");
	});

	it("serves full GET responses for mp4 and vtt with CORS", async () => {
		const mp4 = await exports.default.fetch(
			"https://media.example.com/videos/campos/aprender-a-aprender.mp4",
		);
		expect(mp4.status).toBe(200);
		expect(mp4.headers.get("content-type")).toBe("video/mp4");
		expect(mp4.headers.get("access-control-allow-origin")).toBe("*");
		expect(await readBytesAsText(mp4)).toBe(SAMPLE_MP4);

		const vtt = await exports.default.fetch(
			"https://media.example.com/videos/campos/aprender-a-aprender.vtt",
		);
		expect(vtt.status).toBe(200);
		expect(vtt.headers.get("content-type")).toBe("text/vtt; charset=utf-8");
		expect(vtt.headers.get("access-control-allow-origin")).toBe("*");
		expect(await vtt.text()).toBe(SAMPLE_VTT);
	});

	it("serves 206 Partial Content for explicit byte ranges", async () => {
		const res = await exports.default.fetch(
			"https://media.example.com/videos/campos/aprender-a-aprender.mp4",
			{ headers: { Range: "bytes=0-15" } },
		);
		expect(res.status).toBe(206);
		expect(res.headers.get("content-range")).toBe(`bytes 0-15/${SAMPLE_MP4.length}`);
		expect(res.headers.get("content-length")).toBe("16");
		const body = await readBytesAsText(res);
		expect(body).toBe(SAMPLE_MP4.slice(0, 16));
	});

	it("serves 206 Partial Content for suffix byte ranges", async () => {
		const res = await exports.default.fetch(
			"https://media.example.com/videos/campos/aprender-a-aprender.mp4",
			{ headers: { Range: "bytes=-10" } },
		);
		expect(res.status).toBe(206);
		expect(res.headers.get("content-range")).toBe(
			`bytes ${SAMPLE_MP4.length - 10}-${SAMPLE_MP4.length - 1}/${SAMPLE_MP4.length}`,
		);
		expect(res.headers.get("content-length")).toBe("10");
		expect(await readBytesAsText(res)).toBe(SAMPLE_MP4.slice(-10));
	});

	it("returns 416 Range Not Satisfiable for out-of-bounds ranges", async () => {
		const res = await exports.default.fetch(
			"https://media.example.com/videos/campos/aprender-a-aprender.mp4",
			{ headers: { Range: "bytes=999999-" } },
		);
		expect(res.status).toBe(416);
		expect(res.headers.get("content-range")).toBe(`bytes */${SAMPLE_MP4.length}`);
		expect(res.headers.get("access-control-allow-origin")).toBe("*");
	});

	it("returns 304 Not Modified when If-None-Match matches ETag", async () => {
		const head = await exports.default.fetch(
			"https://media.example.com/videos/campos/aprender-a-aprender.mp4",
			{ method: "HEAD" },
		);
		const etag = head.headers.get("etag");
		expect(etag).toBeTruthy();

		const res = await exports.default.fetch(
			"https://media.example.com/videos/campos/aprender-a-aprender.mp4",
			{ headers: { "If-None-Match": etag ?? "" } },
		);
		expect(res.status).toBe(304);
		expect(res.headers.get("etag")).toBe(etag);
		expect(res.headers.get("access-control-allow-origin")).toBe("*");
	});

	it("ignores Range and returns 200 when If-Range does not match ETag", async () => {
		const res = await exports.default.fetch(
			"https://media.example.com/videos/campos/aprender-a-aprender.mp4",
			{ headers: { Range: "bytes=0-5", "If-Range": '"stale-etag"' } },
		);
		expect(res.status).toBe(200);
		expect(await readBytesAsText(res)).toBe(SAMPLE_MP4);
	});
});
