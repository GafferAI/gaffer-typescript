# PlayersApi

All URIs are relative to *https://api.gaffer.team*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**getPlayer**](PlayersApi.md#getplayer) | **GET** /v1/players/{id} | Get a player |
| [**searchPlayers**](PlayersApi.md#searchplayers) | **GET** /v1/players | Search players by name |



## getPlayer

> Player getPlayer(id, id_source)

Get a player

Returns the player\&#39;s whole career, including competitions your license does not cover; &#x60;coverage&#x60; on each competition shows which groups your license covers for it.

### Example

```ts
import {
  Configuration,
  PlayersApi,
} from 'gaffer';
import type { GetPlayerRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new PlayersApi(config);

  const body = {
    // number
    id: 789,
    // ExternalSource | Read the player ids in the path as ids at this provider instead of ours. Returns 404 when we have no link for an id. (optional)
    id_source: ...,
  } satisfies GetPlayerRequest;

  try {
    const data = await api.getPlayer(body);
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

### Return type

[**Player**](Player.md)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | The player. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **400** | The request is malformed, or a parameter or body field is invalid. A body that is not JSON is also a 400. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **404** | The resource does not exist. Problem type &#x60;https://api.gaffer.team/problems/not-found&#x60;. |  -  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## searchPlayers

> PlayerList searchPlayers(name, limit, offset)

Search players by name

Searches every player in the dataset. Results are ordered by id.

### Example

```ts
import {
  Configuration,
  PlayersApi,
} from 'gaffer';
import type { SearchPlayersRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new PlayersApi(config);

  const body = {
    // string | Matches names containing this text. Names are stored in Latin script. Matching ignores case and accents (é→e, ü→u), and folds ø→o, ł→l, đ→d, ß→ss, æ→ae, œ→oe and ı→i. Apostrophes are ignored and hyphens count as spaces, so \"ngolo\" finds \"N\'Golo\" and \"alexander arnold\" finds \"Alexander-Arnold\". Surrounding spaces are trimmed and repeated spaces count as one; at least 2 characters must remain, otherwise 400.
    name: name_example,
    // number | Values outside 1–100 return 400. (optional)
    limit: 56,
    // number | An offset past the last result returns an empty page, not an error. Offsets count against the data live at request time, so a data update while you page can shift results by a few items; `data_updated_at` on /health shows when data last changed. (optional)
    offset: 56,
  } satisfies SearchPlayersRequest;

  try {
    const data = await api.searchPlayers(body);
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
| **name** | `string` | Matches names containing this text. Names are stored in Latin script. Matching ignores case and accents (é→e, ü→u), and folds ø→o, ł→l, đ→d, ß→ss, æ→ae, œ→oe and ı→i. Apostrophes are ignored and hyphens count as spaces, so \&quot;ngolo\&quot; finds \&quot;N\&#39;Golo\&quot; and \&quot;alexander arnold\&quot; finds \&quot;Alexander-Arnold\&quot;. Surrounding spaces are trimmed and repeated spaces count as one; at least 2 characters must remain, otherwise 400. | [Defaults to `undefined`] |
| **limit** | `number` | Values outside 1–100 return 400. | [Optional] [Defaults to `20`] |
| **offset** | `number` | An offset past the last result returns an empty page, not an error. Offsets count against the data live at request time, so a data update while you page can shift results by a few items; &#x60;data_updated_at&#x60; on /health shows when data last changed. | [Optional] [Defaults to `0`] |

### Return type

[**PlayerList**](PlayerList.md)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | A page of matching players. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **400** | The request is malformed, or a parameter or body field is invalid. A body that is not JSON is also a 400. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

