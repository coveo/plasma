/**
 * The color scheme last picked in the toolbar (persisted by Mantine), falling back to light on first visit.
 */
export const getPreferredColorScheme = (): 'dark' | 'light' => {
    const stored = localStorage.getItem('mantine-color-scheme-value');
    if (stored === 'dark' || stored === 'light') {
        return stored;
    }
    return 'light';
};

export const backgroundOptions = {
    dark: {name: 'Dark', value: 'var(--coveo-app-background)'},
    light: {name: 'Light', value: 'var(--coveo-app-background)'},
};
