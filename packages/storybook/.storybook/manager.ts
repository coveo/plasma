import {GLOBALS_UPDATED, SET_GLOBALS} from 'storybook/internal/core-events';
import {addons, types} from 'storybook/manager-api';
import {getPreferredColorScheme} from './backgroundOptions.js';
import {DocsCanvasTabs} from './DocsCanvasTabs.js';
import {storybookThemes} from './storybookThemes.js';

type ColorScheme = keyof typeof storybookThemes;

/** The attribute is the hook for the sidebar styles in `manager-head.html`. */
const applyColorScheme = (scheme: ColorScheme) => {
    document.documentElement.dataset.plasmaColorScheme = scheme;
    addons.setConfig({theme: storybookThemes[scheme]});
};

applyColorScheme(getPreferredColorScheme());

// The sidebar and toolbar follow the color scheme picked in the toolbar, like the page does.
addons.register('plasma/color-scheme', (api) => {
    const onGlobals = ({globals}: {globals: {backgrounds?: {value?: string}}}) => {
        const scheme = globals.backgrounds?.value === 'dark' ? 'dark' : 'light';
        if (scheme !== document.documentElement.dataset.plasmaColorScheme) {
            applyColorScheme(scheme);
        }
    };
    api.on(SET_GLOBALS, onGlobals);
    api.on(GLOBALS_UPDATED, onGlobals);
});

/** Components without a docs page. Their demo is the only page they have, so it stays in the sidebar. */
const componentsWithoutDocs = ['Components/Combobox/Combobox'];

// The sidebar entry of a component is its docs page. Its main demo, the story named after the component, is
// behind the Canvas tab. Its other examples keep their own entries.
addons.register('plasma/docs-first', (api) => {
    api.setFilter('plasma-docs-first', ({type, title, name}) => {
        const isMainDemo = type === 'story' && title.startsWith('Components/') && title.split('/').at(-1) === name;
        return !isMainDemo || componentsWithoutDocs.includes(title);
    });
});

// Docs / Canvas tabs on the left of the toolbar, replacing the separate sidebar entries.
addons.add('plasma/docs-canvas-tabs', {
    title: 'Docs and Canvas',
    type: types.TOOL,
    render: DocsCanvasTabs,
});

// Override the browser tab title to show "Plasma Design System" instead of "Storybook"
const titleElement = document.querySelector('title');

if (titleElement) {
    const observer = new MutationObserver(() => {
        if (document.title.includes('Storybook')) {
            document.title = document.title.replace('Storybook', 'Plasma Design System');
        }
    });

    observer.observe(titleElement, {childList: true});
}
