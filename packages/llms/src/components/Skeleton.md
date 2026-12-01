---
name: Skeleton
description: Placeholder that reserves the shape of content while it loads.
---

# Guidelines

## Overview

The `Skeleton` reduces layout shifts and perceived wait time by showing where incoming content will appear, instead of a blank or jumping layout.

It works best when the approximate size and shape of that content are known.

## When to use

- Asynchronous content will replace a predictable layout.
- Users benefit from seeing the rough shape of incoming text, images, avatars, or cards.
- The interface needs to reserve space while data loads, for a short or a long wait.

## When not to use

- When completion can be measured, use `Progress`.
- For a compact indeterminate indicator, use `Loader` or the `Button` loading state.
- When the final content shape isn't predictable, since a skeleton would be misleading.
- For a true empty state, show an empty-state message instead. A skeleton implies that content is on its way.

## Best practices

- Match each placeholder's dimensions to the content it replaces. For text, use the font's line height; for headings, use the heading size.
- Use `circle` for avatar or round icon placeholders.
- Combine multiple skeletons to reflect the structure of a larger content region, such as one wide bar for a heading followed by narrower bars for body text. Never use a single full-page skeleton that doesn't reflect the content's shape.
- Replace skeletons with the real content as soon as the data loads.
- Use `visible={false}` to show the loaded content while keeping the component in the tree, so a single state variable controls visibility.
- Set `animate={false}` for automated visual tests or when the user prefers reduced motion. Handle reduced motion at the application level, not per instance.
- Set `aria-busy="true"` on the surrounding region while content is pending, then set it to `false` when content loads. The `Skeleton` itself has no semantic role, so the announcement comes from that region.

# API reference

## States

- `visible + animate` — default animated shimmer placeholder
- `visible + animate={false}` — static (non-animated) placeholder, for reduced-motion or snapshot testing
- `visible={false}` — renders the `children` instead of the skeleton; the component acts as a transparent pass-through

## Props

_No additional props beyond the Mantine base component._

> Extends: `SkeletonProps` from `@mantine/core`. Key props from Mantine:

**`height`** `number | string` · optional · default: `undefined` — Height of the placeholder. SHOULD match the height of the content being replaced.

**`width`** `number | string` · optional · default: `undefined` — Width of the placeholder. SHOULD match the width of the content being replaced.

**`circle`** `boolean` · optional · default: `false` — Sets `border-radius` to 50%. Use for avatar or icon placeholders.

**`animate`** `boolean` · optional · default: `true` — Controls the shimmer animation. Set to `false` for reduced-motion support or visual snapshot tests.

**`visible`** `boolean` · optional · default: `true` — When `false`, renders `children` instead of the skeleton shape.

## Usage

```tsx
import {Skeleton} from '@coveord/plasma-mantine';

// Basic text-line placeholders
function LoadingState() {
    return (
        <>
            <Skeleton height={24} width={200} mb="sm" />
            <Skeleton height={16} width={320} mb="xs" />
            <Skeleton height={16} width={280} mb="xs" />
            <Skeleton height={16} width={300} />
        </>
    );
}

// Transparent wrapper: shows children when loaded
function UserCard({isLoading, user}: {isLoading: boolean; user?: {name: string}}) {
    return (
        <Skeleton visible={isLoading} height={40} width={200}>
            <p>{user?.name}</p>
        </Skeleton>
    );
}

// Avatar placeholder
function AvatarPlaceholder() {
    return <Skeleton circle height={40} width={40} />;
}
```

---

[Full Plasma documentation]({{BASE_URL}})
