import {create} from 'storybook/theming';
import {type ColorScheme, hubAccents, type HubColor} from './hubColors.js';

/**
 * The Storybook themes, shared by the manager (sidebar, toolbar) and the docs pages so both read as one documentation site.
 * Storybook computes with these colors, so they can't be CSS variables. They are values of the Plasma color ramps
 * (`PlasmaColors` in `@coveord/plasma-mantine`), named in the comments.
 */

const fonts = {
    fontBase: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    fontCode: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
};

const shape = {
    appBorderRadius: 8,
    inputBorderRadius: 8,
};

const brand = {
    brandTitle: 'Plasma Design System',
    brandUrl: './',
};

const createLight = (accent: string) =>
    create({
        base: 'light',
        ...fonts,
        ...shape,
        ...brand,
        brandImage: '/plasma-logo-light.svg',
        colorPrimary: accent,
        colorSecondary: accent,
        appBg: '#ffffff', // white
        appContentBg: '#ffffff', // white
        appPreviewBg: '#ffffff', // white
        appHoverBg: '#f1f2f4', // gray.1
        appBorderColor: '#dddfe3', // gray.2
        textColor: '#26292f', // gray.7
        textMutedColor: '#676d7a', // gray.5
        barBg: '#ffffff', // white
        barTextColor: '#676d7a', // gray.5
        barHoverColor: accent,
        barSelectedColor: accent,
        inputBg: '#ffffff', // white
        inputBorder: '#dddfe3', // gray.2
        inputTextColor: '#26292f', // gray.7
        booleanBg: '#f1f2f4', // gray.1
        booleanSelectedBg: '#ffffff', // white
        buttonBg: '#ffffff', // white
        buttonBorder: '#dddfe3', // gray.2
    });

const createDark = (accent: string) =>
    create({
        base: 'dark',
        ...fonts,
        ...shape,
        ...brand,
        brandImage: '/plasma-logo-dark.svg',
        colorPrimary: accent,
        colorSecondary: accent,
        appBg: '#1f1f1f', // dark.8
        appContentBg: '#1f1f1f', // dark.8
        appPreviewBg: '#1f1f1f', // dark.8
        appHoverBg: '#2e2e2e', // dark.6
        appBorderColor: '#2e2e2e', // dark.6
        textColor: '#c9c9c9', // dark.0
        textMutedColor: '#b8b8b8', // dark.1
        barBg: '#1f1f1f', // dark.8
        barTextColor: '#b8b8b8', // dark.1
        barHoverColor: accent,
        barSelectedColor: accent,
        inputBg: '#242424', // dark.7
        inputBorder: '#424242', // dark.4
        inputTextColor: '#c9c9c9', // dark.0
        booleanBg: '#1f1f1f', // dark.8
        booleanSelectedBg: '#424242', // dark.4
        buttonBg: '#2e2e2e', // dark.6
        buttonBorder: '#424242', // dark.4
    });

/** The Storybook theme of a color scheme, with the accent of the hub picked in the toolbar. */
export const getStorybookTheme = (color: HubColor, scheme: ColorScheme) =>
    (scheme === 'dark' ? createDark : createLight)(hubAccents[color][scheme].main);
