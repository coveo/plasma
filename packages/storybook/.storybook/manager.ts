import {GLOBALS_UPDATED, SET_GLOBALS} from 'storybook/internal/core-events';
import {addons, types} from 'storybook/manager-api';
import {getPreferredColorScheme} from './backgroundOptions.js';
import {DocsCanvasTabs} from './DocsCanvasTabs.js';
import {getGlobalFromUrl} from './getGlobalFromUrl.js';
import {applyAccent, type ColorScheme, type HubColor, toHubColor} from './hubColors.js';
import {getStorybookTheme} from './storybookThemes.js';

/** The attribute is the hook for the sidebar styles in `manager-head.html`. */
const applyTheme = (color: HubColor, scheme: ColorScheme) => {
    document.documentElement.dataset.plasmaColorScheme = scheme;
    applyAccent(color, scheme);
    addons.setConfig({theme: getStorybookTheme(color, scheme)});
};

/**
 * Repairs the URL before Storybook reads it.
 * - Storybook writes the globals picked in the toolbar after the hash, as in `#typography&globals=…`, then ignores them.
 * - Each group of variables used to have its own page, such as `/docs/colors--docs`. They are now the filters of the Variables page.
 */
const repairUrl = () => {
    const url = new URL(window.location.href);
    const [hash, ...params] = url.hash.split('&');
    url.hash = hash;
    new URLSearchParams(params.join('&')).forEach((value, key) => url.searchParams.set(key, value));

    const foundation = url.searchParams
        .get('path')
        ?.match(/^\/(?:docs|story)\/(colors|typography|spacings|radii|shadows|foundations)--/)?.[1];
    if (foundation) {
        url.searchParams.set('path', '/docs/variables--docs');
        // The page itself was named Foundations for a while, with a tab for each group.
        url.hash = foundation === 'foundations' ? url.hash : foundation;
    }

    if (url.href !== window.location.href) {
        window.history.replaceState(null, '', url);
    }
};
repairUrl();

let currentColor = toHubColor(getGlobalFromUrl('primaryColor'));
let currentScheme: ColorScheme = getPreferredColorScheme();
applyTheme(currentColor, currentScheme);

// The sidebar and toolbar follow the hub and the color scheme picked in the toolbar, like the page does.
addons.register('plasma/theme', (api) => {
    const onGlobals = ({globals}: {globals: {backgrounds?: {value?: string}; primaryColor?: string}}) => {
        const color = toHubColor(globals.primaryColor);
        const scheme = globals.backgrounds?.value === 'dark' ? 'dark' : 'light';
        if (color !== currentColor || scheme !== currentScheme) {
            currentColor = color;
            currentScheme = scheme;
            applyTheme(color, scheme);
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
