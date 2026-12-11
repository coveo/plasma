# Plasma Design System — LLM Documentation

Plasma is Coveo's design system built on top of Mantine. It provides a curated set of React components, a custom Mantine theme, design tokens, and icons for use in Coveo Cloud products.

> Always import from `@coveord/plasma-mantine`, not directly from a `@mantine/*` package. Charts are the exception: Plasma has no chart components, so import charts from `@mantine/charts`.
> Wrap your app with the `Plasmantine` provider from `@coveord/plasma-mantine/plasmantine`, only when Plasma is not set up in the repo yet. Never add a second `Plasmantine`.

For a single consolidated file with all component documentation, use:

- [{{BASE_URL}}/llms-full.txt]({{BASE_URL}}/llms-full.txt)

## Foundations

{{FOUNDATION_LIST}}

## Content Guidelines

{{CONTENT_LIST}}

## Components

{{COMPONENT_LIST}}

## Patterns

Patterns combine components to solve a recurring user need. Check them before choosing components for that need.

{{PATTERN_LIST}}

## Optional

Plasma re-exports ~90 Mantine components unchanged. For components not listed above, refer to Mantine's documentation — but always import from `@coveord/plasma-mantine`, not from `@mantine/*` packages. Charts are the exception: import them from `@mantine/charts`.

- [Mantine component index](https://mantine.dev/llms.txt): index of all Mantine components
- [Mantine full documentation](https://mantine.dev/llms-full.txt): complete Mantine component docs (props, usage)
