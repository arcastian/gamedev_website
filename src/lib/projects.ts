import { getCollection } from 'astro:content';

/** All projects, in spreadsheet order. */
export async function getProjects() {
	const projects = await getCollection('projects');
	return projects.sort((a, b) => a.data.order - b.data.order);
}

/** Pulls the video id out of any YouTube link format. */
export function getYouTubeId(url: string | undefined): string | undefined {
	if (!url) return undefined;
	try {
		const u = new URL(url);
		if (u.hostname === 'youtu.be') return u.pathname.slice(1).split('/')[0] || undefined;
		if (u.searchParams.get('v')) return u.searchParams.get('v')!;
		const m = u.pathname.match(/\/(?:embed|shorts|live|v)\/([\w-]{6,})/);
		return m?.[1];
	} catch {
		return undefined;
	}
}
