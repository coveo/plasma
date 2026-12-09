import * as mantineCarousel from '@mantine/carousel';
import * as mantineCore from '@mantine/core';
import * as mantineDates from '@mantine/dates';
import * as mantineForm from '@mantine/form';
import * as mantineHooks from '@mantine/hooks';
import * as mantineNotifications from '@mantine/notifications';
import {globSync} from 'node:fs';
import {basename, resolve} from 'node:path';
import {describe, expect, it} from 'vitest';

import manifest from '../components.json' with {type: 'json'};
import * as plasmaExports from '../index.js';
import {plasmaTheme} from '../theme/Theme.js';

const packagesDir = resolve(import.meta.dirname, '../../..');

/**
 * Components Plasma changes that stay out of the manifest (see CONTRIBUTING.md): internal helpers that aren't meant for
 * product use, and providers, which render no UI of their own.
 */
const NOT_LISTED = new Set(['CheckboxIcon', 'CircleLoader', 'InlineConfirmProvider', 'Plasmantine']);

/** Listed components documented in the story and spec of another one, because they aren't one of its static parts. */
const DOCUMENTED_WITH: Record<string, string> = {
    DateRangePickerInlineCalendar: 'DateRangePicker',
    DateRangePickerPopoverCalendar: 'DateRangePicker',
    DateRangePickerPresetSelect: 'DateRangePicker',
    Notifications: 'Notification',
};

const plasma: Record<string, unknown> = plasmaExports;
const names = manifest.components.map(({name}) => name);

const mantineValues = new Set<unknown>(
    [mantineCarousel, mantineCore, mantineDates, mantineForm, mantineHooks, mantineNotifications].flatMap((module) =>
        Object.values(module),
    ),
);
const themeEntries = new Set(Object.keys(plasmaTheme.components ?? {}));

const isRenderable = (value: unknown) =>
    typeof value === 'function' || (typeof value === 'object' && value !== null && '$$typeof' in value);

/** A React component, or an object that groups components, such as `InfoToken`. */
const isComponent = (name: string, value: unknown) =>
    /^[A-Z]/.test(name) &&
    (isRenderable(value) ||
        (typeof value === 'object' &&
            value !== null &&
            Object.entries(value).some(([key, property]) => /^[A-Z]/.test(key) && isRenderable(property))));

/** Plasma changes a component when it has its own code, or a theme entry under its name. */
const plasmaChanges = (name: string) =>
    isComponent(name, plasma[name]) && (!mantineValues.has(plasma[name]) || themeEntries.has(name));

/** The listed component this one is a static part of, such as `Modal` for `ModalFooter` (`Modal.Footer`). */
const parentOf = (name: string) =>
    names.find(
        (parent) =>
            parent !== name &&
            typeof plasma[parent] !== 'undefined' &&
            Object.values(plasma[parent] as object).includes(plasma[name]),
    );

const documentedNames = names.filter((name) => !parentOf(name) && !(name in DOCUMENTED_WITH));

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

    it('lists every component Plasma changes, by the name it is exported under', () => {
        const changed = Object.keys(plasma).filter((name) => plasmaChanges(name) && !NOT_LISTED.has(name));

        expect(changed.filter((name) => !names.includes(name))).toEqual([]);
    });

    it('only lists components Plasma changes', () => {
        expect(names.filter((name) => !plasmaChanges(name) || NOT_LISTED.has(name))).toEqual([]);
    });

    it('only has exceptions for components Plasma exports and changes', () => {
        const exceptions = [...NOT_LISTED, ...Object.keys(DOCUMENTED_WITH), ...Object.values(DOCUMENTED_WITH)];

        expect(exceptions.filter((name) => !plasmaChanges(name))).toEqual([]);
    });

    it('lists components that all have a story, except for parts of another one', () => {
        expect(documentedNames.filter((name) => !storyNames.has(name))).toEqual([]);
    });

    it('lists components that all have an llms doc, except for parts of another one', () => {
        expect(documentedNames.filter((name) => !llmsDocNames.has(name))).toEqual([]);
    });
});
