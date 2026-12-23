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
				en: 'DSA3',
				fr: 'ASD3',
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
				Search: './src/components/Search.astro',
				SocialIcons: './src/components/SocialIcons.astro',
				Footer: './src/components/Footer.astro',
			},
			sidebar: [
				{
					label: 'Course',
					translations: { fr: 'Cours' },
					items: [{ autogenerate: { directory: 'course' } }],
				},
				{
					label: 'Travaux dirigés',
					items: [
						{ label: 'Series 0 — Basics revision', translations: { fr: 'Série 0 — Révision des bases' }, collapsed: true, items: [{ autogenerate: { directory: 'td/series-0' } }] },
						{ label: 'Series 1 — Algorithm Complexity', translations: { fr: 'Série 1 — Complexité des algorithmes' }, collapsed: true, items: [{ autogenerate: { directory: 'td/complexity' } }] },
						{ label: 'Series 2 — Linked Lists', translations: { fr: 'Série 2 — Listes chaînées' }, collapsed: true, items: [{ autogenerate: { directory: 'td/linked-lists' } }] },
						{ label: 'Series 3 — Stacks and Queues', translations: { fr: 'Série 3 — Piles et files' }, collapsed: true, items: [{ autogenerate: { directory: 'td/stack-queues' } }] },
						{ label: 'Series 4 — Recursion', translations: { fr: 'Série 4 — Récursivité' }, collapsed: true, items: [{ autogenerate: { directory: 'td/recursion' } }] },
					],
				},
				{
					label: 'TP (Labs)',
					translations: { fr: 'TP (Travaux pratiques)' },
					items: [
						{ label: 'Lab 2 — Linked lists', translations: { fr: 'TP 2 — Listes chaînées' }, collapsed: true, items: [{ autogenerate: { directory: 'tp/lab-2' } }] },
						{ label: 'Lab 3 — Stacks and queues', translations: { fr: 'TP 3 — Piles et files' }, collapsed: true, items: [{ autogenerate: { directory: 'tp/lab-3' } }] },
						{ label: 'Lab 4 — Recursion', translations: { fr: 'TP 4 — Récursivité' }, collapsed: true, items: [{ autogenerate: { directory: 'tp/lab-4' } }] },
					],
				},
			],
		}),
	],
});