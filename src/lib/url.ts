import { trimEnd, trimStart } from 'lodash-es';

/** Prefixes the site's base path, so links keep working on a github.io project page (e.g. /rg_construction/). */
export const withBase = (path: string): string => {
	const base = trimEnd(import.meta.env.BASE_URL, '/');
	return `${base}/${trimStart(path, '/')}`;
};
