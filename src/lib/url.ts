// Site base path ('' at the domain root, or e.g. '/repo-name'), without a trailing slash.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a root-relative path ('/projects/x') with the site base path. */
export function url(path = '/'): string {
	return `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Strip the base path from a pathname: '/repo-name/projects/x' -> '/projects/x'. */
export function stripBase(pathname: string): string {
	const rest = BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
	return rest.startsWith('/') ? rest : `/${rest}`;
}
