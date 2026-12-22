export const RESERVED_PATHNAMES = {
	favicon: '/favicon.ico',
};

export const SEARCH_QUERY_PARAM = 'q';

export const DEFAULT_HEADERS: HeadersInit = {
	'referrer-policy': 'no-referrer',
	'x-robots-tag': 'noindex',
	// refer: https://hstspreload.org/?domain=p1a.in#submission-requirements
	'strict-transport-security': 'max-age=31536000; includeSubDomains; preload',
};

export const KEY_PATTERN = '[a-z0-9-]+';
export const SITE_SEARCH_PREFIX = '..';
export const SEARCH_SHORTCUT_REGEX = new RegExp(`^(\\.{1,2})(${KEY_PATTERN})`);

export const ACCOUNT_PLACEHOLDER = '{account}';
export const DEFAULT_ACCOUNT = '0';
export const ACCOUNT_KEY_REGEX = /^(.*\D)(\d+)$/;

export const PROTOCOL = 'https://';
