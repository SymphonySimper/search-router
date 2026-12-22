import { CONFIG, DEFAULT_KEY } from '../src/config.ts';
import { ACCOUNT_KEY_REGEX, KEY_PATTERN, PROTOCOL } from '../src/constants.ts';

const KEY_REGEX = new RegExp(`^${KEY_PATTERN}$`);

const problems: Array<string> = [];
const keys = new Set<string>();
const accountKeys = new Set<string>();

for (const [host, targets] of Object.entries(CONFIG)) {
	if (host !== encodeURIComponent(host) || !URL.canParse(PROTOCOL + host)) {
		problems.push(`'${host}' is not a valid host.`);
	}

	for (const target of targets) {
		const hasAccounts = target.path?.includes('{account}') ?? false;

		if (target.search && target.search.includes('{account}') !== hasAccounts) {
			problems.push(`'${target.keys[0]}' must have {account} in both path and search, or in neither.`);
		}

		for (const key of target.keys) {
			if (!KEY_REGEX.test(key)) problems.push(`'${key}' is not a valid key. It should match '${KEY_PATTERN}'.`);
			if (keys.has(key)) problems.push(`'${key}' is used more than once.`);

			keys.add(key);
			if (hasAccounts) accountKeys.add(key);
		}
	}
}

for (const key of keys) {
	const baseKey = key.match(ACCOUNT_KEY_REGEX)?.[1];
	if (baseKey && accountKeys.has(baseKey)) problems.push(`'${key}' is already an account of '${baseKey}'.`);
}

const defaultTarget = Object.values(CONFIG)
	.flat()
	.find((target) => target.keys.includes(DEFAULT_KEY));
if (!defaultTarget?.search) problems.push(`'${DEFAULT_KEY}' must be a key of a target with search.`);

if (problems.length > 0) {
	console.error(problems.join('\n'));
	process.exit(1);
}
