import {getDefaultZIndex} from '@mantine/core';
import {type RefObject, useEffect, useState} from 'react';

import {useTableContext} from '../TableContext.js';

/** Distance between the bar and the bottom of the viewport, or the table footer */
const GAP = 30;
const BAR_HEIGHT = 52;
/** Space around the bar inside of a dialog, see `Table.module.css` */
const DIALOG_PADDING = 8;

interface Placement {
    /** Whether the table is displayed, false when it is in the panel of an inactive tab for example */
    tableVisible: boolean;
    insideDialog: boolean;
    bottom: number;
}

const isVisible = (element: HTMLElement): boolean => element.checkVisibility?.() ?? true;

/**
 * Bottom offset that keeps the bar above the table footer when both would be at the bottom of the viewport.
 */
const getViewportOffset = (footer: HTMLElement | null): number => {
    if (!footer) {
        return GAP;
    }
    const {top, bottom, height} = footer.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const overlapsBar = height > 0 && top < viewportHeight - GAP && bottom > viewportHeight - GAP - BAR_HEIGHT;
    return overlapsBar ? viewportHeight - top + GAP : GAP;
};

const getScrollContainer = (element: HTMLElement, dialog: HTMLElement): HTMLElement => {
    let current = element.parentElement;
    while (current && current !== dialog) {
        if (!['', 'visible', 'clip'].includes(getComputedStyle(current).overflowY)) {
            return current;
        }
        current = current.parentElement;
    }
    return dialog;
};

/**
 * Bottom offset of the bar inside of a dialog, where it sticks to the bottom of the scroll container.
 * The bar comes after the table footer, so it only has to avoid the footers that stick over the content.
 */
const getDialogOffset = (container: HTMLElement, footer: HTMLElement | null, dialog: HTMLElement): number => {
    const scrollContainer = getScrollContainer(container, dialog);
    // Sticky elements stay inside of the padding of the scroll container
    const paddingBottom = parseFloat(getComputedStyle(scrollContainer).paddingBottom) || 0;
    const scrollBottom = scrollContainer.getBoundingClientRect().bottom - paddingBottom;
    const dialogFooter = dialog.querySelector('.mantine-StickyFooter-root')?.getBoundingClientRect();
    const limit = dialogFooter?.height ? Math.min(scrollBottom, dialogFooter.top) : scrollBottom;
    const endOfTableVisible = container.getBoundingClientRect().bottom <= limit + DIALOG_PADDING;
    const footerRect = footer?.getBoundingClientRect();
    if (endOfTableVisible || !footerRect?.height) {
        return scrollBottom - limit;
    }
    return scrollBottom - Math.min(limit, footerRect.top);
};

export const useBulkActionsPlacement = (opened: boolean, tableContainerRef: RefObject<HTMLDivElement | null>) => {
    const {containerRef} = useTableContext();
    const [{tableVisible, insideDialog, bottom}, setPlacement] = useState<Placement>({
        tableVisible: false,
        insideDialog: false,
        bottom: GAP,
    });

    // Not a layout effect, those run before React sets the ref of the table, which is a parent of the bar
    useEffect(() => {
        const container = containerRef.current;
        if (!opened || !container) {
            return undefined;
        }
        const dialog = container.closest<HTMLElement>('[aria-modal="true"]');
        const getFooter = () => tableContainerRef.current?.querySelector<HTMLElement>(':scope > table + *') ?? null;
        const update = () => {
            const footer = getFooter();
            const next: Placement = {
                tableVisible: isVisible(container),
                insideDialog: !!dialog,
                bottom: dialog ? getDialogOffset(container, footer, dialog) : getViewportOffset(footer),
            };
            setPlacement((current) =>
                current.tableVisible === next.tableVisible &&
                current.insideDialog === next.insideDialog &&
                current.bottom === next.bottom
                    ? current
                    : next,
            );
        };
        update();

        // Scroll events don't bubble, the table can be in any scroll container
        window.addEventListener('scroll', update, {capture: true, passive: true});
        window.addEventListener('resize', update);
        // Also called when an ancestor of the table is hidden or displayed
        const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
        [container, getFooter(), dialog].forEach((element) => element && observer?.observe(element));

        return () => {
            window.removeEventListener('scroll', update, {capture: true});
            window.removeEventListener('resize', update);
            observer?.disconnect();
        };
    }, [opened]);

    return {
        tableVisible,
        insideDialog,
        bottom,
        // Below the dialogs opened by the actions. Inside of a dialog, only above the content of the table.
        zIndex: insideDialog ? 3 : getDefaultZIndex('modal') - 1,
    };
};
