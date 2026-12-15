import {DEFAULT_THEME, mergeMantineTheme} from '@mantine/core';
import {plasmaCSSVariablesResolver} from '../plasmaCSSVariablesResolver.js';
import {plasmaTheme} from '../Theme.js';

describe('plasma theme variables', () => {
    it('resolves the design tokens to the same CSS variables in light and dark schemes', () => {
        const theme = mergeMantineTheme(DEFAULT_THEME, plasmaTheme);

        expect(plasmaCSSVariablesResolver(theme)).toMatchSnapshot();
    });
});
