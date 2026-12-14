import { defineWranglerConfig } from "wrangler/experimental-config";

export default defineWranglerConfig({
	build: {
		command: "bun 6ca-ssg",
		watchDir: [
			"src",
			"modules.mjs",
		],
	},
	assetsDirectory: "./dst",
});
