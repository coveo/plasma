/**
 * Plasma has one colour scheme. The preview used to start from the OS preference, and from the
 * value Mantine persists in `localStorage`, which meant a reader who had ever picked dark kept
 * getting it — on pages whose components have no dark rendering at all, and, since the toolbar
 * only appears on component pages, with no control left to get back out.
 */
export const backgroundOptions = {
    light: {name: 'Light', value: 'var(--coveo-app-background)'},
};
