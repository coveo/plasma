---
name: Foundations
description: Plasma design foundations — color, typography, spacing, radii, shadows, and iconography tokens exposed as CSS variables through the Plasmantine theme.
---

# Foundations

Plasma's foundations are the design tokens that every component builds on: color, typography, spacing, radii, shadows, and iconography. The `Plasmantine` provider applies them as CSS variables, so you SHOULD reference the tokens (via component props such as `size`, `radius`, `c`, or via the `var(--mantine-*)` CSS variables) instead of hardcoding raw values. This keeps your UI consistent and theme-aware. The values on this page are there to help you find the right token: use the token, not its value.

Import from `@coveord/plasma-mantine` everything it exports. Do not import from `@mantine/*` directly, except what Plasma does not export: charts from `@mantine/charts`, the modals manager from `@mantine/modals`, `CodeHighlight` from `@mantine/code-highlight`, and date utilities such as `DatesProvider` from `@mantine/dates`.

## Colors

The theme exposes 20 palettes, each with 10 shades indexed `0` (lightest) to `9` (darkest). Each shade is in a `--mantine-color-{palette}-{0..9}` variable. The default primary shade is `5` (configurable via the theme's `primaryShade`).

### Semantic palettes

These palettes are named after what they mean. `info` has the same shades as `navy`, and `success` has the same shades as `lime`; the others have their own shades, which differ from the hue palettes.

| Palette    | 0         | 1         | 2         | 3         | 4         | 5         | 6         | 7         | 8         | 9         |
| ---------- | --------- | --------- | --------- | --------- | --------- | --------- | --------- | --------- | --------- | --------- |
| `info`     | `#f5f6ff` | `#d6d7fd` | `#aeb0f1` | `#8787db` | `#6b6bbd` | `#525296` | `#3f3f71` | `#333357` | `#262646` | `#181d3a` |
| `success`  | `#f2fff9` | `#f2fff9` | `#f2fff9` | `#f2fff9` | `#12a344` | `#12a344` | `#12a344` | `#004a20` | `#004a20` | `#004a20` |
| `warning`  | `#fffdea` | `#fff7ba` | `#ffef70` | `#ffe300` | `#f5d029` | `#eac10b` | `#e2b104` | `#bd9403` | `#8f7000` | `#493b08` |
| `critical` | `#fff8f8` | `#ffd7d3` | `#f3b4ae` | `#ee8279` | `#f05245` | `#e03729` | `#cd2113` | `#a11409` | `#80130a` | `#600a03` |
| `new`      | `#edfffc` | `#c2fef5` | `#50fae3` | `#1cebcf` | `#16dcc1` | `#12c7ae` | `#0ba893` | `#078675` | `#055f53` | `#033932` |

### Hue palettes

These palettes are named after their color.

| Palette  | 0         | 1         | 2         | 3         | 4         | 5         | 6         | 7         | 8         | 9         |
| -------- | --------- | --------- | --------- | --------- | --------- | --------- | --------- | --------- | --------- | --------- |
| `red`    | `#fff8f8` | `#feefee` | `#fdd5d5` | `#fca7a5` | `#fb6f6c` | `#d2271b` | `#7e0f17` | `#58050f` | `#3e020a` | `#280104` |
| `orange` | `#fff8f5` | `#ffefe8` | `#ffeedd` | `#fea980` | `#f27a38` | `#b84b11` | `#6c2a00` | `#491b02` | `#301301` | `#1c0a00` |
| `yellow` | `#fff9e5` | `#fff2c0` | `#fbe000` | `#e5b800` | `#c89300` | `#936400` | `#593700` | `#3c2301` | `#291700` | `#180d00` |
| `lime`   | `#f2fff9` | `#f2fff9` | `#f2fff9` | `#f2fff9` | `#12a344` | `#12a344` | `#12a344` | `#004a20` | `#004a20` | `#004a20` |
| `green`  | `#e9ffed` | `#cdfed5` | `#73fa84` | `#32d961` | `#15b43c` | `#0b7e2f` | `#044918` | `#02300f` | `#012008` | `#001304` |
| `teal`   | `#e5fff9` | `#bffff0` | `#1efadc` | `#18d4bb` | `#0faf99` | `#077b6b` | `#02473e` | `#012f2a` | `#011f1b` | `#001210` |
| `cyan`   | `#e3fafc` | `#c5f6fa` | `#99e9f2` | `#66d9e8` | `#3bc9db` | `#22b8cf` | `#15aabf` | `#1098ad` | `#0c8599` | `#0b7285` |
| `blue`   | `#f8f9ff` | `#eef2ff` | `#d5defe` | `#a6bcfe` | `#6e99fd` | `#1169da` | `#063c82` | `#03275a` | `#01193f` | `#010e29` |
| `indigo` | `#f9f9fb` | `#f1f1f9` | `#dbdbf2` | `#babadf` | `#9797cb` | `#6767a4` | `#393968` | `#252547` | `#181831` | `#0d0d1f` |
| `navy`   | `#f5f6ff` | `#d6d7fd` | `#aeb0f1` | `#8787db` | `#6b6bbd` | `#525296` | `#3f3f71` | `#333357` | `#262646` | `#181d3a` |
| `violet` | `#faf8ff` | `#f4f0ff` | `#e3daff` | `#c7b2ff` | `#ac86ff` | `#8a36ff` | `#5500aa` | `#390076` | `#270054` | `#180037` |
| `purple` | `#f2ebf3` | `#dabfe9` | `#bb80dc` | `#9a52c1` | `#752e9c` | `#5d237d` | `#451c5c` | `#390c53` | `#2b073f` | `#180323` |
| `grape`  | `#fbf8fd` | `#f6f0fb` | `#e7d6f5` | `#d2b0ed` | `#bc85e3` | `#9946c7` | `#592676` | `#3c1851` | `#290e38` | `#190624` |
| `gray`   | `#f9f9fa` | `#f1f2f4` | `#dddfe3` | `#b9bdc7` | `#959cab` | `#676d7a` | `#3b3e46` | `#26292f` | `#191b1f` | `#0e0f12` |
| `dark`   | `#c9c9c9` | `#b8b8b8` | `#828282` | `#696969` | `#424242` | `#3b3b3b` | `#2e2e2e` | `#242424` | `#1f1f1f` | `#141414` |

### Using colors

- `blue` is the default primary palette; the primary color resolves to `--mantine-color-blue-5`. The primary shade is configurable through the theme, so the primary color is not always blue. Reference it via `var(--mantine-primary-color-{0..9})` (or the `primary` color name) rather than assuming `blue`.
- Reference a color through props (`c="blue.6"`, `color="red"`) or CSS (`var(--mantine-color-teal-8)`).
- For text over an arbitrary background, use `getContrastColor({color, theme, autoContrast: true})` from `@coveord/plasma-mantine` to pick a legible foreground.

## Typography

The font family for text and headings is `canada-type-gibson, sans-serif` (`--mantine-font-family` and `--mantine-font-family-headings`). Font weights use `--coveo-fw-normal` (400) and `--coveo-fw-bold` (500). You MUST NOT use a heavier font weight, such as 600 or 700. Under `Plasmantine`, `<strong>` and `<b>` render at `--coveo-fw-bold`.

### Headings

| Level | Font size                       | Line height                       | Font weight               |
| ----- | ------------------------------- | --------------------------------- | ------------------------- |
| `h1`  | `--mantine-h1-font-size` (40px) | `--mantine-h1-line-height` (1.2)  | `--coveo-fw-bold` (500)   |
| `h2`  | `--mantine-h2-font-size` (32px) | `--mantine-h2-line-height` (1.35) | `--coveo-fw-normal` (400) |
| `h3`  | `--mantine-h3-font-size` (24px) | `--mantine-h3-line-height` (1.33) | `--coveo-fw-bold` (500)   |
| `h4`  | `--mantine-h4-font-size` (18px) | `--mantine-h4-line-height` (1.2)  | `--coveo-fw-bold` (500)   |
| `h5`  | `--mantine-h5-font-size` (16px) | `--mantine-h5-line-height` (1.25) | `--coveo-fw-bold` (500)   |
| `h6`  | `--mantine-h6-font-size` (12px) | `--mantine-h6-line-height` (1.33) | `--coveo-fw-bold` (500)   |

### Text sizes

The `Text` component accepts these `size` values, each mapping to a font-size and line-height token. Their font weight is `--coveo-fw-normal` (400).

| Size  | Font size                        | Line height                       |
| ----- | -------------------------------- | --------------------------------- |
| `xxs` | `--mantine-font-size-xxs` (10px) | `--mantine-line-height-xxs` (1.2) |
| `xs`  | `--mantine-font-size-xs` (12px)  | `--mantine-line-height-xs` (1.16) |
| `sm`  | `--mantine-font-size-sm` (14px)  | `--mantine-line-height-sm` (1.14) |
| `md`  | `--mantine-font-size-md` (16px)  | `--mantine-line-height-md` (1.14) |
| `lg`  | `--mantine-font-size-lg` (18px)  | `--mantine-line-height-lg` (1.11) |
| `xl`  | `--mantine-font-size-xl` (20px)  | `--mantine-line-height-xl` (1.2)  |

## Spacing

Spacing tokens drive margin, padding, and gap props (`m`, `p`, `gap`, etc.).

| Size  | CSS variable            | Value  |
| ----- | ----------------------- | ------ |
| `xxs` | `--mantine-spacing-xxs` | `4px`  |
| `xs`  | `--mantine-spacing-xs`  | `8px`  |
| `sm`  | `--mantine-spacing-sm`  | `16px` |
| `md`  | `--mantine-spacing-md`  | `24px` |
| `lg`  | `--mantine-spacing-lg`  | `32px` |
| `xl`  | `--mantine-spacing-xl`  | `40px` |

## Radii

Border-radius tokens drive the `radius` prop.

| Size      | CSS variable               | Value  |
| --------- | -------------------------- | ------ |
| `default` | `--mantine-radius-default` | `8px`  |
| `none`    | `--mantine-radius-none`    | `0px`  |
| `xs`      | `--mantine-radius-xs`      | `2px`  |
| `sm`      | `--mantine-radius-sm`      | `4px`  |
| `md`      | `--mantine-radius-md`      | `8px`  |
| `lg`      | `--mantine-radius-lg`      | `16px` |
| `xl`      | `--mantine-radius-xl`      | `24px` |
| `xxl`     | `--mantine-radius-xxl`     | `32px` |

## Shadows

Elevation tokens drive the `shadow` prop.

| Size | CSS variable          | Value                                                                                                                 |
| ---- | --------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `xs` | `--mantine-shadow-xs` | `0px 1px 2px 0px rgba(0, 0, 0, 0.10), 0px 1px 3px 0px rgba(0, 0, 0, 0.05), 0px -0.5px 1px 0px rgba(0, 0, 0, 0.02)`    |
| `sm` | `--mantine-shadow-sm` | `0px 7px 7px -5px rgba(0, 0, 0, 0.04), 0px 10px 15px -5px rgba(0, 0, 0, 0.10), 0px 1px 3px 0px rgba(0, 0, 0, 0.05)`   |
| `md` | `--mantine-shadow-md` | `0px 10px 10px -5px rgba(0, 0, 0, 0.04), 0px 20px 25px -5px rgba(0, 0, 0, 0.10), 0px 1px 3px 0px rgba(0, 0, 0, 0.05)` |
| `lg` | `--mantine-shadow-lg` | `0px 12px 12px -7px rgba(0, 0, 0, 0.04), 0px 28px 23px -7px rgba(0, 0, 0, 0.10), 0px 1px 3px 0px rgba(0, 0, 0, 0.05)` |
| `xl` | `--mantine-shadow-xl` | `0px 17px 17px -7px rgba(0, 0, 0, 0.04), 0px 36px 28px -7px rgba(0, 0, 0, 0.10), 0px 1px 3px 0px rgba(0, 0, 0, 0.05)` |

## Iconography

Prefer [Tabler icons](https://tabler.io/icons), imported from `@coveord/plasma-react-icons`. Tabler icon component names are `Icon` + the PascalCase icon name (for example `alert-circle` becomes `IconAlertCircle`), and accept a `size` prop.

Plasma also ships a set of in-house icons, but they are **deprecated** in favor of Tabler icons. Only use an in-house icon when no Tabler icon fits your need.

```tsx
import {IconAlertCircle} from '@coveord/plasma-react-icons';

<IconAlertCircle size={24} />;
```

## Usage

```tsx
import {Button, Paper, Stack, Text, Title} from '@coveord/plasma-mantine';
import {IconStar} from '@coveord/plasma-react-icons';

// Reference tokens through props rather than hardcoding values.
function Example() {
    return (
        <Paper p="md" radius="md" shadow="sm">
            <Stack gap="sm">
                <Title order={2}>Foundations</Title>
                <Text size="sm" c="gray.7">
                    Spacing, radii, shadows, colors, and typography all come from theme tokens.
                </Text>
                <Button.Primary leftSection={<IconStar size={16} />}>Get started</Button.Primary>
            </Stack>
        </Paper>
    );
}

// Or reference the CSS variables directly when you need raw values.
const boxStyle = {
    padding: 'var(--mantine-spacing-md)',
    borderRadius: 'var(--mantine-radius-lg)',
    boxShadow: 'var(--mantine-shadow-md)',
    backgroundColor: 'var(--mantine-color-blue-6)',
};
```

---

[Full Plasma documentation]({{BASE_URL}})
