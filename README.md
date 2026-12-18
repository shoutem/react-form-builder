# react-form-builder

## Install

```bash
npm install --save @shoutem/react-form-builder
```

## Usage

```jsx
import React, { Component } from 'react'

import MyComponent from '@shoutem/react-form-builder'
import '@shoutem/react-form-builder/dist/index.css'

class Example extends Component {
  render() {
    return <MyComponent />
  }
}
```

## Property presentations

A property can name a `presentation` next to its `format` to be drawn in another way. A form builder that does not know the value draws the plain field of the format, so the saved value keeps the same shape.

| `format` | `presentation` | Field |
| --- | --- | --- |
| `dropdown` | `style-preset` | Option cards with a short description and app screenshots in phone frames for the `classic` and `modern` options (Classic is drawn first and is the default; Modern is tagged as a Professional plan upgrade). See [Style preset options](#style-preset-options). Saves `{ "dropdownValue": "<option>" }`, like the dropdown. |

## Style preset options

The `style-preset` field takes an optional `stylePreset` option from the host. Pass it as a prop of the generated form (or in the options given to `resolveForm`); it reaches the field next to the other form options.

```js
{
  stylePreset: {
    onSelect: (preset, apply) => { /* ... */ },
    lockedPresets: ['modern'],
    renderNotice: ({ selectedPreset, selectPreset }) => <p>...</p>,
  },
}
```

| Key | Type | Default | Description |
| --- | --- | --- | --- |
| `onSelect` | `(preset, apply) => void` | none | Called when a different card is picked, instead of changing the field. Call `apply()` to commit the value (`{ "dropdownValue": preset }`). Without it, picking a card changes the field directly. Picking the selected preset does nothing. |
| `lockedPresets` | `string[]` | `[]` | Presets that show a lock icon in their plan tag. They stay selectable. |
| `renderNotice` | `({ selectedPreset, selectPreset }) => node` | none | Draws the returned node under the cards. `selectedPreset` is the selected preset (`classic` or `modern`); `selectPreset(preset)` does what picking that card does (it goes through `onSelect` when given, and does nothing for the selected preset). Nothing is drawn when it is missing or returns nothing. |
