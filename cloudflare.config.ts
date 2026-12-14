import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "6ca-me",
		compatibilityDate: "2026-02-18",
		observability: {
			enabled: true,
		},
		assets: {
			notFoundHandling: "404-page",
		},
		domains: [
			"6ca.me",
			"www.6ca.me",
		],
	},
});
