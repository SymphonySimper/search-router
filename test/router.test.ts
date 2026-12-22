import assert from 'node:assert/strict';
import { test } from 'node:test';

import { getUrlForRequest } from '../src/router.ts';

function go(query: string): string | null {
	return getUrlForRequest(new URL(`https://go.example.com/?q=${encodeURIComponent(query)}`));
}

test('plain text searches the default engine', () => {
	assert.equal(go('rust traits'), 'https://www.google.com/search?q=rust%20traits');
});

test('a query in the pathname works like the q parameter', () => {
	assert.equal(getUrlForRequest(new URL('https://go.example.com/.gh foo')), go('.gh foo'));
});

test('an empty query goes nowhere', () => {
	assert.equal(go(' '), null);
});

test('a shortcut alone opens the site', () => {
	assert.equal(go('.repos'), 'https://github.com/repos?q=contributed-by%3A%40me');
});

test('one dot searches the site itself', () => {
	assert.equal(go('.gh a&b'), 'https://github.com/search?q=a%26b');
});

test('two dots search the site with the default engine', () => {
	assert.equal(go('..gh foo'), 'https://www.google.com/search?q=site%3Agithub.com%20foo');
});

test('a site without its own search uses the default engine', () => {
	assert.equal(go('.mdn foo'), 'https://www.google.com/search?q=site%3Adeveloper.mozilla.org%20foo');
});

test('a number selects the account, and 0 is the default', () => {
	assert.equal(go('.gm'), 'https://mail.google.com/mail/u/0');
	assert.equal(go('.gm3'), 'https://mail.google.com/mail/u/3');
	assert.equal(go('.gm3 invoice'), 'https://mail.google.com/mail/u/3/#search/invoice');
});

test('a number after a site without accounts is not a shortcut', () => {
	assert.equal(go('.gh3'), 'https://www.google.com/search?q=.gh3');
});

test('an unknown shortcut is searched as text', () => {
	assert.equal(go('.nope foo'), 'https://www.google.com/search?q=.nope%20foo');
});
