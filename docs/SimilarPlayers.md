
# SimilarPlayers


## Properties

Name | Type
------------ | -------------
`player_id` | number
`selection` | [Selection](Selection.md)
`groups` | [{ [key: string]: SimilarPlayersGroupsValue; }](SimilarPlayersGroupsValue.md)
`data` | [Array&lt;SimilarPlayer&gt;](SimilarPlayer.md)

## Example

```typescript
import type { SimilarPlayers } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "player_id": null,
  "selection": null,
  "groups": null,
  "data": null,
} satisfies SimilarPlayers

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SimilarPlayers
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


