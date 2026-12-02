// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// The solution files live one level above `site/` (in "TD Exercices/" and "TP Exercices/").
const repoRoot = fileURLToPath(new URL('..', import.meta.url));

// https://astro.build/config
export default defineConfig({
	markdown: {
		// Astro 7 renders Markdown with Sätteri by default; math needs the remark/rehype pipeline.
		// MDX inherits this processor.
		processor: unified({
			remarkPlugins: [remarkMath],
			rehypePlugins: [rehypeKatex],
		}),
	},
	vite: {
		server: {
			fs: {
				// Let the dev server read the original source files outside the project root.
				allow: [repoRoot],
			},
		},
	},
	integrations: [
		starlight({
			title: {
				en: 'DSA3 — TD & TP',
				fr: 'ASD3 — TD & TP',
			},
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				fr: { label: 'Français', lang: 'fr' },
			},
			// The 404 page is src/content/docs/404.md, rendered by the docs route.
			disable404Route: true,
			social: [
				{ icon: 'github', label: 'ASD-3-L2 (nxtroseven7)', href: 'https://github.com/nxtroseven7/ASD-3-L2' },
				{ icon: 'github', label: 'ASD-3-L2 (Younesidk)', href: 'https://github.com/Younesidk/ASD-3-L2' },
			],
			customCss: ['katex/dist/katex.min.css', './src/styles/site.css'],
			components: {
				// Hides the header search bar on the home page.
				Search: './src/components/Search.astro',
				SocialIcons: './src/components/SocialIcons.astro',
			},
			sidebar: [
				{
					label: 'TD (Tutorials)',
					translations: { fr: 'TD (Tutoriels)' },
					items: [
						{ label: 'Series 0 — Basics revision', translations: { fr: 'Série 0 — Révision des bases' }, items: [{ autogenerate: { directory: 'td/series-0' } }] },
					],
				},
				{
					label: 'TP (Labs)',
					translations: { fr: 'TP (Travaux pratiques)' },
					items: [
						{ label: 'Lab 2 — Linked lists', translations: { fr: 'TP 2 — Listes chaînées' }, items: [{ autogenerate: { directory: 'tp/lab-2' } }] },
						{ label: 'Lab 3 — Stacks and queues', translations: { fr: 'TP 3 — Piles et files' }, items: [{ autogenerate: { directory: 'tp/lab-3' } }] },
						{ label: 'Lab 4 — Recursion', translations: { fr: 'TP 4 — Récursivité' }, items: [{ autogenerate: { directory: 'tp/lab-4' } }] },
					],
				},
			],
		}),
	],
});