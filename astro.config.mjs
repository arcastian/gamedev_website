// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// GitHub Pages: served from https://arcastian.github.io/gamedev_website/
	site: 'https://arcastian.github.io',
	base: '/gamedev_website',
	fonts: [
		{
			// Headings, name, labels
			name: 'Compagnon',
			cssVariable: '--font-heading',
			provider: fontProviders.local(),
			fallbacks: ['ui-monospace', 'Consolas', 'monospace'],
			options: {
				variants: [
					{ src: ['./src/assets/fonts/compagnon.medium.otf'], weight: 500, style: 'normal' },
				],
			},
		},
		{
			// Body text, nav
			name: 'Open Sans',
			cssVariable: '--font-body',
			provider: fontProviders.local(),
			fallbacks: ['system-ui', 'sans-serif'],
			options: {
				variants: [
					{ src: ['./src/assets/fonts/open-sans.light.ttf'], weight: 300, style: 'normal' },
					{ src: ['./src/assets/fonts/open-sans.regular.ttf'], weight: 400, style: 'normal' },
					{ src: ['./src/assets/fonts/open-sans.semibold.ttf'], weight: 600, style: 'normal' },
				],
			},
		},
	],
});
