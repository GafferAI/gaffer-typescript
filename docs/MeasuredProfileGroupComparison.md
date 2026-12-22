
# MeasuredProfileGroupComparison


## Properties

Name | Type
------------ | -------------
`evidence` | number
`traits` | [{ [key: string]: MeasuredTargetDifference; }](MeasuredTargetDifference.md)

## Example

```typescript
import type { MeasuredProfileGroupComparison } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "evidence": null,
  "traits": null,
} satisfies MeasuredProfileGroupComparison

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as MeasuredProfileGroupComparison
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


