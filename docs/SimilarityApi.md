# SimilarityApi

All URIs are relative to *https://api.gaffer.team*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**comparePlayers**](SimilarityApi.md#compareplayers) | **GET** /v1/players/{id}/compare/{other_id} | Compare two players |
| [**getSimilarPlayers**](SimilarityApi.md#getsimilarplayers) | **GET** /v1/players/{id}/similar | Get the most similar players |



## comparePlayers

> PlayerComparison comparePlayers(id, other_id, id_source, include, exclude)

Compare two players

Compares the career traits of two players: their overall similarity, their similarity in each group, and the traits side by side. &#x60;include&#x60; chooses the groups and traits that count, and &#x60;exclude&#x60; removes from them. A trait overrides its group in both.  A group named in &#x60;include&#x60;, directly or through one of its traits, must be in your license and have enough data for both players; otherwise you get the error of that group. Without &#x60;include&#x60;, every group counts and the groups that fail for either player are skipped; you get an error only when none is left. When both players have data but share no group, that is 404 &#x60;no-data&#x60;. When several groups fail, you get the error that comes first in the order of checks.  Only matches in competitions your license covers are used. Returns 400 when both ids are the same player. On errors about a player, &#x60;detail&#x60; names the player that failed. A trait without a value for one of the players is null and does not count.

### Example

```ts
import {
  Configuration,
  SimilarityApi,
} from 'gaffer';
import type { ComparePlayersRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new SimilarityApi(config);

  const body = {
    // number
    id: 789,
    // number
    other_id: 789,
    // ExternalSource | Read the player ids in the path as ids at this provider instead of ours. Returns 404 when we have no link for an id. (optional)
    id_source: ...,
    // Set<string> | A group or trait that counts, for example `include=style`. One trait is written with its group, such as `style.wide_attacker`; a single trait says little about how alike two players are, so give several. Give the parameter one time for each. Returns 400 for an unknown group or trait, and for a value given twice, in this parameter or in another of `include`, `opposite` and `exclude`. (optional)
    include: ...,
    // Set<string> | A group or trait to ignore, for example `exclude=style.wide_attacker`. Give the parameter one time for each. A trait overrides its group here too: `include=style.wide_attacker&exclude=style` still uses that trait. Excluding a group that is not in your license has no effect. Returns 400 when the parameters leave nothing to compare, and for the same errors as `include`. (optional)
    exclude: ...,
  } satisfies ComparePlayersRequest;

  try {
    const data = await api.comparePlayers(body);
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
| **include** | `Set<string>` | A group or trait that counts, for example &#x60;include&#x3D;style&#x60;. One trait is written with its group, such as &#x60;style.wide_attacker&#x60;; a single trait says little about how alike two players are, so give several. Give the parameter one time for each. Returns 400 for an unknown group or trait, and for a value given twice, in this parameter or in another of &#x60;include&#x60;, &#x60;opposite&#x60; and &#x60;exclude&#x60;. | [Optional] |
| **exclude** | `Set<string>` | A group or trait to ignore, for example &#x60;exclude&#x3D;style.wide_attacker&#x60;. Give the parameter one time for each. A trait overrides its group here too: &#x60;include&#x3D;style.wide_attacker&amp;exclude&#x3D;style&#x60; still uses that trait. Excluding a group that is not in your license has no effect. Returns 400 when the parameters leave nothing to compare, and for the same errors as &#x60;include&#x60;. | [Optional] |

### Return type

[**PlayerComparison**](PlayerComparison.md)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | The comparison. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **400** | The request is malformed, or a parameter or body field is invalid. A body that is not JSON is also a 400. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **403** | Your license does not cover the requested data. Problem type &#x60;https://api.gaffer.team/problems/not-licensed&#x60; when it does not include a group the request needs, and &#x60;https://api.gaffer.team/problems/not-covered&#x60; when it includes the group but not the competitions the data comes from. |  -  |
| **404** | The player\&#39;s traits cannot be calculated. Problem type &#x60;https://api.gaffer.team/problems/not-found&#x60; when the player, or a saved profile in the path, does not exist, &#x60;https://api.gaffer.team/problems/no-data&#x60; when the player has no matches in the selected scope, and &#x60;https://api.gaffer.team/problems/insufficient-minutes&#x60; when their covered minutes are below the minimum. &#x60;detail&#x60; says what failed. |  -  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getSimilarPlayers

> SimilarPlayers getSimilarPlayers(id, id_source, include, opposite, exclude, limit, min_evidence)

Get the most similar players

Ranks other players by how well their career traits match this player\&#39;s, best match first. The order uses the rounded &#x60;similarity&#x60;; ties are ordered by id. &#x60;include&#x60; and &#x60;opposite&#x60; choose the groups and traits that count, and &#x60;exclude&#x60; removes from them. A trait overrides its group in all three: &#x60;include&#x3D;style&amp;opposite&#x3D;style.wide_attacker&#x60; looks for the same style, but the opposite on that trait.  A group named in &#x60;include&#x60; or &#x60;opposite&#x60;, directly or through one of its traits, must be in your license and have enough data for this player; otherwise you get the error of that group. Without &#x60;include&#x60; and &#x60;opposite&#x60;, every group counts and the groups that fail are skipped; you get an error only when none is left. When several groups fail, you get the error that comes first in the order of checks.  Only matches in competitions your license covers are used. A player without enough covered minutes in every group used never appears. A trait without a value for one of the two players does not count for that match, and &#x60;missing&#x60; lists it. A player with no trait left to compare does not appear.

### Example

```ts
import {
  Configuration,
  SimilarityApi,
} from 'gaffer';
import type { GetSimilarPlayersRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new SimilarityApi(config);

  const body = {
    // number
    id: 789,
    // ExternalSource | Read the player ids in the path as ids at this provider instead of ours. Returns 404 when we have no link for an id. (optional)
    id_source: ...,
    // Set<string> | A group or trait that counts, for example `include=style`. One trait is written with its group, such as `style.wide_attacker`; a single trait says little about how alike two players are, so give several. Give the parameter one time for each. Returns 400 for an unknown group or trait, and for a value given twice, in this parameter or in another of `include`, `opposite` and `exclude`. (optional)
    include: ...,
    // Set<string> | A group or trait that counts in reverse: players match when they are on the other side of the average player, equally far from it. Where the player is average, the opposite is average too; to search for specific values, use /v1/profiles/search. Give the parameter one time for each. The errors are the same as for `include`. (optional)
    opposite: ...,
    // Set<string> | A group or trait to ignore, for example `exclude=style.wide_attacker`. Give the parameter one time for each. A trait overrides its group here too: `include=style.wide_attacker&exclude=style` still uses that trait. Excluding a group that is not in your license has no effect. Returns 400 when the parameters leave nothing to compare, and for the same errors as `include`. (optional)
    exclude: ...,
    // number | The number of players to give. A value that is not in the range 1 to 50 gives 400. (optional)
    limit: 56,
    // number | Gives only the players whose `evidence` is at least this value. The comparison uses the rounded value in the response. It applies to each group used, but not to the player in the path. A value that is not in the range 0 to 1 gives 400. (optional)
    min_evidence: 3.4,
  } satisfies GetSimilarPlayersRequest;

  try {
    const data = await api.getSimilarPlayers(body);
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
| **include** | `Set<string>` | A group or trait that counts, for example &#x60;include&#x3D;style&#x60;. One trait is written with its group, such as &#x60;style.wide_attacker&#x60;; a single trait says little about how alike two players are, so give several. Give the parameter one time for each. Returns 400 for an unknown group or trait, and for a value given twice, in this parameter or in another of &#x60;include&#x60;, &#x60;opposite&#x60; and &#x60;exclude&#x60;. | [Optional] |
| **opposite** | `Set<string>` | A group or trait that counts in reverse: players match when they are on the other side of the average player, equally far from it. Where the player is average, the opposite is average too; to search for specific values, use /v1/profiles/search. Give the parameter one time for each. The errors are the same as for &#x60;include&#x60;. | [Optional] |
| **exclude** | `Set<string>` | A group or trait to ignore, for example &#x60;exclude&#x3D;style.wide_attacker&#x60;. Give the parameter one time for each. A trait overrides its group here too: &#x60;include&#x3D;style.wide_attacker&amp;exclude&#x3D;style&#x60; still uses that trait. Excluding a group that is not in your license has no effect. Returns 400 when the parameters leave nothing to compare, and for the same errors as &#x60;include&#x60;. | [Optional] |
| **limit** | `number` | The number of players to give. A value that is not in the range 1 to 50 gives 400. | [Optional] [Defaults to `10`] |
| **min_evidence** | `number` | Gives only the players whose &#x60;evidence&#x60; is at least this value. The comparison uses the rounded value in the response. It applies to each group used, but not to the player in the path. A value that is not in the range 0 to 1 gives 400. | [Optional] [Defaults to `0`] |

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
| **400** | The request is malformed, or a parameter or body field is invalid. A body that is not JSON is also a 400. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **403** | Your license does not cover the requested data. Problem type &#x60;https://api.gaffer.team/problems/not-licensed&#x60; when it does not include a group the request needs, and &#x60;https://api.gaffer.team/problems/not-covered&#x60; when it includes the group but not the competitions the data comes from. |  -  |
| **404** | The player\&#39;s traits cannot be calculated. Problem type &#x60;https://api.gaffer.team/problems/not-found&#x60; when the player, or a saved profile in the path, does not exist, &#x60;https://api.gaffer.team/problems/no-data&#x60; when the player has no matches in the selected scope, and &#x60;https://api.gaffer.team/problems/insufficient-minutes&#x60; when their covered minutes are below the minimum. &#x60;detail&#x60; says what failed. |  -  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

