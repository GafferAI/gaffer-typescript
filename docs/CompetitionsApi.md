# CompetitionsApi

All URIs are relative to *https://api.gaffer.team*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**listCompetitions**](CompetitionsApi.md#listcompetitions) | **GET** /v1/competitions | List competitions |



## listCompetitions

> CompetitionList listCompetitions(coverage, limit, offset)

List competitions

Lists every competition in the dataset, with the groups your license covers for each. Results are ordered by id.

### Example

```ts
import {
  Configuration,
  CompetitionsApi,
} from 'gaffer';
import type { ListCompetitionsRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new CompetitionsApi(config);

  const body = {
    // Group | Only competitions your license covers for this group. Omit for all; unknown groups return 400. (optional)
    coverage: ...,
    // number | Values outside 1–100 return 400. (optional)
    limit: 56,
    // number | An offset past the last result returns an empty page, not an error. Offsets count against the data live at request time, so a data update while you page can shift results by a few items; `data_updated_at` on /health shows when data last changed. (optional)
    offset: 56,
  } satisfies ListCompetitionsRequest;

  try {
    const data = await api.listCompetitions(body);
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
| **coverage** | `Group` | Only competitions your license covers for this group. Omit for all; unknown groups return 400. | [Optional] [Defaults to `undefined`] [Enum: style] |
| **limit** | `number` | Values outside 1–100 return 400. | [Optional] [Defaults to `20`] |
| **offset** | `number` | An offset past the last result returns an empty page, not an error. Offsets count against the data live at request time, so a data update while you page can shift results by a few items; &#x60;data_updated_at&#x60; on /health shows when data last changed. | [Optional] [Defaults to `0`] |

### Return type

[**CompetitionList**](CompetitionList.md)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | A page of competitions. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **400** | The request is malformed or a parameter is invalid. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

