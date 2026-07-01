import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Posts live in per-language folders: src/content/blog/en/<slug>.md and
// src/content/blog/no/<slug>.md. The two files for the same post share the
// same <slug>, which links them together (used by the language switcher).
// The post `id` therefore looks like "en/hello-world" or "no/hello-world".
const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// Drafts are hidden from the built site and feeds, but visible in `npm run dev`.
			draft: z.boolean().default(false),
		}),
});

export const collections = { blog };
