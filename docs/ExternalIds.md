
# ExternalIds

The player\'s id at each provider we link to. Providers without a link are absent.

## Properties

Name | Type
------------ | -------------
`smrtstats` | number
`transfermarkt` | number
`sofascore` | number
`statsbomb` | number
`wyscout` | number
`impect` | number

## Example

```typescript
import type { ExternalIds } from 'gaffer'

// TODO: Update the object below with actual values
const example = {
  "smrtstats": null,
  "transfermarkt": null,
  "sofascore": null,
  "statsbomb": null,
  "wyscout": null,
  "impect": null,
} satisfies ExternalIds

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ExternalIds
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


