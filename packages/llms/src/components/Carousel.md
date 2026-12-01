---
name: Carousel
description: Set of slides that users browse one view at a time.
---

# Guidelines

## Overview

`Carousel` presents related, equally weighted items in limited space. Users move between slides with the previous and next buttons, the indicators, a drag or swipe gesture, or the arrow keys.

It suits visual items that support the main task, where keeping some of them out of view doesn't hide anything users need.

## When to use

- Users browse a small set of visual items, such as screenshots, illustrations, or feature highlights, and the space fits only one or a few at a time.
- The items are independent, and users can view them in any order.
- Showing part of the next slide helps users see that more content is available.

## When not to use

- If users need the content to complete their task, show it in a visible layout such as `Stack`, `SimpleGrid`, or a group of `Card` components. Never hide required information, warnings, or form fields on later slides, where users easily miss them.
- If users need to compare items side by side, use a `Table` or a grid of `Card` components.
- For ordered steps with tracked progress, use `Stepper`.
- For peer views of the same context, use `Tabs`.
- For a large or open-ended set, use a list, a grid, or a `Table` with pagination.

## Best practices

- Keep the set short enough that users can reasonably view every slide.
- Make the first slide stand on its own, because many users never move past it.
- Give every slide one self-contained item with the same structure as the other slides.
- Add a gap between slides with `slideGap` when more than one slide is visible. The default gap is `0`.
- Set a height on the carousel or its slide content so every slide renders at the same size. Vertical carousels require a height.
- Show indicators with `withIndicators` for short sets where users benefit from seeing their position and jumping directly to a slide.
- Keep the previous and next buttons visible unless you show indicators instead. Without either, users can only navigate by dragging, swiping, or using the keyboard.
- Keep the Plasma arrow icons for the previous and next buttons, for consistency.
- Give the carousel an `aria-label` that describes its content, such as **Product screenshots**. It renders as a landmark region with no name by default.
- Always give images in slides meaningful `alt` text, or `alt=""` when they are purely decorative.
- Don't advance slides automatically. If you add autoplay, always provide a visible control that lets users pause it.
- When the interface is localized, translate the built-in **Previous slide**, **Next slide**, and **Go to slide** labels through `previousControlProps`, `nextControlProps`, and `getIndicatorProps`.

# API reference

## Setup

`Carousel` relies on optional peer dependencies of `@coveord/plasma-mantine`. Install them and import the carousel styles once, alongside the other Mantine styles:

```bash
pnpm add @mantine/carousel embla-carousel-react
```

```tsx
import '@mantine/carousel/styles.layer.css';
```

## Configuration

- Each item MUST be wrapped in `Carousel.Slide`; items passed directly as children are not laid out as slides.
- Without `@mantine/carousel/styles.layer.css` (see Setup), the slides stack vertically instead of forming a track.
- Use `slideSize` to set how many slides are visible at once: `'100%'` (the default) shows one slide, `'50%'` shows two, and `'33.333333%'` shows three. Responsive values such as `{base: '100%', sm: '50%'}` MAY be passed.
- When more than one slide is visible, you SHOULD set `slideGap` with a theme spacing key (`'xs'`, `'sm'`, `'md'`).
- `height` is REQUIRED when `orientation="vertical"`.
- Behaviour options MUST be passed through `emblaOptions`, not as top-level props. For example, `{loop: true}` wraps from the last slide back to the first, `{align: 'start'}` aligns slides to the start edge, and `{slidesToScroll: 2}` moves two slides per step.
- Use `onSlideChange` to react to the active slide index, and `getEmblaApi` when you need imperative control.

## Interaction notes

- Users can navigate with the previous and next controls, the indicators when shown, drag or swipe gestures, and the Left arrow, Right arrow, Home, and End keys while focus is inside the carousel. Keyboard navigation is controlled by `withKeyboardEvents` and is on by default.
- The Plasma theme replaces Mantine's chevrons with Plasma arrow icons, rounds the controls, and colours the active indicator with the primary colour. `nextControlIcon` and `previousControlIcon` MAY be overridden.
- A visually hidden live region announces the current position ("Slide 2 of 5") when the slide changes.

