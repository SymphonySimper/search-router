import { CONFIG, DEFAULT_KEY, hasAccounts, type Target } from './config.ts';
import { ACCOUNT_KEY_REGEX, PROTOCOL, SHORTCUT_REGEX } from './constants.ts';

type Route = Omit<Target, 'keys'> & { host: string };

const ROUTES = new Map<string, Route>();

for (const [host, targets] of Object.entries(CONFIG)) {
	for (const { keys, ...target } of targets) {
		for (const key of keys) ROUTES.set(key, { host, ...target });
	}
}

function findShortcut(key: string): { route: Route; account?: string } | null {
	const exact = ROUTES.get(key);
	if (exact) return { route: exact };

	const [, baseKey, account] = key.match(ACCOUNT_KEY_REGEX) ?? [];
	const route = ROUTES.get(baseKey);
	return route && hasAccounts(route) ? { route, account } : null;
}

function buildUrl(host: string, template: string, query = '', account = '0'): string {
	return PROTOCOL + host + template.replace('{account}', account).replace('{query}', encodeURIComponent(query));
}

function searchDefault(query: string): string {
	const { host, search } = ROUTES.get(DEFAULT_KEY)!;
	return buildUrl(host, search!, query);
}

function readQuery(url: URL): string {
	// pathname search takes precedence over param search
	const pathname = url.pathname.slice(1);
	if (!pathname) return url.searchParams.get('q') ?? '';

	try {
		return decodeURIComponent(pathname);
	} catch {
		return pathname;
	}
}

export function getUrlForRequest(url: URL): string | null {
	const query = readQuery(url).trim();
	if (!query) return null;

	const match = query.match(SHORTCUT_REGEX);
	const shortcut = match && findShortcut(match[2]);
	if (!shortcut) return searchDefault(query);

	const { route, account } = shortcut;
	const { host, path = '', search } = route;
	const terms = query.slice(match[0].length).trim();

	if (!terms) return buildUrl(host, path, '', account);
	if (!search || match[1] === '..') return searchDefault(`site:${host} ${terms}`);

	return buildUrl(host, search, terms, account);
}
