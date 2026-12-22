
# ProfileComparisonGroups

The comparison in each group the profile uses, by group. Ignore keys you don\'t know.

## Properties

Name | Type
------------ | -------------
`style` | [ProfileGroupComparison](ProfileGroupComparison.md)
`behaviour` | [MeasuredProfileGroupComparison](MeasuredProfileGroupComparison.md)
`physical` | [MeasuredProfileGroupComparison](MeasuredProfileGroupComparison.md)

## Example

```typescript
import type { ProfileComparisonGroups } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "style": null,
  "behaviour": null,
  "physical": null,
} satisfies ProfileComparisonGroups

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ProfileComparisonGroups
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