## Props

> Extends: `CarouselProps` from `@mantine/carousel`.

_No additional props beyond the Mantine base component._

Key props relevant to Plasma usage patterns:

**`slideSize`** `StyleProp<string | number>` · optional · default: `'100%'` — Controls slide width based on viewport width.

**`slideGap`** `StyleProp<MantineSpacing>` · optional · default: `0` — Key of theme.spacing or number to set gap between slides.

**`height`** `React.CSSProperties['height']` · optional · default: `undefined` — Slides container `height`, required for vertical orientation.

**`orientation`** `'horizontal' | 'vertical'` · optional · default: `'horizontal'` — Carousel orientation.

**`withControls`** `boolean` · optional · default: `true` — Determines whether next/previous controls should be displayed.

**`withIndicators`** `boolean` · optional · default: `false` — Determines whether indicators should be displayed.

**`emblaOptions`** `EmblaOptionsType` · optional · default: `{align: 'center', loop: false, slidesToScroll: 1, dragFree: false, containScroll: 'trimSnaps'}` — Options passed down to embla carousel.

**`onSlideChange`** `(index: number) => void` · optional · default: `undefined` — Called with slide index when slide changes.

**`nextControlIcon`** `React.ReactNode` · optional · default: `<IconArrowRight size={16} />`, or `<IconArrowDown size={16} />` when vertical — Icon of the next control.

**`previousControlIcon`** `React.ReactNode` · optional · default: `<IconArrowLeft size={16} />`, or `<IconArrowUp size={16} />` when vertical — Icon of the previous control.

## Sub-components

Plasma exposes Mantine's compound carousel API.

- `Carousel.Slide`

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `Carousel.Props`
- `Carousel.StylesNames`
- `Carousel.CssVariables`
- `Carousel.Factory`
- `Carousel.ContextValue`
- `Carousel.Slide.Props`

## Usage

```tsx
import {Card, Carousel, Image, Text, Title} from '@coveord/plasma-mantine';

const screenshots = [
    {src: '/screenshots/search-page.png', alt: 'Search page with facets and a result list'},
    {src: '/screenshots/analytics.png', alt: 'Analytics dashboard showing query volume over time'},
    {src: '/screenshots/pipelines.png', alt: 'Query pipeline rules listed in a table'},
];

// One slide per view, with indicators
function ScreenshotCarousel() {
    return (
        <Carousel aria-label="Product screenshots" height={240} withIndicators>
            {screenshots.map(({src, alt}) => (
                <Carousel.Slide key={src}>
                    <Image src={src} alt={alt} h="100%" />
                </Carousel.Slide>
            ))}
        </Carousel>
    );
}

// Several slides per view, looping back to the first slide
function FeatureCarousel() {
    return (
        <Carousel
            aria-label="Feature highlights"
            slideSize="33.333333%"
            slideGap="sm"
            emblaOptions={{loop: true, align: 'start'}}
        >
            <Carousel.Slide>
                <Card h="100%">
                    <Title order={4}>Search analytics</Title>
                    <Text c="dimmed">Review usage trends and find opportunities to improve relevance.</Text>
                </Card>
            </Carousel.Slide>
            <Carousel.Slide>
                <Card h="100%">
                    <Title order={4}>Query pipelines</Title>
                    <Text c="dimmed">Apply rules that adjust queries and results for specific audiences.</Text>
                </Card>
            </Carousel.Slide>
            <Carousel.Slide>
                <Card h="100%">
                    <Title order={4}>Machine learning models</Title>
                    <Text c="dimmed">Train models that recommend content and personalize results.</Text>
                </Card>
            </Carousel.Slide>
        </Carousel>
    );
}
```

See the interactive [Carousel story]({{BASE_URL}}/?path=/story/carousel--demo) in Storybook to try the slide size, gap, controls, indicators, and looping options.

---

[Full Plasma documentation]({{BASE_URL}})
