
# GroupComparison


## Properties

Name | Type
------------ | -------------
`similarity` | number
`evidence` | number
`other_evidence` | number
`traits` | [{ [key: string]: TraitDifference; }](TraitDifference.md)

## Example

```typescript
import type { GroupComparison } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "similarity": null,
  "evidence": null,
  "other_evidence": null,
  "traits": null,
} satisfies GroupComparison

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as GroupComparison
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


