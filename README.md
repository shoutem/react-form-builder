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
| `dropdown` | `style-preset` | Option cards with a short description and a phone-shaped preview for the `modern` and `classic` options. Saves `{ "dropdownValue": "<option>" }`, like the dropdown. |
