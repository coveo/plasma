import {ConvertCSSVariablesInput, DEFAULT_THEME, defaultCssVariablesResolver, mergeMantineTheme} from '@mantine/core';
import {plasmaCSSVariablesResolver} from '../plasmaCSSVariablesResolver.js';
import {plasmaTheme} from '../Theme.js';

type Variables = Record<string, string>;

const pickOverrides = (plasma: Variables, mantine: Variables): Variables =>
    Object.fromEntries(Object.entries(plasma).filter(([name, value]) => mantine[name] !== value));

describe('plasma theme variables', () => {
    it('overrides the same Mantine CSS variables with the same design tokens', () => {
        const plasma = plasmaCSSVariablesResolver(mergeMantineTheme(DEFAULT_THEME, plasmaTheme));
        const mantine = defaultCssVariablesResolver(DEFAULT_THEME);

        const overrides: ConvertCSSVariablesInput = {
            variables: pickOverrides(plasma.variables, mantine.variables),
            light: pickOverrides(plasma.light, mantine.light),
            dark: pickOverrides(plasma.dark, mantine.dark),
        };

        expect(overrides).toMatchSnapshot();
    });
});
