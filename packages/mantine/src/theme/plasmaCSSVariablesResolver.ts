import {type ColorReference, fontWeights, navigationColors, semanticColors, transition} from '@coveord/plasma-tokens';
import {
    alpha,
    ConvertCSSVariablesInput,
    CSSVariablesResolver,
    defaultCssVariablesResolver,
    getPrimaryShade,
    MantineColor,
    MantineTheme,
} from '@mantine/core';

export const plasmaCSSVariablesResolver: CSSVariablesResolver = (theme) => {
    // Get the default Mantine CSS variables
    const mantineVariables = defaultCssVariablesResolver(theme);

    // Define your custom variables
    const customVariables: ConvertCSSVariablesInput = {
        variables: {
            '--coveo-fw-light': fontWeights.light,
            '--coveo-fw-normal': fontWeights.normal,
            '--coveo-fw-bold': fontWeights.bold,
            '--coveo-transition-duration': transition.duration,
            '--coveo-transition-function': transition.timingFunction,
            ...mapValues(navigationColors, (value) => resolveColor(theme, value)),
        },
        dark: {
            ...mapValues(semanticColors, ({dark}) => resolveColor(theme, dark)),

            // mantine overrides
            '--mantine-primary-color-light': 'var(--mantine-primary-color-7)',
            '--mantine-color-body': theme.colors.dark[7],
            '--mantine-color-default': theme.colors.dark[7],
            '--mantine-color-default-border': theme.colors.dark[6],
            '--mantine-color-default-hover': theme.colors.dark[6],
            '--mantine-color-error': theme.colors.red[4],
            '--mantine-color-text': theme.colors.dark[0],
            '--mantine-color-dimmed': theme.colors.dark[1],
            '--mantine-color-gray-filled': theme.colors.dark[6],
            '--mantine-color-warning-filled': theme.colors.yellow[2],
            '--mantine-color-warning-light': theme.colors.yellow[6],
            '--mantine-color-placeholder': theme.colors.dark[2],
            '--mantine-color-disabled': theme.colors.dark[7],
            '--mantine-color-disabled-color': theme.colors.dark[3],
        },
        light: {
            ...mapValues(semanticColors, ({light}) => resolveColor(theme, light)),

            // mantine overrides
            '--mantine-color-body': 'var(--mantine-color-white)',
            '--mantine-color-default': 'var(--mantine-color-white)',
            '--mantine-color-default-border': theme.colors.gray[2],
            '--mantine-color-default-hover': theme.colors.gray[1],
            '--mantine-color-error': theme.colors.red[5],
            '--mantine-color-dimmed': theme.colors.gray[5],
            '--mantine-color-placeholder': theme.colors.gray[4],
            '--mantine-color-disabled': theme.colors.gray[1],
            '--mantine-color-disabled-color': theme.colors.gray[3],
        },
    };

    Object.keys(theme.colors).forEach((color) => {
        Object.assign(
            customVariables.light,
            getVariantLightVariables({
                theme,
                color,
                colorScheme: 'light',
            }),
        );
    });
    // Merge Mantine variables with custom variables
    const result: ConvertCSSVariablesInput = {
        variables: {
            ...mantineVariables.variables,
            ...customVariables.variables,
        },
        dark: {
            ...mantineVariables.dark,
            ...customVariables.dark,
        },
        light: {
            ...mantineVariables.light,
            ...customVariables.light,
        },
    };

    return result;
};

const mapValues = <T>(record: Record<string, T>, map: (value: T) => string): Record<string, string> =>
    Object.fromEntries(Object.entries(record).map(([key, value]) => [key, map(value)]));

/**
 * Resolves a color token against the theme, so a palette overridden by the application is taken into account.
 * A value that is not a reference to the theme is returned as is.
 */
const resolveColor = (theme: MantineTheme, reference: ColorReference | (string & {})): string => {
    if (reference === 'text') {
        return 'var(--mantine-color-text)';
    }
    if (reference === 'primary') {
        return 'var(--mantine-primary-color-filled)';
    }
    const [palette, shade] = reference.split('.');
    if (palette === 'primary') {
        return `var(--mantine-primary-color-${shade})`;
    }
    return theme.colors[palette]?.[Number(shade)] ?? reference;
};

interface GetColorVariablesInput {
    theme: MantineTheme;
    color: MantineColor;
    colorScheme: 'light' | 'dark';
}

const getVariantLightVariables = ({theme, color, colorScheme}: GetColorVariablesInput) => {
    if (!theme.colors[color]) {
        return {};
    }

    if (colorScheme === 'light') {
        const primaryShade = getPrimaryShade(theme, 'light');
        return {
            [`--mantine-color-${color}-light`]: alpha(theme.colors[color][primaryShade], 0.1),
            [`--mantine-color-${color}-light-hover`]: alpha(theme.colors[color][primaryShade], 0.16),
        };
    }
};
