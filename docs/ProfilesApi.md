# ProfilesApi

All URIs are relative to *https://api.gaffer.team*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**comparePlayerWithProfile**](ProfilesApi.md#compareplayerwithprofile) | **GET** /v1/profiles/{profile_id}/players/{player_id} | Compare a player with a profile |
| [**createProfile**](ProfilesApi.md#createprofile) | **POST** /v1/profiles | Create a profile |
| [**deleteProfile**](ProfilesApi.md#deleteprofile) | **DELETE** /v1/profiles/{profile_id} | Delete a profile |
| [**getProfile**](ProfilesApi.md#getprofile) | **GET** /v1/profiles/{profile_id} | Get a profile |
| [**listProfiles**](ProfilesApi.md#listprofiles) | **GET** /v1/profiles | List your profiles |
| [**searchPlayersByTargets**](ProfilesApi.md#searchplayersbytargets) | **POST** /v1/profiles/search | Search players without saving a profile |
| [**searchProfilePlayers**](ProfilesApi.md#searchprofileplayers) | **GET** /v1/profiles/{profile_id}/players | Search players by profile |
| [**updateProfile**](ProfilesApi.md#updateprofile) | **PUT** /v1/profiles/{profile_id} | Edit a profile |



## comparePlayerWithProfile

> ProfileComparison comparePlayerWithProfile(profile_id, player_id, id_source, season, competition_id)

Compare a player with a profile

Shows how far one player is from the profile, overall and on each trait with a target. The distance is the same as in the search with the same &#x60;season&#x60; and &#x60;competition_id&#x60;, and the filters work in the same way.  Only matches in competitions your license covers are used. Returns 403 when your license no longer includes a group the profile uses, does not cover every competition in &#x60;competition_id&#x60; for every group the profile uses, or when the player has data in the selected matches but none of it is covered for one of those groups. Returns 404 when the player does not have enough minutes in every group the profile uses. A trait that was removed from the API after you saved the profile is ignored; when no targets are left, you get 409. A trait without a value for the player is null and does not count.

### Example

```ts
import {
  Configuration,
  ProfilesApi,
} from 'gaffer';
import type { ComparePlayerWithProfileRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new ProfilesApi(config);

  const body = {
    // number | The id of a saved profile. A profile of another account returns 404.
    profile_id: 789,
    // number
    player_id: 789,
    // ExternalSource | Read the player ids in the path as ids at this provider instead of ours. Returns 404 when we have no link for an id. (optional)
    id_source: ...,
    // Set<string> | Repeat to select several seasons, e.g. `season=2023/24&season=2024/25`; their matches are merged. A malformed season such as `2024/99`, or a season given twice, returns 400. (optional)
    season: ...,
    // Set<number> | An id from /v1/competitions. Repeat to select several competitions, e.g. `competition_id=50&competition_id=56`; their matches are merged. An unknown id, or an id given twice, returns 400. (optional)
    competition_id: ...,
  } satisfies ComparePlayerWithProfileRequest;

  try {
    const data = await api.comparePlayerWithProfile(body);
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
| **profile_id** | `number` | The id of a saved profile. A profile of another account returns 404. | [Defaults to `undefined`] |
| **player_id** | `number` |  | [Defaults to `undefined`] |
| **id_source** | `ExternalSource` | Read the player ids in the path as ids at this provider instead of ours. Returns 404 when we have no link for an id. | [Optional] [Defaults to `undefined`] [Enum: smrtstats, transfermarkt, sofascore, statsbomb, wyscout, impect] |
| **season** | `Set<string>` | Repeat to select several seasons, e.g. &#x60;season&#x3D;2023/24&amp;season&#x3D;2024/25&#x60;; their matches are merged. A malformed season such as &#x60;2024/99&#x60;, or a season given twice, returns 400. | [Optional] |
| **competition_id** | `Set<number>` | An id from /v1/competitions. Repeat to select several competitions, e.g. &#x60;competition_id&#x3D;50&amp;competition_id&#x3D;56&#x60;; their matches are merged. An unknown id, or an id given twice, returns 400. | [Optional] |

### Return type

[**ProfileComparison**](ProfileComparison.md)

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
| **409** | Every trait the profile had a target on was removed from the API. Edit the profile to use it again. Problem type &#x60;https://api.gaffer.team/problems/no-targets&#x60;. |  -  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |
| **503** | This endpoint is temporarily unavailable. Problem type &#x60;https://api.gaffer.team/problems/unavailable&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createProfile

> Profile createProfile(body)

Create a profile

Saves a new profile. An account can have at most 1,000 profiles; one more returns 409. Returns 403 when it has targets in a group your license does not include.

### Example

```ts
import {
  Configuration,
  ProfilesApi,
} from 'gaffer';
import type { CreateProfileRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new ProfilesApi(config);

  const body = {
    // ProfileInput
    body: ...,
  } satisfies CreateProfileRequest;

  try {
    const data = await api.createProfile(body);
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
| **body** | [ProfileInput](ProfileInput.md) |  | |

### Return type

[**Profile**](Profile.md)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | The new profile. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  * Location - The path of the new profile. <br>  |
| **400** | The request is malformed, or a parameter or body field is invalid. A body that is not JSON is also a 400. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **403** | Your license does not cover the requested data. Problem type &#x60;https://api.gaffer.team/problems/not-licensed&#x60; when it does not include a group the request needs, and &#x60;https://api.gaffer.team/problems/not-covered&#x60; when it includes the group but not the competitions the data comes from. |  -  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **409** | The account already has the maximum number of saved profiles. Problem type &#x60;https://api.gaffer.team/problems/profile-limit&#x60;. |  -  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |
| **503** | This endpoint is temporarily unavailable. Problem type &#x60;https://api.gaffer.team/problems/unavailable&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteProfile

> deleteProfile(profile_id)

Delete a profile

Deletes the profile for every API key of your account. This cannot be undone.

### Example

```ts
import {
  Configuration,
  ProfilesApi,
} from 'gaffer';
import type { DeleteProfileRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new ProfilesApi(config);

  const body = {
    // number | The id of a saved profile. A profile of another account returns 404.
    profile_id: 789,
  } satisfies DeleteProfileRequest;

  try {
    const data = await api.deleteProfile(body);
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
| **profile_id** | `number` | The id of a saved profile. A profile of another account returns 404. | [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **204** | The profile is deleted. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **400** | The request is malformed, or a parameter or body field is invalid. A body that is not JSON is also a 400. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **404** | The resource does not exist. Problem type &#x60;https://api.gaffer.team/problems/not-found&#x60;. |  -  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |
| **503** | This endpoint is temporarily unavailable. Problem type &#x60;https://api.gaffer.team/problems/unavailable&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getProfile

> Profile getProfile(profile_id)

Get a profile

### Example

```ts
import {
  Configuration,
  ProfilesApi,
} from 'gaffer';
import type { GetProfileRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new ProfilesApi(config);

  const body = {
    // number | The id of a saved profile. A profile of another account returns 404.
    profile_id: 789,
  } satisfies GetProfileRequest;

  try {
    const data = await api.getProfile(body);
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
| **profile_id** | `number` | The id of a saved profile. A profile of another account returns 404. | [Defaults to `undefined`] |

### Return type

[**Profile**](Profile.md)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | The profile. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **400** | The request is malformed, or a parameter or body field is invalid. A body that is not JSON is also a 400. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **404** | The resource does not exist. Problem type &#x60;https://api.gaffer.team/problems/not-found&#x60;. |  -  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |
| **503** | This endpoint is temporarily unavailable. Problem type &#x60;https://api.gaffer.team/problems/unavailable&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listProfiles

> ProfileList listProfiles(limit, offset)

List your profiles

Lists the saved profiles of your account. Results are ordered by id.

### Example

```ts
import {
  Configuration,
  ProfilesApi,
} from 'gaffer';
import type { ListProfilesRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new ProfilesApi(config);

  const body = {
    // number | Values outside 1–100 return 400. (optional)
    limit: 56,
    // number | An offset past the last result returns an empty page, not an error. Offsets count against the data live at request time, so a data update while you page can shift results by a few items; `data_updated_at` on /health shows when data last changed. (optional)
    offset: 56,
  } satisfies ListProfilesRequest;

  try {
    const data = await api.listProfiles(body);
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
| **limit** | `number` | Values outside 1–100 return 400. | [Optional] [Defaults to `20`] |
| **offset** | `number` | An offset past the last result returns an empty page, not an error. Offsets count against the data live at request time, so a data update while you page can shift results by a few items; &#x60;data_updated_at&#x60; on /health shows when data last changed. | [Optional] [Defaults to `0`] |

### Return type

[**ProfileList**](ProfileList.md)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | A page of profiles. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **400** | The request is malformed, or a parameter or body field is invalid. A body that is not JSON is also a 400. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |
| **503** | This endpoint is temporarily unavailable. Problem type &#x60;https://api.gaffer.team/problems/unavailable&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## searchPlayersByTargets

> ProfileMatches searchPlayersByTargets(body, season, competition_id, limit, min_evidence)

Search players without saving a profile

Searches with the targets in the request body and saves nothing. The search, the filters and the order are the same as on /v1/profiles/{profile_id}/players. Returns 400 for an unknown trait, and 403 when the body has targets in a group your license does not include or when your license does not cover every competition in &#x60;competition_id&#x60; for every group with targets.

### Example

```ts
import {
  Configuration,
  ProfilesApi,
} from 'gaffer';
import type { SearchPlayersByTargetsRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new ProfilesApi(config);

  const body = {
    // ProfileSearchInput
    body: ...,
    // Set<string> | Repeat to select several seasons, e.g. `season=2023/24&season=2024/25`; their matches are merged. A malformed season such as `2024/99`, or a season given twice, returns 400. (optional)
    season: ...,
    // Set<number> | An id from /v1/competitions. Repeat to select several competitions, e.g. `competition_id=50&competition_id=56`; their matches are merged. An unknown id, or an id given twice, returns 400. (optional)
    competition_id: ...,
    // number | The number of players to give. A value that is not in the range 1 to 50 gives 400. (optional)
    limit: 56,
    // number | Gives only the players whose `evidence` is at least this value. The comparison uses the rounded value in the response. It applies to each group used, but not to the player in the path. A value that is not in the range 0 to 1 gives 400. (optional)
    min_evidence: 3.4,
  } satisfies SearchPlayersByTargetsRequest;

  try {
    const data = await api.searchPlayersByTargets(body);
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
| **body** | [ProfileSearchInput](ProfileSearchInput.md) |  | |
| **season** | `Set<string>` | Repeat to select several seasons, e.g. &#x60;season&#x3D;2023/24&amp;season&#x3D;2024/25&#x60;; their matches are merged. A malformed season such as &#x60;2024/99&#x60;, or a season given twice, returns 400. | [Optional] |
| **competition_id** | `Set<number>` | An id from /v1/competitions. Repeat to select several competitions, e.g. &#x60;competition_id&#x3D;50&amp;competition_id&#x3D;56&#x60;; their matches are merged. An unknown id, or an id given twice, returns 400. | [Optional] |
| **limit** | `number` | The number of players to give. A value that is not in the range 1 to 50 gives 400. | [Optional] [Defaults to `10`] |
| **min_evidence** | `number` | Gives only the players whose &#x60;evidence&#x60; is at least this value. The comparison uses the rounded value in the response. It applies to each group used, but not to the player in the path. A value that is not in the range 0 to 1 gives 400. | [Optional] [Defaults to `0`] |

### Return type

[**ProfileMatches**](ProfileMatches.md)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | The nearest players. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **400** | The request is malformed, or a parameter or body field is invalid. A body that is not JSON is also a 400. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **403** | Your license does not cover the requested data. Problem type &#x60;https://api.gaffer.team/problems/not-licensed&#x60; when it does not include a group the request needs, and &#x60;https://api.gaffer.team/problems/not-covered&#x60; when it includes the group but not the competitions the data comes from. |  -  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## searchProfilePlayers

> ProfileMatches searchProfilePlayers(profile_id, season, competition_id, limit, min_evidence)

Search players by profile

Gives the players nearest to the targets of the profile, nearest first. The order uses the rounded &#x60;distance&#x60;; ties are ordered by id. Only the traits with a target count, and each counts equally.  &#x60;season&#x60; and &#x60;competition_id&#x60; choose the matches that players are measured on; without them, it is their whole career. The filters combine: only matches in the seasons and in the competitions listed count, for the values and for &#x60;evidence&#x60;. When no player has such matches, &#x60;data&#x60; is empty.  Only matches in competitions your license covers are used. A player without enough minutes in the selected matches, in every group the profile uses, never appears. Returns 403 when your license no longer includes one of those groups, or does not cover every competition in &#x60;competition_id&#x60; for every group the profile uses. A trait that was removed from the API after you saved the profile is ignored; when no targets are left, you get 409.  A trait without a value for a player does not count for that player, and &#x60;missing&#x60; lists it. A player without a value for any trait with a target does not appear.

### Example

```ts
import {
  Configuration,
  ProfilesApi,
} from 'gaffer';
import type { SearchProfilePlayersRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new ProfilesApi(config);

  const body = {
    // number | The id of a saved profile. A profile of another account returns 404.
    profile_id: 789,
    // Set<string> | Repeat to select several seasons, e.g. `season=2023/24&season=2024/25`; their matches are merged. A malformed season such as `2024/99`, or a season given twice, returns 400. (optional)
    season: ...,
    // Set<number> | An id from /v1/competitions. Repeat to select several competitions, e.g. `competition_id=50&competition_id=56`; their matches are merged. An unknown id, or an id given twice, returns 400. (optional)
    competition_id: ...,
    // number | The number of players to give. A value that is not in the range 1 to 50 gives 400. (optional)
    limit: 56,
    // number | Gives only the players whose `evidence` is at least this value. The comparison uses the rounded value in the response. It applies to each group used, but not to the player in the path. A value that is not in the range 0 to 1 gives 400. (optional)
    min_evidence: 3.4,
  } satisfies SearchProfilePlayersRequest;

  try {
    const data = await api.searchProfilePlayers(body);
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
| **profile_id** | `number` | The id of a saved profile. A profile of another account returns 404. | [Defaults to `undefined`] |
| **season** | `Set<string>` | Repeat to select several seasons, e.g. &#x60;season&#x3D;2023/24&amp;season&#x3D;2024/25&#x60;; their matches are merged. A malformed season such as &#x60;2024/99&#x60;, or a season given twice, returns 400. | [Optional] |
| **competition_id** | `Set<number>` | An id from /v1/competitions. Repeat to select several competitions, e.g. &#x60;competition_id&#x3D;50&amp;competition_id&#x3D;56&#x60;; their matches are merged. An unknown id, or an id given twice, returns 400. | [Optional] |
| **limit** | `number` | The number of players to give. A value that is not in the range 1 to 50 gives 400. | [Optional] [Defaults to `10`] |
| **min_evidence** | `number` | Gives only the players whose &#x60;evidence&#x60; is at least this value. The comparison uses the rounded value in the response. It applies to each group used, but not to the player in the path. A value that is not in the range 0 to 1 gives 400. | [Optional] [Defaults to `0`] |

### Return type

[**ProfileMatches**](ProfileMatches.md)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | The nearest players. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **400** | The request is malformed, or a parameter or body field is invalid. A body that is not JSON is also a 400. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **403** | Your license does not cover the requested data. Problem type &#x60;https://api.gaffer.team/problems/not-licensed&#x60; when it does not include a group the request needs, and &#x60;https://api.gaffer.team/problems/not-covered&#x60; when it includes the group but not the competitions the data comes from. |  -  |
| **404** | The resource does not exist. Problem type &#x60;https://api.gaffer.team/problems/not-found&#x60;. |  -  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **409** | Every trait the profile had a target on was removed from the API. Edit the profile to use it again. Problem type &#x60;https://api.gaffer.team/problems/no-targets&#x60;. |  -  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |
| **503** | This endpoint is temporarily unavailable. Problem type &#x60;https://api.gaffer.team/problems/unavailable&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateProfile

> Profile updateProfile(profile_id, body)

Edit a profile

Replaces the name and all targets, so send the whole profile: a target you leave out is removed. Returns 403 when it has targets in a group your license does not include.

### Example

```ts
import {
  Configuration,
  ProfilesApi,
} from 'gaffer';
import type { UpdateProfileRequest } from 'gaffer';

async function example() {
  console.log("🚀 Testing gaffer SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiToken
    apiKey: "YOUR API KEY",
  });
  const api = new ProfilesApi(config);

  const body = {
    // number | The id of a saved profile. A profile of another account returns 404.
    profile_id: 789,
    // ProfileInput
    body: ...,
  } satisfies UpdateProfileRequest;

  try {
    const data = await api.updateProfile(body);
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
| **profile_id** | `number` | The id of a saved profile. A profile of another account returns 404. | [Defaults to `undefined`] |
| **body** | [ProfileInput](ProfileInput.md) |  | |

### Return type

[**Profile**](Profile.md)

### Authorization

[apiToken](../README.md#apiToken)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`, `application/problem+json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | The profile after the change. |  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **400** | The request is malformed, or a parameter or body field is invalid. A body that is not JSON is also a 400. Problem type &#x60;https://api.gaffer.team/problems/invalid-parameter&#x60;. |  -  |
| **401** | The API key is missing or invalid. Problem type &#x60;https://api.gaffer.team/problems/unauthorized&#x60;. |  * WWW-Authenticate - Always &#x60;ApiKey header&#x3D;\&quot;X-API-Key\&quot;&#x60;. <br>  |
| **403** | Your license does not cover the requested data. Problem type &#x60;https://api.gaffer.team/problems/not-licensed&#x60; when it does not include a group the request needs, and &#x60;https://api.gaffer.team/problems/not-covered&#x60; when it includes the group but not the competitions the data comes from. |  -  |
| **404** | The resource does not exist. Problem type &#x60;https://api.gaffer.team/problems/not-found&#x60;. |  -  |
| **405** | The endpoint does not support the request\&#39;s method. Problem type &#x60;https://api.gaffer.team/problems/method-not-allowed&#x60;. Sent before the API key is checked. |  * Allow - The methods the endpoint supports. <br>  |
| **429** | The rate limit was exceeded. Problem type &#x60;https://api.gaffer.team/problems/rate-limited&#x60;. |  * Retry-After - Seconds to wait before retrying. <br>  * X-RateLimit-Limit -  <br>  * X-RateLimit-Remaining -  <br>  * X-RateLimit-Reset -  <br>  |
| **500** | The server failed to handle the request. Problem type &#x60;https://api.gaffer.team/problems/internal-error&#x60;. |  -  |
| **503** | This endpoint is temporarily unavailable. Problem type &#x60;https://api.gaffer.team/problems/unavailable&#x60;. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

