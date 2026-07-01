import { getCollection, type CollectionEntry } from 'astro:content';

export const languages = {
	en: 'English',
	no: 'Norsk',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

// UI strings. Keys fall back to English if a translation is missing.
export const ui = {
	en: {
		'nav.home': 'Home',
		'nav.about': 'About',
		'home.tagline': "Notes and opinions on AI and where it's all heading.",
		'post.back': '← All posts',
		'post.updated': 'Updated',
		'post.readOther': 'Les på norsk',
		'lang.label': 'Language',
		'theme.label': 'Toggle dark mode',
		'notfound.title': 'Page not found',
		'notfound.body': "That page doesn't exist.",
		'notfound.home': 'Go home',
		'locale': 'en-US',
	},
	no: {
		'nav.home': 'Hjem',
		'nav.about': 'Om',
		'home.tagline': 'Notater og meninger om AI og hvor det hele bærer.',
		'post.back': '← Alle innlegg',
		'post.updated': 'Oppdatert',
		'post.readOther': 'Read in English',
		'lang.label': 'Språk',
		'theme.label': 'Bytt mørk modus',
		'notfound.title': 'Fant ikke siden',
		'notfound.body': 'Denne siden finnes ikke.',
		'notfound.home': 'Til forsiden',
		'locale': 'nb-NO',
	},
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function t(lang: Lang, key: UIKey): string {
	return ui[lang][key] ?? ui[defaultLang][key];
}

// --- Post id helpers ---------------------------------------------------------
// A post id is "<lang>/<slug>", e.g. "en/hello-world".

export function langFromId(id: string): Lang {
	return id.split('/')[0] as Lang;
}

export function slugFromId(id: string): string {
	return id.split('/').slice(1).join('/');
}

// --- Route helpers -----------------------------------------------------------

export function homeHref(lang: Lang): string {
	return lang === defaultLang ? '/' : `/${lang}/`;
}

export function aboutHref(lang: Lang): string {
	return lang === defaultLang ? '/about/' : `/${lang}/about/`;
}

export function postHref(lang: Lang, slug: string): string {
	return lang === defaultLang ? `/blog/${slug}/` : `/${lang}/blog/${slug}/`;
}

export function rssHref(lang: Lang): string {
	return lang === defaultLang ? '/rss.xml' : `/${lang}/rss.xml`;
}

export function otherLang(lang: Lang): Lang {
	return lang === 'en' ? 'no' : 'en';
}

// --- Content helpers ---------------------------------------------------------

/**
 * All published posts for a language, newest first.
 * Drafts are hidden in production builds but shown during `npm run dev`.
 */
export async function getPosts(lang: Lang): Promise<CollectionEntry<'blog'>[]> {
	const posts = await getCollection('blog', ({ id, data }) => {
		if (langFromId(id) !== lang) return false;
		if (import.meta.env.PROD && data.draft) return false;
		return true;
	});
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
