import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "know-your-cs-media",
		compatibilityDate: "2026-12-30",
		entrypoint,
		env: {
			VIDEOS: bindings.r2({ name: "kycs-videos" }),
		},
	},
});
