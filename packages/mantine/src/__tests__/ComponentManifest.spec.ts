import {type MantineThemeOverride} from '@mantine/core';
import {globSync, readdirSync, readFileSync} from 'node:fs';
import {basename, join, resolve} from 'node:path';
import {describe, expect, it} from 'vitest';

import manifest from '../components.json' with {type: 'json'};
import {plasmaTheme} from '../theme/Theme.js';

const packagesDir = resolve(import.meta.dirname, '../../..');
const componentsDir = resolve(import.meta.dirname, '../components');

/** Internal helpers: they have their own code but aren't meant for product use (see CONTRIBUTING.md). */
const INTERNAL_HELPERS = new Set(['CheckboxIcon', 'CircleLoader', 'ReadOnly']);

const names = manifest.components.map(({name}) => name);

const listFiles = (dir: string): string[] =>
    readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
        if (entry.name === '__tests__') {
            return [];
        }
        const path = join(dir, entry.name);
        return entry.isDirectory() ? listFiles(path) : [path];
    });

const isMantineProxyStatement = (statement: string) =>
    /^(import|export)\s[\s\S]*from '@mantine\/[\w-]+'$/.test(statement) ||
    /^\(?[\w.]+( as [^)]*\))?\.displayName = '[\w.]+'$/.test(statement);

/** Whether the component folder only re-exports a Mantine component. */
const isMantineProxy = (folder: string) => {
    const files = listFiles(join(componentsDir, folder)).filter((file) => !file.includes('.spec.'));
    if (files.length !== 1 || !files[0].endsWith('.ts')) {
        return false;
    }
    return readFileSync(files[0], 'utf-8')
        .split(/;\s*\n/)
        .map((statement) => statement.trim())
        .filter(Boolean)
        .every(isMantineProxyStatement);
};

const componentFolders = readdirSync(componentsDir, {withFileTypes: true})
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

const storyNames = new Set(
    globSync('storybook/src/components/**/*.stories.tsx', {cwd: packagesDir}).map((file) =>
        basename(file, '.stories.tsx'),
    ),
);

const llmsDocNames = new Set(
    globSync('llms/src/components/*.md', {cwd: packagesDir}).map((file) => basename(file, '.md')),
);

describe('components.json', () => {
    it('lists each component once, sorted by name', () => {
        expect(names).toEqual([...new Set(names)].sort());
    });

    it('only lists components exported from src/components', () => {
        expect(names.filter((name) => !componentFolders.includes(name))).toEqual([]);
    });

    it('lists components that all have a story', () => {
        expect(names.filter((name) => !storyNames.has(name))).toEqual([]);
    });

    it('lists components that all have an llms doc', () => {
        expect(names.filter((name) => !llmsDocNames.has(name))).toEqual([]);
    });

    it('lists every component with its own code or a theme entry', () => {
        const themeEntries = new Set(Object.keys((plasmaTheme as MantineThemeOverride).components ?? {}));
        const overridden = componentFolders.filter((folder) => themeEntries.has(folder) || !isMantineProxy(folder));

        expect(overridden.filter((name) => !names.includes(name) && !INTERNAL_HELPERS.has(name))).toEqual([]);
    });
});
