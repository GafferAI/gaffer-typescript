
# CompetitionDetail


## Properties

Name | Type
------------ | -------------
`id` | number
`name` | string
`country` | string
`coverage` | [Array&lt;Group&gt;](Group.md)
`seasons` | [Array&lt;CompetitionSeason&gt;](CompetitionSeason.md)

## Example

```typescript
import type { CompetitionDetail } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "name": null,
  "country": null,
  "coverage": null,
  "seasons": null,
} satisfies CompetitionDetail

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CompetitionDetail
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


