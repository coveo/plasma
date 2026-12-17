/** The hubs of the toolbar picker, by their primary color. */
export type HubColor = 'teal' | 'blue' | 'violet';
export type ColorScheme = 'light' | 'dark';

interface Accent {
    /** Links, and the text of the current page. */
    main: string;
    /** The background of the current page. */
    soft: string;
}

/**
 * The accent of Storybook itself for each hub: its sidebar, its toolbar and the docs pages. Storybook computes with these
 * colors, so they can't be CSS variables. They are values of the Plasma color ramps, named in the comments.
 */
export const hubAccents: Record<HubColor, Record<ColorScheme, Accent>> = {
    teal: {
        light: {main: '#077b6b', soft: '#e5fff9'}, // teal.5, teal.0
        dark: {main: '#18d4bb', soft: '#012f2a'}, // teal.3, teal.7
    },
    // The first shade of blue and violet is too close to white for a background.
    blue: {
        light: {main: '#1169da', soft: '#eef2ff'}, // blue.5, blue.1
        dark: {main: '#a6bcfe', soft: '#03275a'}, // blue.3, blue.7
    },
    violet: {
        light: {main: '#8a36ff', soft: '#f4f0ff'}, // violet.5, violet.1
        dark: {main: '#c7b2ff', soft: '#390076'}, // violet.3, violet.7
    },
};

export const toHubColor = (value: unknown): HubColor =>
    typeof value === 'string' && value in hubAccents ? (value as HubColor) : 'teal';

/** Sets the accent of the page, for the styles in `manager-head.html` and `styles/docsPage.css`. */
export const applyAccent = (color: HubColor, scheme: ColorScheme) => {
    const {main, soft} = hubAccents[color][scheme];
    document.documentElement.style.setProperty('--docs-accent', main);
    document.documentElement.style.setProperty('--docs-accent-soft', soft);
};
