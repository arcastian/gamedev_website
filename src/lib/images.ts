import type { ImageMetadata } from 'astro';

// Every image in src/assets/images, keyed by file name without extension
// (e.g. "zelix_thumbnail", "mail_icon", "zelix_1").
const files = import.meta.glob<{ default: ImageMetadata }>(
	'/src/assets/images/*.{png,jpg,jpeg,webp,svg}',
	{ eager: true },
);

const byName = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(files)) {
	const name = path.split('/').pop()!.replace(/\.[^.]+$/, '');
	byName.set(name, mod.default);
}

/** Look up an image by file name without extension. */
export function getImage(name: string): ImageMetadata | undefined {
	return byName.get(name);
}

/** Same as getImage, but fails the build if the file is missing. */
export function requireImage(name: string): ImageMetadata {
	const img = byName.get(name);
	if (!img) throw new Error(`Missing image "${name}" in src/assets/images/`);
	return img;
}

/** A project's thumbnail: [id]_thumbnail */
export function getThumbnail(id: string): ImageMetadata | undefined {
	return getImage(`${id}_thumbnail`);
}

/** A project's numbered gallery images: [id]_1, [id]_2, ... in number order */
export function getGallery(id: string): ImageMetadata[] {
	const pattern = new RegExp(`^${id}_(\\d+)$`);
	return [...byName.entries()]
		.map(([name, img]) => ({ n: Number(name.match(pattern)?.[1]), img }))
		.filter((x) => !Number.isNaN(x.n))
		.sort((a, b) => a.n - b.n)
		.map((x) => x.img);
}
