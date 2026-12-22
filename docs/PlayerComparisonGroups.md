
# PlayerComparisonGroups

The comparison in each group used, by group; groups that were not used are absent. Groups are added over time, so ignore keys you don\'t know.

## Properties

Name | Type
------------ | -------------
`style` | [GroupComparison](GroupComparison.md)
`behaviour` | [MeasuredGroupComparison](MeasuredGroupComparison.md)
`physical` | [MeasuredGroupComparison](MeasuredGroupComparison.md)

## Example

```typescript
import type { PlayerComparisonGroups } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "style": null,
  "behaviour": null,
  "physical": null,
} satisfies PlayerComparisonGroups

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PlayerComparisonGroups
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


