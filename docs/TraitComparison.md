
# TraitComparison


## Properties

Name | Type
------------ | -------------
`player_id` | number
`other_id` | number
`evidence` | number
`other_evidence` | number
`similarity` | number
`traits` | [{ [key: string]: TraitDifference; }](TraitDifference.md)

## Example

```typescript
import type { TraitComparison } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "player_id": null,
  "other_id": null,
  "evidence": null,
  "other_evidence": null,
  "similarity": null,
  "traits": null,
} satisfies TraitComparison

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TraitComparison
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


