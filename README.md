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
handle keys you don't know. `client.style.listStyleTraits()` returns the current set, and
`listBehaviourTraits()` and `listPhysicalTraits()` do the same for the other groups.

You can also pass the key directly with `new Gaffer({ apiKey: "..." })`. Keep it out of source
control; an environment variable or a secrets manager is the safer place for it.

The client calls `https://api.gaffer.team`. To use another host, pass `baseURL` or set `GAFFER_BASE_URL`.

## Endpoints

| Method | Endpoint |
| --- | --- |
| `client.players.searchPlayers({ name, limit, offset })` | `GET /v1/players` |
| `client.players.getPlayer({ id })` | `GET /v1/players/{id}` |
| `client.clubs.searchClubs({ name, limit, offset })` | `GET /v1/clubs` |
| `client.competitions.listCompetitions({ coverage, limit, offset })` | `GET /v1/competitions` |
| `client.competitions.getCompetition({ id })` | `GET /v1/competitions/{id}` |
| `client.style.getPlayerStyle({ id, season, club_id })` | `GET /v1/players/{id}/style` |
| `client.style.listStyleTraits()` | `GET /v1/style/traits` |
| `client.behaviour.getPlayerBehaviour({ id, season, club_id })` | `GET /v1/players/{id}/behaviour` |
| `client.behaviour.listBehaviourTraits()` | `GET /v1/behaviour/traits` |
| `client.physical.getPlayerPhysical({ id, season, club_id })` | `GET /v1/players/{id}/physical` |
| `client.physical.listPhysicalTraits()` | `GET /v1/physical/traits` |
| `client.similarity.getSimilarPlayers({ id, include, opposite, exclude, limit, min_evidence })` | `GET /v1/players/{id}/similar` |
| `client.similarity.comparePlayers({ id, other_id, include, exclude })` | `GET /v1/players/{id}/compare/{other_id}` |
| `client.profiles.createProfile({ body })` | `POST /v1/profiles` |
| `client.profiles.listProfiles({ limit, offset })` | `GET /v1/profiles` |
| `client.profiles.getProfile({ profile_id })` | `GET /v1/profiles/{profile_id}` |
| `client.profiles.updateProfile({ profile_id, body })` | `PUT /v1/profiles/{profile_id}` |
| `client.profiles.deleteProfile({ profile_id })` | `DELETE /v1/profiles/{profile_id}` |
| `client.profiles.searchProfilePlayers({ profile_id, season, competition_id, limit, min_evidence })` | `GET /v1/profiles/{profile_id}/players` |
| `client.profiles.comparePlayerWithProfile({ profile_id, player_id, season, competition_id })` | `GET /v1/profiles/{profile_id}/players/{player_id}` |
| `client.profiles.searchPlayersByTargets({ body, season, competition_id, limit, min_evidence })` | `POST /v1/profiles/search` |
| `client.health.getHealth()` | `GET /health` |

Each parameter and response field is described in [`docs/`](docs): start from
[PlayersApi](docs/PlayersApi.md), [ClubsApi](docs/ClubsApi.md),
[CompetitionsApi](docs/CompetitionsApi.md), [StyleApi](docs/StyleApi.md),
[BehaviourApi](docs/BehaviourApi.md), [PhysicalApi](docs/PhysicalApi.md),
[SimilarityApi](docs/SimilarityApi.md), [ProfilesApi](docs/ProfilesApi.md) and
[HealthApi](docs/HealthApi.md). Use these pages for the parameters and fields, and make the calls through
`client`, as in the table: the examples there do not give you the errors described below.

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

By default the style, behaviour and physical traits cover the player's last finished season and the
season in progress. Choose other seasons with `season`, or narrow them to one club with `club_id`:

```ts
const seasons = await client.style.getPlayerStyle({ id: 101, season: new Set(["2023/24", "2024/25"]) });
const atClub = await client.style.getPlayerStyle({ id: 101, club_id: 11 });
```

`client.clubs.searchClubs()` finds the id of a club, and `client.competitions.getCompetition()` lists
the seasons of a competition.

### Behaviour and physical

These traits are measured in their own unit. `value` and `percentile` are `null` when we have not
seen the player do it in the selected matches:

```ts
const physical = await client.physical.getPlayerPhysical({ id: 101 });
const topSpeed = physical.traits["top_speed"];
if (topSpeed && topSpeed.value !== null) {
  console.log(topSpeed.value, topSpeed.unit, topSpeed.percentile);
}
```

### Similar players

`getSimilarPlayers` ranks the players most like this one, and `comparePlayers` puts two players side
by side. Both use every group in your license that has enough data, unless you choose groups or traits:

```ts
const similar = await client.similarity.getSimilarPlayers({
  id: 101,
  include: new Set(["style", "physical.top_speed"]),
  opposite: new Set(["style.wide_attacker"]),
  limit: 5,
});
for (const player of similar.data) {
  console.log(player.name, player.similarity, player.missing);
}

const comparison = await client.similarity.comparePlayers({ id: 101, other_id: 102 });
console.log(comparison.similarity, comparison.groups.style?.similarity);
```

A `similarity` is `null` when the two players have no trait with a value for both. New groups are
added over time and also appear in `groups`, so ignore keys you don't know.

### Profiles

Save the kind of player you look for as a profile, and search for the players nearest to it. A style
target is a `value` from -1 to 1; behaviour and physical targets are a `percentile` from 0 to 1:

```ts
const profile = await client.profiles.createProfile({
  body: {
    name: "Fast wide attacker",
    targets: {
      style: { wide_attacker: { value: 0.8 } },
      physical: { top_speed: { percentile: 0.9 } },
    },
  },
});

const matches = await client.profiles.searchProfilePlayers({
  profile_id: profile.id,
  season: new Set(["2024/25"]),
});
for (const player of matches.data) {
  console.log(player.name, player.distance);
}
```

`updateProfile` replaces the name and all targets, so send the whole profile. To search without
saving anything, pass the targets to `searchPlayersByTargets`:

```ts
const nearest = await client.profiles.searchPlayersByTargets({
  body: { targets: { style: { wide_attacker: { value: 0.8 } } } },
});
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
| 409 | `ConflictError` |
| 429 | `APIError` |
| 5xx | `ServiceError` |

The error classes are also named exports, as in `import { NotFoundError } from "gaffer"`.
`problem` is `undefined` when the body is not problem details, such as a proxy's error page.
`new Gaffer()` without a key throws a `GafferError`, the base class of `APIError`.

The SDK does not check arguments before it sends them: a one-letter name or a `limit` above 100
comes back from the API as a `BadRequestError`. A request that fails or is aborted before the
response starts throws a `FetchError` with the original error on `cause`. When the connection drops or
the timeout passes while the response is read, you get the original error itself.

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

Every response to a request with a valid key, except `/health`, also carries `X-RateLimit-Limit`, `X-RateLimit-Remaining` and `X-RateLimit-Reset`.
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

To add a header, pass a function. A plain `headers` object replaces all headers, including your API key:

```ts
await client.players.searchPlayers({ name: "silva" }, async ({ init }) => ({
  headers: { ...init.headers, "X-Request-Id": "42" },
}));
```

## Requirements

Node.js 18 or newer. The package is an ES module; `require("gaffer")` works on Node.js 20.19+ and
22.12+.

## License

[MIT](LICENSE)
