import { defineConfig } from 'cf/config';
import * as entrypoint from './src/index.ts' with { type: 'cf-worker' };

export default defineConfig({
	worker: {
		name: 'search-router',
		entrypoint,
		compatibilityDate: '2026-08-18',
		domains: ['p1a.in'],
		workersDev: false,
		previewUrls: false,
		observability: { enabled: false },
	},
});
