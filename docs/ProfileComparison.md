
# ProfileComparison


## Properties

Name | Type
------------ | -------------
`profile_id` | number
`player_id` | number
`name` | string
`distance` | number
`groups` | [ProfileComparisonGroups](ProfileComparisonGroups.md)

## Example

```typescript
import type { ProfileComparison } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "profile_id": null,
  "player_id": null,
  "name": null,
  "distance": null,
  "groups": null,
} satisfies ProfileComparison

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ProfileComparison
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


