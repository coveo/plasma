import {plasmaCSSVariablesResolver} from '@coveord/plasma-mantine';
import {useComputedColorScheme, useMantineTheme} from '@mantine/core';

type Scheme = 'light' | 'dark';
type Theme = Parameters<typeof plasmaCSSVariablesResolver>[0];
type Variables = Record<string, string | undefined>;

// Resolving a theme gives hundreds of variables, and a page names dozens of them.
const cache = new WeakMap<Theme, Partial<Record<Scheme, Variables>>>();

const getVariables = (theme: Theme, scheme: Scheme): Variables => {
    const resolved = cache.get(theme) ?? {};
    cache.set(theme, resolved);
    if (!resolved[scheme]) {
        const {variables, ...schemes} = plasmaCSSVariablesResolver(theme);
        resolved[scheme] = {...variables, ...schemes[scheme]};
    }
    return resolved[scheme];
};

/** Mantine multiplies its sizes by a scale, which Plasma leaves at 1. */
const removeScale = (value: string): string => value.replace(/calc\((-?[\d.]+rem) \* var\(--mantine-scale\)\)/g, '$1');

/** Replaces each variable by its value, which can be another variable. */
const resolve = (value: string, variables: Variables, depth = 0): string =>
    depth > 5
        ? value
        : removeScale(value).replace(/var\((--[\w-]+)\)/g, (reference, name: string) => {
              const target = variables[name];
              return target === undefined ? reference : resolve(String(target), variables, depth + 1);
          });

/**
 * Gives the value a Plasma or Mantine variable ends up with, such as `40px` for `--mantine-h1-font-size`, or `undefined`
 * when the theme doesn't define it. It reads the theme of the page rather than the styles of the document, where the
 * theme of the docs pages also sets variables.
 */
export const useCSSVariables = (forcedScheme?: Scheme) => {
    const theme = useMantineTheme();
    const currentScheme = useComputedColorScheme('light');
    const variables = getVariables(theme, forcedScheme ?? currentScheme);
    return (name: string): string | undefined => {
        const value = variables[name];
        return value === undefined ? undefined : resolve(String(value), variables);
    };
};

export {removeScale};
export type {Scheme};
