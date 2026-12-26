export type Target = {
	keys: Array<string>;
	path?: `/${string}`;
	search?: `/${string}{query}${string}`;
};

export const DEFAULT_KEY = 'g';

export function hasAccounts(target: Omit<Target, 'keys'>): boolean {
	return target.path?.includes('{account}') ?? false;
}

export const CONFIG: Record<string, Array<Target>> = {
	// AI
	'chatgpt.com': [
		{ keys: ['gpt', 'a'], search: '/?q={query}' },
		{ keys: ['at'], search: '/?temporary-chat=true&q={query}' },
		{ keys: ['fg'], search: '/?temporary-chat=true&q=Fix%20grammar%20%60{query}%60' },
	],
	'gemini.google.com': [{ keys: ['gi'] }],

	// App stores
	'play.google.com': [{ keys: ['ps', 'playstore'], search: '/store/search?q={query}' }],

	// Bills
	'login.airfiber.co.in': [{ keys: ['airfiber', 'afr'], path: '/customer_portal' }],

	// Communication
	'app.element.io': [{ keys: ['element', 'matrix'] }],
	'discord.com': [{ keys: ['discord', 'dis'], path: '/channels/@me' }],
	'mail.google.com': [{ keys: ['gm'], path: '/mail/u/{account}', search: '/mail/u/{account}/#search/{query}' }],
	'meet.google.com': [{ keys: ['gmeet', 'meet'] }],
	'web.whatsapp.com': [{ keys: ['wp'] }],

	// Dev / browser
	'chromeenterprise.google': [{ keys: ['chrome-policy'], path: '/policies' }],

	// Dev / infrastructure
	'console.cloud.google.com': [{ keys: ['console', 'gcp'] }],
	'dash.cloudflare.com': [{ keys: ['cloudflare', 'flare', 'cf'] }],
	'porkbun.com': [{ keys: ['porkbun', 'pork', 'bun', 'domain'], search: '/checkout/search?q={query}' }],

	// Dev / learning
	'courses.joshwcomeau.com': [{ keys: ['josh'] }],
	'leetcode.com': [{ keys: ['leet', 'lt'] }],

	// Dev / Nix
	'nix.dev': [{ keys: ['nix-builtins', 'nb'], path: '/manual/nix/latest/language/builtins.html' }],
	'nixpkgs-tracker.ocfox.me': [{ keys: ['nix-pr-tracker', 'npt'], search: '/?pr={query}' }],
	'noogle.dev': [{ keys: ['noogle', 'ng'], search: '/q?term={query}' }],
	'search.nixos.org': [
		{
			keys: ['no'],
			path: '/options',
			search: '/options?channel=unstable&from=0&size=50&sort=relevance&type=packages&query={query}',
		},
		{
			keys: ['np'],
			path: '/packages',
			search: '/packages?channel=unstable&from=0&size=50&sort=relevance&type=packages&query={query}',
		},
	],
	'wiki.nixos.org': [{ keys: ['nix-wiki', 'nw'], path: '/wiki/NixOS_Wiki' }],

	// Dev / tools
	'github.com': [
		{ keys: ['github', 'gh'], search: '/search?q={query}' },
		{ keys: ['repos', 'repo'], path: '/repos?q=contributed-by%3A%40me', search: '/repos?q=contributed-by%3A%40me+{query}' },
		{ keys: ['dots'], path: '/SymphonySimper/.dotfiles' },
	],
	'regex101.com': [{ keys: ['regex101', 're101'] }],

	// Dev / web
	'developer.mozilla.org': [
		{ keys: ['mdn'] },
		{ keys: ['html', 'css', 'js'], path: '/en-US/play' },
		{ keys: ['mdn-scan', 'observatory'], path: '/en-US/observatory' },
	],
	'fonts.google.com': [{ keys: ['gfonts', 'fonts'] }, { keys: ['gicons'], path: '/icons' }],
	'icon-sets.iconify.design': [{ keys: ['iconify', 'icon'] }],
	'npmx.dev': [{ keys: ['npm'], search: '/search?q={query}' }],
	'svelte-changelog.dev': [{ keys: ['sv-log'] }],
	'svelte.dev': [{ keys: ['svelte', 'sv'] }],
	'tailwindcss.com': [{ keys: ['tailwind'], path: '/docs/installation' }],

	// Entertainment
	'www.netflix.com': [{ keys: ['netflix', 'flix'], search: '/search?q={query}' }],
	'tenor.com': [{ keys: ['t', 'gif'], search: '/search/{query}-gifs' }],
	'www.youtube.com': [{ keys: ['yt'], search: '/results?search_query={query}' }],

	// Finance
	'ims.indiapost.gov.in/plicustomerportal/home': [{ keys: ['pli'] }],
	'passbook.epfindia.gov.in': [{ keys: ['pfbook'], path: '/MemberPassBook/login' }],
	'unifiedportal-mem.epfindia.gov.in': [{ keys: ['epfo', 'pf'], path: '/memberinterface' }],

	// Gaming
	'steamdb.info': [{ keys: ['steamdb', 'sb'], search: '/search/?q={query}' }],
	'store.steampowered.com': [{ keys: ['steam', 'sm'], search: '/search?term={query}' }],
	'www.protondb.com': [{ keys: ['protondb', 'pb'], search: '/search?q={query}' }],

	// .new (keys should start with 'c')
	'cal.new': [{ keys: ['ccal'] }], // Google Calendar
	'doc.new': [{ keys: ['cdoc'] }], // Google Docs
	'gist.new': [{ keys: ['cgist'] }], // Github
	'meet.new': [{ keys: ['cmeet'] }], // Google Meet
	'repo.new': [{ keys: ['crepo'] }], // Github
	'sheet.new': [{ keys: ['csheet'] }], // Google Sheets
	'slide.new': [{ keys: ['cslide'] }], // Google Slides

	// Personal
	'symphonysimper.com': [{ keys: ['portfolio', 'i', 'my', 'me'] }, { keys: ['color', 'c'], path: '/color', search: '/color/{query}' }],

	// Productivity
	'calendar.google.com': [
		{ keys: ['cal', 'calendar'], path: '/calendar/u/{account}/r', search: '/calendar/u/{account}/r/search?q={query}' },
	],
	'docs.google.com': [
		{ keys: ['doc', 'docs'], path: '/document/u/{account}/', search: '/document/u/{account}/?q={query}' },
		{ keys: ['slide', 'slides'], path: '/presentation/u/{account}/', search: '/presentation/u/{account}/?q={query}' },
		{ keys: ['sheet', 'sheets'], path: '/spreadsheets/u/{account}/', search: '/spreadsheets/u/{account}/?q={query}' },
	],
	'drive.google.com': [{ keys: ['gdrive', 'drive'], path: '/drive/u/{account}', search: '/drive/u/{account}/search?q={query}' }],
	'www.figma.com': [{ keys: ['figma'] }],

	// Search engines
	'search.brave.com': [{ keys: ['b'], search: '/search?q={query}' }],
	'www.google.com': [
		{ keys: ['g'], search: '/search?q={query}' },
		{ keys: ['flip', 'coin'], path: '/search?q=google%20flip%20a%20coin' },
		{ keys: ['map', 'm'], path: '/maps', search: '/maps/search/{query}' },
	],

	// Shopping
	'www.amazon.in': [{ keys: ['an'], search: '/s?k={query}' }],
	'www.flipkart.com': [{ keys: ['ft'], search: '/search?q={query}' }],

	// Social
	'www.reddit.com': [{ keys: ['reddit', 'rt'], search: '/search/?q={query}' }],
	'x.com': [{ keys: ['x', 'twitter'], search: '/search?q={query}' }],

	// Utilities
	'excalidraw.com': [{ keys: ['draw'] }],
	'monkeytype.com': [{ keys: ['monkey'] }],
	'speed.cloudflare.com': [{ keys: ['speed'] }],
	'squoosh.app': [{ keys: ['squoosh', 'sq'] }],
	'www.keybr.com': [{ keys: ['keybr'] }],
	'www.virustotal.com': [{ keys: ['virustotal', 'vt'] }],
};
