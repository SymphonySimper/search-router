# Search Router

A Cloudflare Worker that sends queries to configured search engines. A shortcut can also open a
configured target.

## Use

The examples use `go.example.com` as the address.

| You go to         | The worker sends you to                   |
| ----------------- | ----------------------------------------- |
| `/rust traits`    | Google, and it searches for `rust traits` |
| `/?q=rust traits` | the same                                  |
| `/.b rust`        | Brave, and it searches for `rust`         |
| `/.repos`         | `https://github.com/repos`                |
| `/.gh actions`    | GitHub, and it searches for `actions`     |
| `/..gh actions`   | Google, with a site search for GitHub     |
| `/.gm3`           | Gmail, for the account at `/u/3`          |
| `/.gm3 invoice`   | the same account, searching for `invoice` |
| `/.c 111`         | `https://symphonysimper.com/color/111`    |

- The pathname takes precedence over the `q` parameter.
- A shortcut starts with `.` and selects a target.
- A shortcut without search terms opens the target homepage.
- Two dots search the target host with the default engine, even when the target has its own search.
- A number after an account shortcut selects the account. Numbers start at 0, the default, and follow
  the browser's sign-in order.
- A target without its own search uses the default engine to search its host.
- Keys are case-sensitive. An unknown shortcut remains part of the default search query.
- An empty query returns a 404.

To use the worker as a browser search engine, set its address to `https://go.example.com/%s`.
For an Android launcher, use `https://go.example.com/?q=%s`.

## Configure

Targets are grouped by host in `src/config.ts`. Each key selects its target after `.`.

```ts
'github.com': [
	{ keys: ['github', 'gh'] },
	{ keys: ['repos', 'repo'], path: '/repos' },
],
```

`path` is the page that a shortcut opens on its own. `search` is the page that it opens with search
terms, and `{query}` marks where the terms go. Both start after the host.

```ts
'www.youtube.com': [{ keys: ['youtube', 'yt'], search: '/results?search_query={query}' }],
```

Add `{account}` to both when the host has numbered accounts. One target then covers all of them.

```ts
'mail.google.com': [{ keys: ['gm'], path: '/mail/u/{account}', search: '/mail/u/{account}/#search/{query}' }],
```

The worker uses HTTPS for every host. Without `search`, it uses the default engine to search the
target host.

Every deploy checks the configuration first. A mistake stops the deploy and tells you the reason.

## Commands

| Command       | What it does                       |
| ------------- | ---------------------------------- |
| `just init`   | Installs the packages              |
| `just dev`    | Runs it on your machine            |
| `just deploy` | Sends it to Cloudflare             |
| `just check`  | Checks the config, types and tests |
| `just format` | Formats the files                  |
