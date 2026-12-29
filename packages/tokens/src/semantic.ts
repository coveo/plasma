import type {ColorName, ColorShade} from './colors.js';

/**
 * A reference to a color of the theme:
 * - `gray.3` is a shade of a palette
 * - `primary.4` is a shade of the primary palette, and `primary` its default shade
 * - `text` is the color of the body text
 */
export type ColorReference = `${ColorName | 'primary'}.${ColorShade}` | 'primary' | 'text';

export interface SemanticColor {
    light: ColorReference;
    dark: ColorReference;
}

/**
 * The colors that have a meaning, keyed by their CSS variable, with their value in each color scheme.
 * `plasmaCSSVariablesResolver` in `@coveord/plasma-mantine` sets the same variables: keep both in sync.
 */
export const semanticColors = {
    '--coveo-app-background': {light: 'gray.0', dark: 'dark.8'},
    '--coveo-color-input-border': {light: 'gray.3', dark: 'dark.4'},
    /** @deprecated Use the color of the text instead. */
    '--coveo-color-title': {light: 'text', dark: 'text'},
    '--coveo-color-text-readonly': {light: 'text', dark: 'dark.0'},
    '--coveo-color-bg-readonly': {light: 'gray.1', dark: 'dark.6'},
    '--coveo-color-text-primary': {light: 'primary', dark: 'primary.4'},
    '--coveo-color-bg-dark-surface': {light: 'violet.9', dark: 'primary.3'},
} as const satisfies Record<`--coveo-${string}`, SemanticColor>;

/**
 * The colors of the main navigation, keyed by their CSS variable. They are the same in both color schemes and are
 * meant to be overridden by each application.
 */
export const navigationColors = {
    '--coveo-navigation-gradient-color': 'teal.3',
    '--coveo-background-main-menu': 'rgb(7 123 107 / 40%)',
    '--coveo-text-main-menu-selected': '#1cebcf',
} as const satisfies Record<`--coveo-${string}`, ColorReference | `#${string}` | `rgb(${string})`>;
