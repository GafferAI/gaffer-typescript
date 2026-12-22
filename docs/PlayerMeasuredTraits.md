
# PlayerMeasuredTraits


## Properties

Name | Type
------------ | -------------
`player_id` | number
`scope` | [TraitScope](TraitScope.md)
`evidence` | number
`traits` | [{ [key: string]: MeasuredTrait; }](MeasuredTrait.md)

## Example

```typescript
import type { PlayerMeasuredTraits } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "player_id": null,
  "scope": null,
  "evidence": null,
  "traits": null,
} satisfies PlayerMeasuredTraits

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PlayerMeasuredTraits
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


