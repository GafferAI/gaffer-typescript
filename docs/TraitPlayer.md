
# TraitPlayer


## Properties

Name | Type
------------ | -------------
`id` | number
`name` | string
`evidence` | number
`distance` | number
`traits` | [{ [key: string]: Trait; }](Trait.md)

## Example

```typescript
import type { TraitPlayer } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "name": null,
  "evidence": null,
  "distance": null,
  "traits": null,
} satisfies TraitPlayer

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TraitPlayer
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


