
# TraitSearch


## Properties

Name | Type
------------ | -------------
`player_id` | number
`evidence` | number
`targets` | { [key: string]: number; }
`data` | [Array&lt;TraitPlayer&gt;](TraitPlayer.md)

## Example

```typescript
import type { TraitSearch } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "player_id": null,
  "evidence": null,
  "targets": null,
  "data": null,
} satisfies TraitSearch

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TraitSearch
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


