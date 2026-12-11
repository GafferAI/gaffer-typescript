
# TraitDefinition


## Properties

Name | Type
------------ | -------------
`key` | string
`name` | string
`low_name` | string
`description` | string
`deprecated` | boolean

## Example

```typescript
import type { TraitDefinition } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "key": null,
  "name": null,
  "low_name": null,
  "description": null,
  "deprecated": null,
} satisfies TraitDefinition

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TraitDefinition
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


