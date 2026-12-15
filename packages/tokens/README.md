# @coveord/plasma-tokens

Design tokens of the Plasma Design System.

A design token is a stored design decision: a named value for a color, a spacing, a font size and so on. This package is the single source of those values. The `Plasmantine` theme of [`@coveord/plasma-mantine`](https://github.com/coveo/plasma/tree/master/packages/mantine) is built from it.

## Installation

```bash
npm install @coveord/plasma-tokens
```

The package provides its own type declarations and has no runtime dependency on Mantine.

## Usage

In an application that uses `@coveord/plasma-mantine`, you rarely need this package: reference the tokens through component props (`c="gray.6"`, `p="md"`, `radius="sm"`) or through the CSS variables set by `Plasmantine` (`var(--mantine-color-gray-6)`, `var(--mantine-spacing-md)`).

Import the tokens directly when you need a raw value in code, for instance to color a chart.

```ts
import {colors, spacing} from '@coveord/plasma-tokens';

colors.blue[5]; // '#1169da'
spacing.md; // '24px'
```

## Available tokens

| Export                                                  | Description                                                                                            |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `colors`                                                | The palettes, each an array of ten shades from `0` (lightest) to `9` (darkest)                         |
| `black`                                                 | The color of the text on a light background                                                            |
| `spacing`                                               | The scale behind margins, paddings and gaps                                                            |
| `radius`, `defaultRadius`                               | The border radius scale and the radius components use by default                                       |
| `shadows`                                               | The elevation scale                                                                                    |
| `fontFamily`, `fontSizes`, `lineHeights`, `fontWeights` | The typography scales                                                                                  |
| `headings`                                              | The font size, line height and font weight of each heading level                                       |
| `transition`                                            | The duration and timing function of state transitions                                                  |
| `semanticColors`                                        | The colors that have a meaning, keyed by their `--coveo-*` CSS variable, with a light and a dark value |
| `navigationColors`                                      | The colors of the main navigation, keyed by their `--coveo-*` CSS variable                             |

The values of `semanticColors` and `navigationColors` are references to other tokens, such as `gray.3` for the fourth shade of the gray palette. They describe the variables `Plasmantine` sets; in an application, read the CSS variable itself.

## Icons

All icons are located under the `icons` folder in `.svg` format.

If you want to use icons in a React application, refer to [`@coveord/plasma-react-icons`](https://github.com/coveo/plasma/tree/master/packages/react-icons).
