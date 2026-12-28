import type {MouseEvent} from 'react';

const IGNORED_ELEMENTS = [
    '[data-control-column="true"]',
    'a',
    'button',
    'input',
    'label',
    'select',
    'summary',
    'textarea',
    '[contenteditable]:not([contenteditable="false"])',
    ...[
        'button',
        'checkbox',
        'combobox',
        'link',
        'menuitem',
        'menuitemcheckbox',
        'menuitemradio',
        'option',
        'radio',
        'slider',
        'spinbutton',
        'switch',
        'tab',
        'textbox',
    ].map((role) => `[role="${role}"]`),
].join(',');

/**
 * Whether a double click received by a row must not trigger `onRowDoubleClick`, because it comes from an interactive
 * element, a control column cell, or an element rendered outside of the row's DOM (React events bubble through portals).
 */
export const isRowDoubleClickIgnored = ({target, currentTarget}: MouseEvent<HTMLElement>): boolean => {
    if (!(target instanceof Element) || !currentTarget.contains(target)) {
        return true;
    }
    const ignoredElement = target.closest(IGNORED_ELEMENTS);
    // The row itself, or an ancestor of the table, may match
    return !!ignoredElement && ignoredElement !== currentTarget && currentTarget.contains(ignoredElement);
};
