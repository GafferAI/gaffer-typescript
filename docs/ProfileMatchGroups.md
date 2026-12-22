
# ProfileMatchGroups

The player\'s values in each group the profile uses, by group. Ignore keys you don\'t know.

## Properties

Name | Type
------------ | -------------
`style` | [ProfileGroupMatch](ProfileGroupMatch.md)
`behaviour` | [MeasuredProfileGroupMatch](MeasuredProfileGroupMatch.md)
`physical` | [MeasuredProfileGroupMatch](MeasuredProfileGroupMatch.md)

## Example

```typescript
import type { ProfileMatchGroups } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "style": null,
  "behaviour": null,
  "physical": null,
} satisfies ProfileMatchGroups

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ProfileMatchGroups
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


