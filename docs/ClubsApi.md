# ClubsApi

All URIs are relative to *https://api.gaffer.team*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**searchClubs**](ClubsApi.md#searchclubs) | **GET** /v1/clubs | Search clubs by name |



## searchClubs

> ClubList searchClubs(name, limit, offset)

Search clubs by name

Searches every club in the dataset. Results are ordered by id.

### Example

```ts
import {
  Configuration,
  ClubsApi,
} from 'gaffer';
import type { SearchClubsRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new ClubsApi(config);

  const body = {
    // string | Matches names containing this text, with the same matching rules as `name` on /v1/players. At least 2 characters must remain after trimming, otherwise 400.
    name: name_example,
    // number | Values outside 1–100 return 400. (optional)
    limit: 56,
    // number | An offset past the last result returns an empty page, not an error. Offsets count against the data live at request time, so a data update while you page can shift results by a few items; `data_updated_at` on /health shows when data last changed. (optional)
    offset: 56,
  } satisfies SearchClubsRequest;

  try {
    const data = await api.searchClubs(body);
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
| **name** | `string` | Matches names containing this text, with the same matching rules as &#x60;name&#x60; on /v1/players. At least 2 characters must remain after trimming, otherwise 400. | [Defaults to `undefined`] |
| **limit** | `number` | Values outside 1–100 return 400. | [Optional] [Defaults to `20`] |
| **offset** | `number` | An offset past the last result returns an empty page, not an error. Offsets count against the data live at request time, so a data update while you page can shift results by a few items; &#x60;data_updated_at&#x60; on /health shows when data last changed. | [Optional] [Defaults to `0`] |

### Return type

[**ClubList**](ClubList.md)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | A page of matching clubs. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **400** | The request is malformed, or a parameter or body field is invalid. A body that is not JSON is also a 400. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

