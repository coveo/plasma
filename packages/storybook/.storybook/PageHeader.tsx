import type {ReactNode} from 'react';
import {getOrigin} from './componentOrigins.js';
import {OriginBadge} from './OriginBadge.js';

/** What a page is, from the section it sits in. Patterns are named by their group: an experience, a page template… */
const kinds: Record<string, string> = {
    'Get started': 'Get started',
    Foundations: 'Foundation',
    Components: 'Component',
    'Patterns/Experiences': 'Experience',
    'Patterns/Page templates': 'Page template',
    'Patterns/Interaction patterns': 'Interaction pattern',
    Content: 'Content guideline',
    changelogs: 'Changelog',
};

interface PreviewIndex {
    __STORYBOOK_PREVIEW__?: {
        storyStoreValue?: {storyIndex: {entries: Record<string, {title: string} | undefined>}};
    };
}

/**
 * The title of the current page in the sidebar, such as `Patterns/Page templates/List page`. The docs context only knows
 * the title of pages attached to stories, so this reads the index the preview has already loaded.
 */
export const getPageTitle = (): string | undefined => {
    const id = new URLSearchParams(window.location.search).get('id');
    const entries = (window as PreviewIndex).__STORYBOOK_PREVIEW__?.storyStoreValue?.storyIndex.entries;
    return id ? entries?.[id]?.title : undefined;
};

const getKind = (title: string): string | undefined => {
    const [section, group, page] = title.split('/');
    // The Overview pages are the index of their section, not one of its items.
    if (group === 'Overview') {
        return undefined;
    }
    return (page && kinds[`${section}/${group}`]) || kinds[section];
};

/** The labels above a page title: what kind of page it is and, for a component, where the component comes from. */
export const PageKind = () => {
    const title = getPageTitle();
    const kind = title && getKind(title);
    const origin = title && getOrigin(title);
    return kind ? (
        <div className="docs-labels">
            <p className="docs-kind" data-section={title.split('/')[0]}>
                {kind}
            </p>
            {origin && <OriginBadge origin={origin} />}
        </div>
    ) : null;
};

/** The top of a docs page: its kind, then its title. The paragraph that follows it is styled as the lead. */
export const PageHeader = ({children}: {children: ReactNode}) => (
    <header className="docs-header">
        <PageKind />
        {children}
    </header>
);
