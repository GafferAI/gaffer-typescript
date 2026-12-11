
# PlayerSeason


## Properties

Name | Type
------------ | -------------
`season` | string
`club` | [Club](Club.md)
`competitions` | [Array&lt;Competition&gt;](Competition.md)

## Example

```typescript
import type { PlayerSeason } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "season": null,
  "club": null,
  "competitions": null,
} satisfies PlayerSeason

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PlayerSeason
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


