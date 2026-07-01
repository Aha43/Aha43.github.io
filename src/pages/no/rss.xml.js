import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../../consts';
import { getPosts, postHref, slugFromId } from '../../i18n';

export async function GET(context) {
	const lang = 'no';
	const posts = await getPosts(lang);
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION[lang],
		site: context.site,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			link: postHref(lang, slugFromId(post.id)),
		})),
	});
}
