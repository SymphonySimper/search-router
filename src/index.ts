import { getUrlForRequest } from './router.ts';

const HEADERS = {
	'referrer-policy': 'no-referrer',
	'x-robots-tag': 'noindex',
	// refer: https://hstspreload.org/?domain=p1a.in#submission-requirements
	'strict-transport-security': 'max-age=31536000; includeSubDomains; preload',
};

function respond(status: number, headers: Record<string, string>): Response {
	return new Response(null, { status, headers: { ...HEADERS, ...headers } });
}

export default {
	fetch(request): Response {
		const requestUrl = new URL(request.url);

		if (requestUrl.protocol === 'http:' && requestUrl.hostname !== 'localhost') {
			requestUrl.protocol = 'https:';
			return Response.redirect(requestUrl.href, 301);
		}

		if (requestUrl.pathname === '/favicon.ico') {
			return respond(404, { 'cache-control': 'private, max-age=86400' });
		}

		const location = getUrlForRequest(requestUrl);

		return location
			? respond(302, { location, 'cache-control': 'private, max-age=300' })
			: respond(404, { 'cache-control': 'private, no-store' });
	},
} satisfies ExportedHandler<Env>;
