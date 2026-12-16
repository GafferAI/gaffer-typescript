# Gaffer TypeScript SDK

The Gaffer TypeScript SDK gives typed access to the [Gaffer API](https://gaffer.team) from Node.js 18+.
Every request and response is typed, so your editor knows each field. It has no runtime
dependencies and uses the global `fetch`.

## Installation

Install from GitHub, pinned to a release so upgrades happen when you choose:

```sh
npm install github:GafferAI/gaffer-typescript#v1.0.0
```

In `package.json` the same pin reads `"gaffer": "github:GafferAI/gaffer-typescript#v1.0.0"`.
npm 12 refuses git dependencies unless you allow them: pass `--allow-git=root`, or add
`allow-git=root` to your project's `.npmrc`. With pnpm, use
`pnpm add github:GafferAI/gaffer-typescript#v1.0.0`.

## Usage

```ts
import Gaffer from "gaffer";

const client = new Gaffer(); // reads GAFFER_API_KEY from the environment

const players = await client.players.searchPlayers({ name: "ngolo" });
for (const player of players.data) {
  console.log(player.id, player.name);
}

const style = await client.style.getPlayerStyle({ id: players.data[0].id });
const wide = style.traits["wide_attacker"];
if (wide) {
  console.log(wide.value);
}
```

Traits are added and removed over time, so check that a trait is there before you read it and
handle keys you don't know. `client.style.listStyleTraits()` returns the current set.

You can also pass the key directly with `new Gaffer({ apiKey: "..." })`. Keep it out of source
control; an environment variable or a secrets manager is the safer place for it.

The client calls `https://api.gaffer.team`. To use another host, pass `baseURL` or set `GAFFER_BASE_URL`.

## Endpoints

| Method | Endpoint |
| --- | --- |
| `client.players.searchPlayers({ name, limit, offset })` | `GET /v1/players` |
| `client.players.getPlayer({ id })` | `GET /v1/players/{id}` |
| `client.style.getPlayerStyle({ id, season, club_id })` | `GET /v1/players/{id}/style` |
| `client.style.getSimilarStylePlayers({ id, limit, min_evidence })` | `GET /v1/players/{id}/style/similar` |
| `client.style.comparePlayerStyle({ id, other_id })` | `GET /v1/players/{id}/style/compare/{other_id}` |
| `client.style.listStyleTraits()` | `GET /v1/style/traits` |
| `client.style.searchStylePlayers({ trait, player_id, limit, min_evidence })` | `GET /v1/style/players` |
| `client.competitions.listCompetitions({ coverage, limit, offset })` | `GET /v1/competitions` |
| `client.health.getHealth()` | `GET /health` |

Each parameter and response field is described in [`docs/`](docs): start from
[PlayersApi](docs/PlayersApi.md), [StyleApi](docs/StyleApi.md),
[CompetitionsApi](docs/CompetitionsApi.md) and [HealthApi](docs/HealthApi.md).

### Pagination

List endpoints take `limit` (1–100) and `offset`, and return a `pagination` block:

```ts
let offset = 0;
while (true) {
  const page = await client.players.searchPlayers({ name: "silva", limit: 100, offset });
  for (const player of page.data) {
    console.log(player.name);
  }
  if (!page.pagination.has_more) {
    break;
  }
  offset += page.pagination.limit;
}
```

### Player ids from other providers

Endpoints that take a player id also accept an id from another provider via `id_source`:

```ts
import { ExternalSource } from "gaffer";

const player = await client.players.getPlayer({ id: 5001, id_source: ExternalSource.Transfermarkt });
```

The plain string `"transfermarkt"` works too.

### Seasons and clubs

By default a style profile covers the player's last finished season and the season in progress.
Choose other seasons with `season`, or narrow it to one club with `club_id`:

```ts
const seasons = await client.style.getPlayerStyle({ id: 101, season: new Set(["2023/24", "2024/25"]) });
const atClub = await client.style.getPlayerStyle({ id: 101, club_id: 11 });
```

## Handling errors

A non-2xx response throws a subclass of `Gaffer.APIError`. It has the `status`, the response
`headers` and the parsed [problem details](https://www.rfc-editor.org/rfc/rfc9457) on `problem`:

```ts
try {
  await client.style.getPlayerStyle({ id: 101 });
} catch (err) {
  if (err instanceof Gaffer.NotFoundError) {
    console.log(err.problem?.type, err.problem?.detail);
  } else if (err instanceof Gaffer.APIError) {
    console.log(err.status, err.problem);
  } else {
    throw err;
  }
}
```

| Status | Error |
| --- | --- |
| 400 | `BadRequestError` |
| 401 | `UnauthorizedError` |
| 403 | `ForbiddenError` |
| 404 | `NotFoundError` |
| 429 | `APIError` |
| 5xx | `ServiceError` |

The error classes are also named exports, as in `import { NotFoundError } from "gaffer"`.
`problem` is `undefined` when the body is not problem details, such as a proxy's error page.
`new Gaffer()` without a key throws a `GafferError`, the base class of `APIError`.

The SDK does not check arguments before it sends them: a one-letter name or a `limit` above 100
comes back from the API as a `BadRequestError`. A failed or aborted request throws a `FetchError`
with the original error on `cause`.

### Rate limits

A 429 response carries `Retry-After`, the number of seconds to wait:

```ts
import Gaffer, { type PlayerList } from "gaffer";

async function search(name: string): Promise<PlayerList> {
  try {
    return await client.players.searchPlayers({ name });
  } catch (err) {
    if (!(err instanceof Gaffer.APIError) || err.status !== 429) {
      throw err;
    }
    const seconds = Number(err.headers.get("Retry-After"));
    await new Promise((resolve) => setTimeout(resolve, seconds * 1000));
    return await client.players.searchPlayers({ name });
  }
}
```

Every response also carries `X-RateLimit-Limit`, `X-RateLimit-Remaining` and `X-RateLimit-Reset`.
Read them through the `Raw` variant of any method:

```ts
const response = await client.players.searchPlayersRaw({ name: "silva" });
console.log(response.raw.headers.get("X-RateLimit-Remaining"));
const players = await response.value();
```

### Timeouts

Every method takes `fetch` options as a second argument. Pass a `signal` to set a timeout or to
cancel a request:

```ts
await client.players.searchPlayers({ name: "silva" }, { signal: AbortSignal.timeout(10_000) });
```

## Requirements

Node.js 18 or newer. The package is an ES module; `require("gaffer")` works on Node.js 20.19+ and
22.12+.

## License

[MIT](LICENSE)
