# Plasma Design System — LLM Documentation

Plasma is Coveo's design system built on top of Mantine. It provides a curated set of React components, a custom Mantine theme, design tokens, and icons for use in Coveo Cloud products.

> Always import from `@coveord/plasma-mantine`, not directly from a `@mantine/*` package, for everything Plasma exports. Import from a Mantine package only what Plasma does not export: charts from `@mantine/charts`, the modals manager from `@mantine/modals`, `CodeHighlight` from `@mantine/code-highlight`, and date utilities such as `DatesProvider` from `@mantine/dates`.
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

Patterns combine components to solve a recurring user need. Check them before choosing components, from the widest to the narrowest: the experience pattern a feature belongs to, the page template of each page, then the interaction patterns inside it.

{{PATTERN_LIST}}

## Optional

Plasma re-exports ~90 Mantine components unchanged. For components not listed above, refer to Mantine's documentation — but import from `@coveord/plasma-mantine` everything it exports. Import from a Mantine package only what Plasma does not export: charts from `@mantine/charts`, the modals manager from `@mantine/modals`, `CodeHighlight` from `@mantine/code-highlight`, and date utilities such as `DatesProvider` from `@mantine/dates`.

- [Mantine component index](https://mantine.dev/llms.txt): index of all Mantine components
- [Mantine full documentation](https://mantine.dev/llms-full.txt): complete Mantine component docs (props, usage)
