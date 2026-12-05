import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project in src/content/projects/.
// The file name is the project id: it sets the page URL (/projects/[id])
// and the image names ([id]_thumbnail, [id]_1, [id]_2, ...).
const projects = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/projects' }),
	schema: z.object({
		title: z.string(),
		/** Position in the grid and the Projects menu (lowest first). */
		order: z.number(),
		/** Shown on the grid card next to the title. */
		engine: z.string(),
		/** Which home page filters show this project (green cells in the sheet). */
		design: z.boolean().default(false),
		development: z.boolean().default(false),
		youtube: z.url().optional(),
		itch: z.url().optional(),
		/** Rows of the details column, in display order. Each item is one line. */
		details: z
			.array(
				z.object({
					label: z.string(),
					items: z.array(z.string()).min(1),
				}),
			)
			.default([]),
	}),
});

export const collections = { projects };
