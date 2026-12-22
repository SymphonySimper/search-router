import {
	ACCOUNT_KEY_REGEX,
	ACCOUNT_PLACEHOLDER,
	DEFAULT_ACCOUNT,
	SEARCH_QUERY_PARAM,
	SEARCH_SHORTCUT_REGEX,
	SITE_SEARCH_PREFIX,
} from './constants.ts';
import { DEFAULT_ROUTE, PARTS, ROUTES } from './generated.ts';
import type { DirectSearchRoute, Route } from './types.ts';

type ResultType = string | null;
type Shortcut = { route: Route; account: string };

function getPath(route: Route): string {
	return route.length === 2 || route.length === 4 ? PARTS[route[1]] : '';
}

function findShortcut(key: string): Shortcut | null {
	if (Object.hasOwn(ROUTES, key)) {
		return { route: ROUTES[key], account: DEFAULT_ACCOUNT };
	}

	const match = key.match(ACCOUNT_KEY_REGEX);
	if (!match || !Object.hasOwn(ROUTES, match[1])) return null;

	const route = ROUTES[match[1]];
	return getPath(route).includes(ACCOUNT_PLACEHOLDER) ? { route, account: match[2] } : null;
}

function buildHome(route: Route, account: string): string {
	return PARTS[route[0]] + getPath(route).replace(ACCOUNT_PLACEHOLDER, account);
}

function buildSearch(route: DirectSearchRoute, encodedQuery: string, account = DEFAULT_ACCOUNT): string {
	const [beforeIndex, afterIndex] = route.length === 3 ? [route[1], route[2]] : [route[2], route[3]];
	return buildHome(route, account) + PARTS[beforeIndex] + encodedQuery + PARTS[afterIndex];
}

export function getUrlForRequest(url: URL): ResultType {
	// pathname search takes precedence over param search
	let query: string = url.pathname.slice(1); // remove '/'

	if (query) {
		if (query.includes('%')) {
			try {
				query = decodeURIComponent(query);
			} catch {}
		}
	} else if (url.search) {
		query = url.searchParams.get(SEARCH_QUERY_PARAM) ?? '';
	}

	query = query.trim();

	if (query === '') {
		return null;
	}

	const match = query.startsWith('.') ? query.match(SEARCH_SHORTCUT_REGEX) : null;

	const shortcut = match ? findShortcut(match[2]) : null;

	if (!match || !shortcut) {
		return buildSearch(DEFAULT_ROUTE, encodeURIComponent(query));
	}

	const { route, account } = shortcut;
	query = query.slice(match[0].length).trim();

	if (query === '') {
		return buildHome(route, account);
	}

	if (match[1] === SITE_SEARCH_PREFIX || route.length === 1 || route.length === 2) {
		return buildSearch(DEFAULT_ROUTE, `site%3A${PARTS[route[0]]}%20${encodeURIComponent(query)}`);
	}

	return buildSearch(route, encodeURIComponent(query), account);
}
