
# Player


## Properties

Name | Type
------------ | -------------
`id` | number
`name` | string
`history` | [Array&lt;PlayerSeason&gt;](PlayerSeason.md)
`external_ids` | [ExternalIds](ExternalIds.md)

## Example

```typescript
import type { Player } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "name": null,
  "history": null,
  "external_ids": null,
} satisfies Player

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Player
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


