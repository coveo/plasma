---
'@coveord/plasma-tokens': major
---

Replace the legacy color tokens with the tokens of the Plasma theme

The package now exports the values the `Plasmantine` theme is built from: `colors`, `black`, `spacing`, `radius`, `defaultRadius`, `shadows`, `fontFamily`, `fontSizes`, `fontWeights`, `lineHeights`, `headings`, `transition`, `semanticColors` and `navigationColors`. The legacy `color` export is removed, along with the `scss` and `css` entry points. Icons are unchanged.

# Migration

Replace each read of `color` with the matching palette of `colors`. Palettes are arrays of ten shades, indexed from `0` to `9`. In an application that uses `@coveord/plasma-mantine`, prefer the theme: a color prop such as `c="success"` or a CSS variable such as `var(--mantine-color-gray-5)`.

```diff
- import {color} from '@coveord/plasma-tokens';
+ import {colors} from '@coveord/plasma-tokens';

- color.primary.navy[6]
+ colors.navy[6]
- color.secondary.lime[6]
+ colors.success[6]
- color.accent.red[6]
+ colors.critical[6]
- color.primary.gray[6]
+ colors.gray[6]
```

The values of `navy`, `purple`, `success` (formerly `secondary.lime`), `critical` (formerly `accent.red`), `warning` (formerly `accent.yellow`) and `new` (formerly `accent.teal`) are the same as before. The other legacy palettes, such as `accent.blue` and `primary.action`, have no equivalent with the same values: pick the closest palette of `colors`.

Remove the imports of `@coveord/plasma-tokens/scss` and `@coveord/plasma-tokens/css/Colors.css`, and replace the `$plasma-color-*` and `--plasma-color-*` variables with the `--mantine-color-*` variables set by `Plasmantine`.
