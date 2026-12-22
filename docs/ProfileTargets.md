
# ProfileTargets

The value you want on each trait that matters, by group and trait key. Leave out groups and traits that do not matter. In a request, give at least one target; unknown groups and traits return 400.

## Properties

Name | Type
------------ | -------------
`style` | [{ [key: string]: StyleTarget; }](StyleTarget.md)
`behaviour` | [{ [key: string]: MeasuredTarget; }](MeasuredTarget.md)
`physical` | [{ [key: string]: MeasuredTarget; }](MeasuredTarget.md)

## Example

```typescript
import type { ProfileTargets } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "style": null,
  "behaviour": null,
  "physical": null,
} satisfies ProfileTargets

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ProfileTargets
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


