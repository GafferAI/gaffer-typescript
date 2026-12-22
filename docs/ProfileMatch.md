
# ProfileMatch


## Properties

Name | Type
------------ | -------------
`id` | number
`name` | string
`distance` | number
`missing` | Array&lt;string&gt;
`groups` | [ProfileMatchGroups](ProfileMatchGroups.md)

## Example

```typescript
import type { ProfileMatch } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "name": null,
  "distance": null,
  "missing": null,
  "groups": null,
} satisfies ProfileMatch

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ProfileMatch
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


