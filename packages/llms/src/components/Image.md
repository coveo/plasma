---
name: Image
description: Responsive image that controls how visual content fits within defined dimensions.
---

# Guidelines

## Overview

`Image` renders an image with predictable sizing, cropping, and fallback behavior, without custom CSS.

Use it for meaningful or decorative images inside cards, panels, and other bounded layouts.

## When to use

- Show a thumbnail or illustration inside a card, panel, or sized container.
- Control whether an image fills its dimensions or remains fully visible.

## When not to use

- For a full section background, use `BackgroundImage`.
- For a circular user or account image, use `Avatar`.

## Best practices

- Always set explicit dimensions with `w` and `h`, or size the container with CSS, to reduce layout shift while the image loads.
- Use the default `cover` fit when cropping is acceptable.
- Use `contain` when the entire image needs to remain visible.
- Rely on the Plasma fallback or provide a context-specific `fallbackSrc` for failed sources.

## Content guidelines

- Always describe meaningful image content with concise `alt` text.
- Use `alt=""` when an image is purely decorative, so screen readers skip it.

# API reference

## Variants

**`fit`** controls the CSS `object-fit` property:

- `'cover'` (default) — crops the image to fill the container.
- `'contain'` — scales down to show the full image inside the container.
- `'fill'` — stretches to fill regardless of aspect ratio.
- `'none'` — renders at intrinsic size.
- `'scale-down'` — behaves like `contain` or `none`, whichever is smaller.

## Props

> Extends: `ImageProps` from `@mantine/core`.

_No additional props beyond the Mantine base component._

Key props relevant to Plasma usage patterns:

**`src`** `string` · optional — Image source URL.

**`fit`** `'fill' | 'contain' | 'cover' | 'none' | 'scale-down'` · optional · default: `'cover'` — How the image fits within its container; maps to CSS `object-fit`.

**`alt`** `string` · optional — Alt text for the image. MUST be provided for meaningful images.

**`w`** `number | string` · optional — Width of the container.

**`h`** `number | string` · optional — Height of the container.

## Usage

```tsx
import {Image} from '@coveord/plasma-mantine';

// Cover (default) — fills container, may crop
function CoverExample() {
    return <Image src="https://example.com/photo.jpg" alt="Mountain landscape" w={400} h={300} />;
}

// Contain — full image visible, may letterbox
function ContainExample() {
    return <Image src="https://example.com/logo.png" alt="Company logo" w={200} h={200} fit="contain" />;
}
```

---

[Full Plasma documentation]({{BASE_URL}})
