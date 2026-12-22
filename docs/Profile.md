
# Profile


## Properties

Name | Type
------------ | -------------
`id` | number
`name` | string
`targets` | [ProfileTargets](ProfileTargets.md)
`created_at` | Date
`updated_at` | Date

## Example

```typescript
import type { Profile } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "name": null,
  "targets": null,
  "created_at": null,
  "updated_at": null,
} satisfies Profile

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Profile
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


