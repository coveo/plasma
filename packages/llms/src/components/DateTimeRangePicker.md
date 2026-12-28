---
name: DateTimeRangePicker
description: Start and end date-time inputs (time window, timeframe) with optional presets, for a range precise to the minute; for a date-only range, use DatePickerInput.
---

# Guidelines

## Overview

`DateTimeRangePicker` lets users set a start and an end, each with a date and a time, to filter logs, reports or analytics by a time window.

## When to use

- Users filter logs, reports or analytics by a time window precise to the minute.
- A task needs both a start and an end with a time of day.

## When not to use

- For a range of dates with no time, use a `DatePickerInput` with `type="range"`.

## Best practices

- Add `presets` when users filter data by recent time windows, such as today or the last 7 days.

# API reference

## Props

**`value`** `DatesRangeValue<DateStringValue | null>` · optional · default: `undefined` — Value for controlled input
**`defaultValue`** `DatesRangeValue<DateStringValue | null>` · optional · default: `undefined` — Default value for uncontrolled input
**`onChange`** `(value: DatesRangeValue<DateStringValue | null>) => void` · optional · default: `undefined` — onChange value for controlled input
**`presets`** `Record<string, DateRangePickerPreset>` · optional · default: `undefined` — The presets to display
**`startProps`** `Omit<Partial<ComponentProps<typeof DateTimePicker>>, 'value' | 'onChange' | 'onFocus'>` · optional · default: `{}` — Props for the start input
**`endProps`** `Omit<Partial<ComponentProps<typeof DateTimePicker>>, 'value' | 'onChange' | 'onFocus'>` · optional · default: `{}` — Props for the end input
**`dateFormat`** `string` · optional · default: `undefined` — The format of the date in the input
**`timePickerFormat`** `'12h' | '24h'` · optional · default: `'12h'` — The format of the time in the time picker, either 12h or 24h

Only `styles` from `startProps` and `endProps` is applied to the inputs; other props in these objects are ignored.

## Usage

A log filter with presets for recent periods. Each preset spans whole days.

```tsx
import {DateTimeRangePicker, type DateRangePickerPreset} from '@coveord/plasma-mantine';
import {useState} from 'react';

type Range = [string | null, string | null];

// The local date `daysAgo` days before today, as YYYY-MM-DD. `toISOString` would give the UTC date.
const day = (daysAgo: number) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

// Built on each render, so the presets follow the current date in a long-lived page.
const getPresets = (): Record<string, DateRangePickerPreset> => ({
    today: {label: 'Today', range: [`${day(0)} 00:00:00`, `${day(0)} 23:59:59`]},
    lastWeek: {label: 'Last 7 days', range: [`${day(6)} 00:00:00`, `${day(0)} 23:59:59`]},
});

// Filter a log view by a time window, with presets for recent periods.
function LogFilter({onFilter}: {onFilter: (range: Range) => void}) {
    const [range, setRange] = useState<Range>([null, null]);

    return (
        <DateTimeRangePicker
            value={range}
            presets={getPresets()}
            onChange={(next) => {
                setRange(next);
                onFilter(next);
            }}
        />
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
