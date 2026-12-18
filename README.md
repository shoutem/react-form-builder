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
| `dropdown` | `option-cards` | A radio group of option cards. What each card shows comes from the host; see [Option cards](#option-cards). Saves `{ "dropdownValue": "<option>" }`, like the dropdown. `style-preset` is an older name for the same field. |

## Option cards

The host passes the cards' content and handlers in the `optionCards` option, keyed by property. Pass it as a prop of the generated form (or in the options given to `resolveForm`).

```js
{
  optionCards: {
    myProperty: {
      content: {
        first: { title: 'First', tag: 'Default', description: '...', points: ['...'], preview: <img src={firstImage} alt="" /> },
        second: { title: 'Second', tag: 'New', highlightTag: true, description: '...' },
      },
      order: ['first', 'second'],
      defaultValue: 'first',
      onSelect: (option, apply) => { /* ... */ },
      lockedOptions: ['second'],
      renderNotice: ({ selectedOption, selectOption }) => <p>...</p>,
    },
  },
}
```

| Key | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `{ [option]: { title, tag, highlightTag, description, points, preview } }` | `{}` | What each card shows. All keys are optional; a card without a `title` shows the option's name. `preview` is any node, drawn in the free space of the card. |
| `order` | `string[]` | the property's order | The order of the cards. Options it doesn't list follow. |
| `defaultValue` | `string` | the first option | The option shown as selected while the field has no known value. |
| `onSelect` | `(option, apply) => void` | none | Called when a different card is picked, instead of changing the field. Call `apply()` to commit the value. Without it, picking a card changes the field directly. Picking the selected option does nothing. |
| `lockedOptions` | `string[]` | `[]` | Options that show a lock icon in their tag. They stay selectable. |
| `renderNotice` | `({ selectedOption, selectOption }) => node` | none | Draws the returned node under the cards. `selectOption(option)` does what picking that card does. Nothing is drawn when it is missing or returns nothing. |
