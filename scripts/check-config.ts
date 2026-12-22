import { CONFIG, DEFAULT_KEY, hasAccounts } from '../src/config.ts';
import { ACCOUNT_KEY_REGEX, PROTOCOL, SHORTCUT_REGEX } from '../src/constants.ts';

const problems: Array<string> = [];
const keys = new Set<string>();
const accountKeys = new Set<string>();

for (const [host, targets] of Object.entries(CONFIG)) {
	if (URL.parse(PROTOCOL + host)?.host !== host) {
		problems.push(`'${host}' is not a valid host.`);
	}

	for (const target of targets) {
		if (target.search && target.search.includes('{account}') !== hasAccounts(target)) {
			problems.push(`'${target.keys[0]}' must have {account} in both path and search, or in neither.`);
		}

		for (const key of target.keys) {
			if (`.${key}`.match(SHORTCUT_REGEX)?.[2] !== key) problems.push(`'${key}' can only use a-z, 0-9 and '-'.`);
			if (keys.has(key)) problems.push(`'${key}' is used more than once.`);

			keys.add(key);
			if (hasAccounts(target)) accountKeys.add(key);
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
