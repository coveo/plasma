---
name: RangeSlider
description: Range control for choosing a minimum and a maximum value by moving two thumbs along a track.
---

# Guidelines

## Overview

The `RangeSlider` makes an interval within a bounded range visible and directly adjustable. Each end of the interval has its own thumb, and the track between the two thumbs is filled.

It supports stepped values, a minimum and maximum distance between the thumbs, reference marks, hover labels, and keyboard interaction.

## When to use

- Users choose both ends of an interval within a clear minimum and maximum, such as a price range or a score range.
- The width and position of the interval matter as much as its exact bounds.
- A few meaningful points can be shown as marks.

## When not to use

- For a single value, use a `Slider`.
- For exact bounds or fine decimal precision, use two `NumberInput` fields.
- For an unbounded or very large range, such as thousands of discrete steps, use two `NumberInput` fields.
- For a date range, use a `DateRangePicker`.

## Best practices

- Set `min`, `max`, and `step` to match the real domain. Never rely on the implicit 0 to 100 range when it doesn't match.
- Set `minRange` to the narrowest interval that makes sense. It defaults to 10 in value units, which blocks the thumbs when the range between `min` and `max` is small.
- Add marks only at meaningful reference points, such as 25%, 50%, and 75%, so users can land on them intentionally.
- Keep the hover labels available unless both values are already clear nearby.
- Provide `thumbFromLabel` and `thumbToLabel` so assistive technology can tell the two thumbs apart.

# API reference

## States

- **Default**: both thumbs are draggable, and both labels appear while the slider is hovered, dragged, or focused.
- **Label always on**: a label floats above each thumb at all times.
- **Disabled**: the track is non-interactive and visually muted, and the thumbs are hidden.

## Interaction notes

- The value is a `[number, number]` tuple, for `value`, `defaultValue`, `onChange`, and `onChangeEnd`.
- Keyboard: arrow keys move the focused thumb by one step.
- A thumb that reaches `minRange` or `maxRange` from the other one pushes it along. Set `pushOnOverlap={false}` to make it stop instead.
- Clicking the track moves the nearest thumb.

## Props

> Extends: Mantine `RangeSliderProps`. No additional Plasma-specific props — refer to [Mantine RangeSlider docs](https://mantine.dev/core/range-slider/) for the full API.

_No additional props beyond the Mantine base component._

## Usage

```tsx
import {RangeSlider} from '@coveord/plasma-mantine';

function Example() {
    return (
        <RangeSlider
            min={0}
            max={100}
            step={1}
            minRange={10}
            defaultValue={[20, 60]}
            thumbFromLabel="Minimum percentage"
            thumbToLabel="Maximum percentage"
        />
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
