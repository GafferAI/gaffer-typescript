
# MeasuredTraitDifference


## Properties

Name | Type
------------ | -------------
`value` | number
`other_value` | number
`unit` | string
`percentile` | number
`other_percentile` | number
`difference` | number
`contribution` | number

## Example

```typescript
import type { MeasuredTraitDifference } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "value": null,
  "other_value": null,
  "unit": null,
  "percentile": null,
  "other_percentile": null,
  "difference": null,
  "contribution": null,
} satisfies MeasuredTraitDifference

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as MeasuredTraitDifference
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


