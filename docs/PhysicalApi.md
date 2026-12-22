# PhysicalApi

All URIs are relative to *https://api.gaffer.team*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**getPlayerPhysical**](PhysicalApi.md#getplayerphysical) | **GET** /v1/players/{id}/physical | Get a player\&#39;s physical traits |
| [**listPhysicalTraits**](PhysicalApi.md#listphysicaltraits) | **GET** /v1/physical/traits | List physical traits |



## getPlayerPhysical

> PlayerMeasuredTraits getPlayerPhysical(id, id_source, season, club_id)

Get a player\&#39;s physical traits

Traits over the matches selected by &#x60;season&#x60; and &#x60;club_id&#x60;. Without &#x60;season&#x60;, over the player\&#39;s last finished season and the season in progress: the latest season with matches in a covered competition whose season has ended, plus the matches of seasons that have not ended. With &#x60;club_id&#x60;, only matches at that club count for this, so it is the last finished season there. Each match counts in proportion to the player\&#39;s minutes in view, with two exceptions: &#x60;top_speed&#x60; is the average of the player\&#39;s five fastest matches, and a &#x60;time_to_&#x60; trait is the average of the times in the five quickest. The video does not show a player for the whole match, so every trait describes only the time in view. Filters combine: every season listed, at the club when one is given. Each filter must match: a season or club with no matches for the player returns 404 &#x60;no-data&#x60;, even when the other filters match. Only matches in competitions your license covers are used, and &#x60;scope&#x60; lists what went in. Returns 403 when the player has data in the selected scope but none of it is covered.

### Example

```ts
import {
  Configuration,
  PhysicalApi,
} from 'gaffer';
import type { GetPlayerPhysicalRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new PhysicalApi(config);

  const body = {
    // number
    id: 789,
    // ExternalSource | Read the player ids in the path as ids at this provider instead of ours. Returns 404 when we have no link for an id. (optional)
    id_source: ...,
    // Set<string> | Repeat to select several seasons, e.g. `season=2023/24&season=2024/25`; their matches are merged. A malformed season such as `2024/99`, or a season given twice, returns 400. (optional)
    season: ...,
    // number | One club. For traits per club, make one request per club. (optional)
    club_id: 789,
  } satisfies GetPlayerPhysicalRequest;

  try {
    const data = await api.getPlayerPhysical(body);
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

[**PlayerMeasuredTraits**](PlayerMeasuredTraits.md)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | The player\&#39;s traits over the selected scope. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **400** | The request is malformed, or a parameter or body field is invalid. A body that is not JSON is also a 400. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **403** | Your license does not cover the requested data. Problem type &#x60;https://api.gaffer.team/problems/not-licensed&#x60; when it does not include a group the request needs, and &#x60;https://api.gaffer.team/problems/not-covered&#x60; when it includes the group but not the competitions the data comes from. |  -  |
| **404** | The player\&#39;s traits cannot be calculated. Problem type &#x60;https://api.gaffer.team/problems/not-found&#x60; when the player, or a saved profile in the path, does not exist, &#x60;https://api.gaffer.team/problems/no-data&#x60; when the player has no matches in the selected scope, and &#x60;https://api.gaffer.team/problems/insufficient-minutes&#x60; when their covered minutes are below the minimum. &#x60;detail&#x60; says what failed. |  -  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listPhysicalTraits

> MeasuredTraitCatalog listPhysicalTraits()

List physical traits

Every trait key that can appear in physical responses, with what it measures and its unit. A trait is marked deprecated before it is removed.

### Example

```ts
import {
  Configuration,
  PhysicalApi,
} from 'gaffer';
import type { ListPhysicalTraitsRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new PhysicalApi(config);

  try {
    const data = await api.listPhysicalTraits();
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

[**MeasuredTraitCatalog**](MeasuredTraitCatalog.md)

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
| **403** | Your license does not cover the requested data. Problem type &#x60;https://api.gaffer.team/problems/not-licensed&#x60; when it does not include a group the request needs, and &#x60;https://api.gaffer.team/problems/not-covered&#x60; when it includes the group but not the competitions the data comes from. |  -  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

