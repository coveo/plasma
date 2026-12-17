import {plasmaCSSVariablesResolver} from '@coveord/plasma-mantine';
import {DEFAULT_THEME, defaultCssVariablesResolver, keys, type MantineTheme} from '@mantine/core';
import type {Origin} from '../../../../.storybook/componentOrigins.js';
import type {Scheme} from '../../../../.storybook/cssVariables.js';

/** The groups of variables, in the order of the table. A variable goes in the first one its name matches. */
const categories = [
    {id: 'colors', label: 'Colors', pattern: /-color|-background$/},
    {id: 'typography', label: 'Typography', pattern: /-font-|-line-height|-heading-|-fw-/},
    {id: 'spacing', label: 'Spacing', pattern: /-spacing-/},
    {id: 'radii', label: 'Radii', pattern: /-radius-/},
    {id: 'shadows', label: 'Shadows', pattern: /-shadow-/},
    {id: 'breakpoints', label: 'Breakpoints', pattern: /-breakpoint-/},
    {id: 'z-index', label: 'Z-index', pattern: /-z-index-/},
    {id: 'other', label: 'Other', pattern: /^/},
] as const;

export type Category = (typeof categories)[number]['id'];

export const categoryFilters = [{id: 'all', label: 'All'}, ...categories] as const;
export type CategoryFilter = Category | 'all';

type VariableName = `--${string}`;

export interface ThemeVariable {
    name: VariableName;
    category: Category;
    origin: Origin;
    /** One value, or one per color scheme when they differ. */
    values: Array<{value: string; scheme?: Scheme}>;
}

const getCategory = (name: string): Category => categories.find(({pattern}) => pattern.test(name))!.id;

const sizes = ['default', 'none', 'xxs', 'xs', 'sm', 'md', 'lg', 'xl', 'xxl'];
const getSize = (name: string) => sizes.indexOf(name.slice(name.lastIndexOf('-') + 1));

/** Puts the sizes of each scale in order. The theme lists the ones that Plasma adds, such as `xxs`, after the others. */
const sortSizes = (names: VariableName[]) =>
    [
        ...Map.groupBy(names, (name) => (getSize(name) < 0 ? name : name.slice(0, name.lastIndexOf('-')))).values(),
    ].flatMap((scale) => scale.toSorted((a, b) => getSize(a) - getSize(b)));

const mantineVariables = defaultCssVariablesResolver(DEFAULT_THEME);

/** Every CSS variable of a Plasma theme, once each, grouped by category. */
export const getThemeVariables = (theme: MantineTheme): ThemeVariable[] => {
    const resolved = plasmaCSSVariablesResolver(theme);
    // Every hub has its own primary color. It is not what makes a variable different from the one of Mantine.
    const compared = plasmaCSSVariablesResolver({...theme, primaryColor: DEFAULT_THEME.primaryColor});
    const groups = keys(resolved);
    const names = [...new Set(groups.flatMap((group) => keys(resolved[group])))];

    const getOrigin = (name: VariableName): Origin =>
        groups.every((group) => compared[group][name] === mantineVariables[group][name]) ? 'Mantine' : 'Plasma';

    const getValues = (name: VariableName): ThemeVariable['values'] => {
        const light = resolved.light[name] ?? resolved.variables[name];
        const dark = resolved.dark[name] ?? resolved.variables[name];
        if (light === dark) {
            return [{value: light}];
        }
        return [
            {value: light, scheme: 'light' as const},
            {value: dark, scheme: 'dark' as const},
        ].filter(({value}) => value !== undefined);
    };

    const order = categories.map(({id}) => id);
    return sortSizes(names)
        .map((name) => ({name, category: getCategory(name), origin: getOrigin(name), values: getValues(name)}))
        .toSorted((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
};
