---
name: LastUpdated
description: Timestamp that tells users when visible data was last refreshed or synchronized.
---

# Guidelines

## Overview

The `LastUpdated` helps users judge the freshness of information in dashboards, tables, monitoring views, and other async surfaces where recency affects trust.

It provides a consistent label and time format that you can customize when the context requires it.

## When to use

- Users need to know when visible data was last refreshed.
- A view updates through polling or another background process.
- Data freshness can affect a user's decision or how they read the data.
- The freshness timestamp needs to look the same across views.

## When not to use

- For a business event such as creation or modification time, use regular text, a table column, or a metadata field. Those are content timestamps, not freshness indicators.
- For static data where recency doesn't affect decisions, leave the timestamp out.
- For a detailed history, use an audit trail.

## Best practices

- Make sure the timestamp reflects the data currently on screen.
- Keep the default label and format unless the context needs different wording or precision.
- Avoid precision that doesn't help users judge freshness.

## Content guidelines

- Name what was updated when the surrounding context isn't clear.
- Match the timestamp precision to the decisions users need to make.

# API reference

## Props

> Extends: `BoxProps`, `Pick<GroupProps, 'justify'>`, `StylesApiProps<LastUpdatedFactory>`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`formatter`** `(time: dayjs.ConfigType) => string` · optional · default: `(time) => dayjs(time).format('h:mm:ss A')` — Optional formatter function to format the time value. Receives the `time` prop and MUST return a string.
**`time`** `dayjs.ConfigType` · optional · default: `dayjs().valueOf()` — The unformatted time to display, parsed by dayjs when possible.
**`label`** `string` · optional · default: `'Last update:'` — Label that SHOULD contextualize the time.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `LastUpdated.Props`
- `LastUpdated.StylesNames`
- `LastUpdated.Factory`

## Usage

```tsx
import {LastUpdated} from '@coveord/plasma-mantine';

export function Example() {
    return <LastUpdated time={Date.now()} />;
}
```

---

[Full Plasma documentation]({{BASE_URL}})
