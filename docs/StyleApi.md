# StyleApi

All URIs are relative to *https://api.gaffer.team*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**comparePlayerStyle**](StyleApi.md#compareplayerstyle) | **GET** /v1/players/{id}/style/compare/{other_id} | Compare two players\&#39; style |
| [**getPlayerStyle**](StyleApi.md#getplayerstyle) | **GET** /v1/players/{id}/style | Get a player\&#39;s style traits |
| [**getSimilarStylePlayers**](StyleApi.md#getsimilarstyleplayers) | **GET** /v1/players/{id}/style/similar | Get the most similar players by style |
| [**listStyleTraits**](StyleApi.md#liststyletraits) | **GET** /v1/style/traits | List style traits |
| [**searchStylePlayers**](StyleApi.md#searchstyleplayers) | **GET** /v1/style/players | Search players by style traits |



## comparePlayerStyle

> TraitComparison comparePlayerStyle(id, other_id, id_source)

Compare two players\&#39; style

Compares the career style profiles of two players: their overall similarity, each trait\&#39;s part in it, and the traits side by side. Profiles are built only from matches in competitions your license covers. Returns 400 when both ids are the same player, and 403 when either player has data but none of it is covered. On errors, &#x60;detail&#x60; names the player that failed.

### Example

```ts
import {
  Configuration,
  StyleApi,
} from 'gaffer';
import type { ComparePlayerStyleRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new StyleApi(config);

  const body = {
    // number
    id: 789,
    // number
    other_id: 789,
    // ExternalSource | Read the player ids in the path as ids at this provider instead of ours. Returns 404 when we have no link for an id. (optional)
    id_source: ...,
  } satisfies ComparePlayerStyleRequest;

  try {
    const data = await api.comparePlayerStyle(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **id** | `number` |  | [Defaults to `undefined`] |
| **other_id** | `number` |  | [Defaults to `undefined`] |
| **id_source** | `ExternalSource` | Read the player ids in the path as ids at this provider instead of ours. Returns 404 when we have no link for an id. | [Optional] [Defaults to `undefined`] [Enum: smrtstats, transfermarkt, sofascore, statsbomb, wyscout, impect] |

### Return type

[**TraitComparison**](TraitComparison.md)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | The comparison. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **400** | The request is malformed or a parameter is invalid. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **403** | Your license does not cover the requested data. Problem type &#x60;https://api.gaffer.team/problems/not-licensed&#x60; when it does not include this endpoint\&#39;s group at all, checked before anything else, and &#x60;https://api.gaffer.team/problems/not-covered&#x60; when it includes the group but not the competitions the data comes from. |  -  |
| **404** | No style profile can be built. Problem type &#x60;https://api.gaffer.team/problems/not-found&#x60; when the player does not exist, &#x60;https://api.gaffer.team/problems/no-data&#x60; when they have no matches in the selected scope, and &#x60;https://api.gaffer.team/problems/insufficient-minutes&#x60; when their covered open-play minutes are below the minimum for a profile; that last check runs after the 403. &#x60;detail&#x60; says what failed. |  -  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getPlayerStyle

> PlayerTraits getPlayerStyle(id, id_source, season, club_id)

Get a player\&#39;s style traits

Traits over the matches selected by &#x60;season&#x60; and &#x60;club_id&#x60;. Without &#x60;season&#x60;, over the player\&#39;s last finished season and the season in progress: the latest season with matches in a covered competition whose season has ended, plus the matches of seasons that have not ended. Each match counts in proportion to its open-play minutes. Filters combine: every season listed, at the club when one is given. Each filter must match: a season or club with no matches for the player returns 404 &#x60;no-data&#x60;, even when the other filters match. Only matches in competitions your license covers are used, and &#x60;scope&#x60; lists what went in. Returns 403 when the player has data in the selected scope but none of it is covered.

### Example

```ts
import {
  Configuration,
  StyleApi,
} from 'gaffer';
import type { GetPlayerStyleRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new StyleApi(config);

  const body = {
    // number
    id: 789,
    // ExternalSource | Read the player ids in the path as ids at this provider instead of ours. Returns 404 when we have no link for an id. (optional)
    id_source: ...,
    // Set<string> | Repeat to select several seasons, e.g. `season=2023/24&season=2024/25`; their matches are merged. A malformed season such as `2024/99`, or a season given twice, returns 400. (optional)
    season: ...,
    // number | One club. For traits per club, make one request per club. (optional)
    club_id: 789,
  } satisfies GetPlayerStyleRequest;

  try {
    const data = await api.getPlayerStyle(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **id** | `number` |  | [Defaults to `undefined`] |
| **id_source** | `ExternalSource` | Read the player ids in the path as ids at this provider instead of ours. Returns 404 when we have no link for an id. | [Optional] [Defaults to `undefined`] [Enum: smrtstats, transfermarkt, sofascore, statsbomb, wyscout, impect] |
| **season** | `Set<string>` | Repeat to select several seasons, e.g. &#x60;season&#x3D;2023/24&amp;season&#x3D;2024/25&#x60;; their matches are merged. A malformed season such as &#x60;2024/99&#x60;, or a season given twice, returns 400. | [Optional] |
| **club_id** | `number` | One club. For traits per club, make one request per club. | [Optional] [Defaults to `undefined`] |

### Return type

[**PlayerTraits**](PlayerTraits.md)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | The player\&#39;s traits over the selected scope. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **400** | The request is malformed or a parameter is invalid. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **403** | Your license does not cover the requested data. Problem type &#x60;https://api.gaffer.team/problems/not-licensed&#x60; when it does not include this endpoint\&#39;s group at all, checked before anything else, and &#x60;https://api.gaffer.team/problems/not-covered&#x60; when it includes the group but not the competitions the data comes from. |  -  |
| **404** | No style profile can be built. Problem type &#x60;https://api.gaffer.team/problems/not-found&#x60; when the player does not exist, &#x60;https://api.gaffer.team/problems/no-data&#x60; when they have no matches in the selected scope, and &#x60;https://api.gaffer.team/problems/insufficient-minutes&#x60; when their covered open-play minutes are below the minimum for a profile; that last check runs after the 403. &#x60;detail&#x60; says what failed. |  -  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getSimilarStylePlayers

> SimilarPlayers getSimilarStylePlayers(id, id_source, limit, min_evidence)

Get the most similar players by style

Ranks other players by similarity between career style profiles, most similar first; ties are ordered by id. Profiles are built only from matches in competitions your license covers, so players without enough covered open-play minutes for a profile never appear. Returns 403 when the player has data but none of it is covered.

### Example

```ts
import {
  Configuration,
  StyleApi,
} from 'gaffer';
import type { GetSimilarStylePlayersRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new StyleApi(config);

  const body = {
    // number
    id: 789,
    // ExternalSource | Read the player ids in the path as ids at this provider instead of ours. Returns 404 when we have no link for an id. (optional)
    id_source: ...,
    // number | The number of players to give. A value that is not in the range 1 to 50 gives 400. (optional)
    limit: 56,
    // number | Gives only the players whose `evidence` is at least this value. The comparison uses the rounded value in the response. It does not apply to the player in the path or in `player_id`. A value that is not in the range 0 to 1 gives 400. (optional)
    min_evidence: 3.4,
  } satisfies GetSimilarStylePlayersRequest;

  try {
    const data = await api.getSimilarStylePlayers(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **id** | `number` |  | [Defaults to `undefined`] |
| **id_source** | `ExternalSource` | Read the player ids in the path as ids at this provider instead of ours. Returns 404 when we have no link for an id. | [Optional] [Defaults to `undefined`] [Enum: smrtstats, transfermarkt, sofascore, statsbomb, wyscout, impect] |
| **limit** | `number` | The number of players to give. A value that is not in the range 1 to 50 gives 400. | [Optional] [Defaults to `10`] |
| **min_evidence** | `number` | Gives only the players whose &#x60;evidence&#x60; is at least this value. The comparison uses the rounded value in the response. It does not apply to the player in the path or in &#x60;player_id&#x60;. A value that is not in the range 0 to 1 gives 400. | [Optional] [Defaults to `0`] |

### Return type

[**SimilarPlayers**](SimilarPlayers.md)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | The most similar players. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **400** | The request is malformed or a parameter is invalid. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **403** | Your license does not cover the requested data. Problem type &#x60;https://api.gaffer.team/problems/not-licensed&#x60; when it does not include this endpoint\&#39;s group at all, checked before anything else, and &#x60;https://api.gaffer.team/problems/not-covered&#x60; when it includes the group but not the competitions the data comes from. |  -  |
| **404** | No style profile can be built. Problem type &#x60;https://api.gaffer.team/problems/not-found&#x60; when the player does not exist, &#x60;https://api.gaffer.team/problems/no-data&#x60; when they have no matches in the selected scope, and &#x60;https://api.gaffer.team/problems/insufficient-minutes&#x60; when their covered open-play minutes are below the minimum for a profile; that last check runs after the 403. &#x60;detail&#x60; says what failed. |  -  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listStyleTraits

> TraitCatalog listStyleTraits()

List style traits

Every trait key that can appear in style responses, with what it measures. A trait is marked deprecated before it is removed.

### Example

```ts
import {
  Configuration,
  StyleApi,
} from 'gaffer';
import type { ListStyleTraitsRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new StyleApi(config);

  try {
    const data = await api.listStyleTraits();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**TraitCatalog**](TraitCatalog.md)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | The trait catalog. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **403** | Your license does not cover the requested data. Problem type &#x60;https://api.gaffer.team/problems/not-licensed&#x60; when it does not include this endpoint\&#39;s group at all, checked before anything else, and &#x60;https://api.gaffer.team/problems/not-covered&#x60; when it includes the group but not the competitions the data comes from. |  -  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## searchStylePlayers

> TraitSearch searchStylePlayers(trait, player_id, id_source, limit, min_evidence)

Search players by style traits

Gives the players whose career style profile is nearest to the trait values that you request. The nearest player is first. To find the players that are nearest to one player on some traits, give &#x60;player_id&#x60;. [Search by traits](https://docs.gaffer.team/style#search-by-traits) tells how the targets and the distance work.  A profile uses only the matches in the competitions that your license covers. Thus, a player who does not have enough covered open-play minutes for a profile is not in the results.

### Example

```ts
import {
  Configuration,
  StyleApi,
} from 'gaffer';
import type { SearchStylePlayersRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new StyleApi(config);

  const body = {
    // Array<string> | A trait key from /v1/style/traits, with an optional target from -1 to 1, for example `pressing:-0.5`. Give the parameter one time for each trait. [Search by traits](https://docs.gaffer.team/style#search-by-traits) gives the default targets and the errors.
    trait: ...,
    // number | The player whose career style profile gives the default targets. That player is not in the results. If the player has no profile, you get the same error as on /v1/players/{id}/style/similar. (optional)
    player_id: 789,
    // ExternalSource | Read `player_id` as an id at this provider, not as our id. You must also give `player_id`. If we have no link for the id, you get 404. (optional)
    id_source: ...,
    // number | The number of players to give. A value that is not in the range 1 to 50 gives 400. (optional)
    limit: 56,
    // number | Gives only the players whose `evidence` is at least this value. The comparison uses the rounded value in the response. It does not apply to the player in the path or in `player_id`. A value that is not in the range 0 to 1 gives 400. (optional)
    min_evidence: 3.4,
  } satisfies SearchStylePlayersRequest;

  try {
    const data = await api.searchStylePlayers(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **trait** | `Array<string>` | A trait key from /v1/style/traits, with an optional target from -1 to 1, for example &#x60;pressing:-0.5&#x60;. Give the parameter one time for each trait. [Search by traits](https://docs.gaffer.team/style#search-by-traits) gives the default targets and the errors. | |
| **player_id** | `number` | The player whose career style profile gives the default targets. That player is not in the results. If the player has no profile, you get the same error as on /v1/players/{id}/style/similar. | [Optional] [Defaults to `undefined`] |
| **id_source** | `ExternalSource` | Read &#x60;player_id&#x60; as an id at this provider, not as our id. You must also give &#x60;player_id&#x60;. If we have no link for the id, you get 404. | [Optional] [Defaults to `undefined`] [Enum: smrtstats, transfermarkt, sofascore, statsbomb, wyscout, impect] |
| **limit** | `number` | The number of players to give. A value that is not in the range 1 to 50 gives 400. | [Optional] [Defaults to `10`] |
| **min_evidence** | `number` | Gives only the players whose &#x60;evidence&#x60; is at least this value. The comparison uses the rounded value in the response. It does not apply to the player in the path or in &#x60;player_id&#x60;. A value that is not in the range 0 to 1 gives 400. | [Optional] [Defaults to `0`] |

### Return type

[**TraitSearch**](TraitSearch.md)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | The closest players. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **400** | The request is malformed or a parameter is invalid. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **403** | Your license does not cover the requested data. Problem type &#x60;https://api.gaffer.team/problems/not-licensed&#x60; when it does not include this endpoint\&#39;s group at all, checked before anything else, and &#x60;https://api.gaffer.team/problems/not-covered&#x60; when it includes the group but not the competitions the data comes from. |  -  |
| **404** | No style profile can be built. Problem type &#x60;https://api.gaffer.team/problems/not-found&#x60; when the player does not exist, &#x60;https://api.gaffer.team/problems/no-data&#x60; when they have no matches in the selected scope, and &#x60;https://api.gaffer.team/problems/insufficient-minutes&#x60; when their covered open-play minutes are below the minimum for a profile; that last check runs after the 403. &#x60;detail&#x60; says what failed. |  -  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

